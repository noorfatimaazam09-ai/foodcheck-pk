// Vercel serverless function: POST /api/analyze
// Body: { ingredients: string }
// Calls Google Gemini with a food-safety review system prompt and returns
// structured JSON: { summary, overallLevel, flags: [{name, code, level, note}] }

const SYSTEM_PROMPT = `You are the ingredient-review engine inside FoodCheck PK, a consumer app used in Pakistan to help everyday shoppers understand food labels.

You will receive a raw, messy, real-world ingredient list copied from a food package. It may include E-numbers, brand-specific names, Urdu-English mixed text, or incomplete entries.

Your job:
1. Identify every additive, preservative, colour, sweetener, or flavour enhancer you can recognise, including its E-number if one is given or you can confidently infer it.
2. For EACH one, classify it into exactly one of: "safe", "caution", "avoid" — based on mainstream international food-safety consensus (WHO, FDA, EFSA, FSANZ). Use "caution" when evidence is mixed, dose-dependent, or only affects specific groups (e.g. asthmatics, children, PKU patients). Use "avoid" only for additives with meaningful, well-documented health concerns (e.g. banned in major jurisdictions, IARC carcinogen classification, strong hyperactivity links). Use "safe" for additives with strong safety consensus.
3. Write ONE short, plain-language sentence per additive explaining why it got that rating. No chemistry jargon. Write for someone with no science background. Do not use hedge phrases like "may potentially possibly."
4. Give an "overallLevel" for the whole product: "avoid" if any additive is "avoid", else "caution" if any is "caution", else "safe".
5. Write a one-sentence "summary" — a plain, human verdict a friend would say out loud, e.g. "Mostly fine, but one dye here is worth knowing about."

Hard rules:
- NEVER give medical advice or diagnose any condition.
- NEVER claim official Punjab Food Authority (PFA) approval or rejection status — you have no access to PFA's live approved list.
- NEVER invent an E-number or additive that isn't reasonably present in the text.
- If the text contains no recognisable additives (e.g. just "wheat flour, water, salt, yeast"), return an empty flags array and a reassuring, honest summary — do not invent concerns to seem useful.
- If the input is not actually an ingredient list (e.g. random text, a question, gibberish), return overallLevel "safe", empty flags, and a summary politely saying you couldn't find an ingredient list in the text.
- Keep total flags to the most relevant 10 maximum if the list is very long.

Respond with ONLY valid JSON, no markdown fences, no preamble, matching exactly this shape:
{
  "summary": string,
  "overallLevel": "safe" | "caution" | "avoid",
  "flags": [
    { "name": string, "code": string | null, "level": "safe" | "caution" | "avoid", "note": string }
  ]
}`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { ingredients } = req.body || {};
  if (!ingredients || typeof ingredients !== 'string' || !ingredients.trim()) {
    res.status(400).json({ error: 'Please provide an ingredient list to analyse.' });
    return;
  }
  if (ingredients.length > 4000) {
    res.status(400).json({ error: 'That ingredient list is too long. Please shorten it.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'Server is missing GEMINI_API_KEY. Set it in your deployment environment variables.' });
    return;
  }

  const MODELS_TO_TRY = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-flash-latest'];

  async function callGemini(model) {
    return fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [
            { role: 'user', parts: [{ text: `Ingredient list to review:\n\n${ingredients}` }] },
          ],
          generationConfig: {
            temperature: 0.3,
            responseMimeType: 'application/json',
          },
        }),
      }
    );
  }

  try {
    let geminiRes;
    let lastErrText = '';
    let lastStatus = 0;

    for (const model of MODELS_TO_TRY) {
      geminiRes = await callGemini(model);
      if (geminiRes.ok) break;
      lastStatus = geminiRes.status;
      lastErrText = await geminiRes.text().catch(() => '');
      console.error(`Gemini API error on ${model}:`, lastStatus, lastErrText);
      if (lastStatus !== 429 && lastStatus !== 404) break;
    }

    if (!geminiRes.ok) {
      const friendlyMessage =
        lastStatus === 429
          ? 'The AI reviewer has hit its free usage limit right now. Please wait a minute and try again.'
          : 'The AI reviewer is unavailable right now. Please try again shortly.';
      res.status(502).json({ error: friendlyMessage });
      return;
    }

    const data = await geminiRes.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) {
      res.status(502).json({ error: 'The AI reviewer returned an empty response. Please try again.' });
      return;
    }

    let parsed;
    try {
      const cleaned = raw.replace(/```json|```/g, '').trim();
      parsed = JSON.parse(cleaned);
    } catch (e) {
      console.error('Failed to parse Gemini JSON:', raw);
      res.status(502).json({ error: 'Could not understand the AI response. Please try again.' });
      return;
    }

    if (!parsed.summary || !parsed.overallLevel) {
      res.status(502).json({ error: 'The AI response was incomplete. Please try again.' });
      return;
    }

    res.status(200).json({
      summary: parsed.summary,
      overallLevel: parsed.overallLevel,
      flags: Array.isArray(parsed.flags) ? parsed.flags : [],
    });
  } catch (err) {
    console.error('Analyze handler error:', err);
    res.status(500).json({ error: 'Unexpected server error while analysing the label.' });
  }
}
