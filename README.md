# FoodCheck PK 🇵🇰

**Know what's really in your food, before you buy it.**

FoodCheck PK is a food-label checker built for everyday shoppers in Pakistan. Paste the ingredient
list from any packaged food — snacks, drinks, sauces, anything with an E-number-heavy label — and
get an instant, plain-language read on which additives are fine, which deserve a second thought,
and why, without needing to know any food chemistry.

## The problem it solves

Packaged food labels list ingredients using E-numbers and chemical names (`E102`, `Sodium Benzoate`,
`E250`) that mean nothing to most shoppers. There's no easy, Pakistan-relevant way for a parent
checking their kid's snack, or someone managing a sulphite/dye sensitivity, to quickly understand
what a label is actually telling them — official sources are dense regulatory documents, and search
engines return conflicting or alarmist results. FoodCheck PK turns a messy, real ingredient list
into a short, honest verdict in seconds.

**Built for:** shoppers, parents, and anyone with allergies/sensitivities who wants a fast, plain-
language second opinion on a food label. It grew directly out of my PFA (Punjab Food Authority)
internship, where I saw first-hand how much of food-safety communication never reaches the consumer
in a usable form.

## 🔗 Live app

**[https://foodcheck-pk.vercel.app](https://foodcheck-pk.vercel.app)** — *(update this link after you deploy — see Deployment below)*

## Features

- **AI Label Checker** — paste any ingredient list (E-numbers, brand names, messy real-world text)
  and get back:
  - An overall verdict stamp: *Looks Fine* / *Worth A Look* / *Heads Up*
  - A one-line plain-English summary
  - Every flagged additive with a colour-coded risk chip and a one-sentence explanation
- **Reference cross-checking** — every AI result is merged with a hand-curated local dataset of 40+
  common additives, so the app doesn't depend on the AI alone for its most common cases
- **Additive Index** — a searchable, filterable browsable database of common E-numbers, what they're
  used for, and why they're rated the way they are (search by name, code, or category; filter by
  risk level)
- **Recent checks history** — your last 8 label checks are saved locally in your browser so you can
  revisit or re-run them
- **Fully responsive** — works on mobile, where most people will actually use it (in-store, phone in
  hand)
- **Graceful error handling** — clear, honest messages if the AI service is unavailable, the input is
  too long, or isn't actually an ingredient list

## The AI feature

**What it does:** the core of the app. When you submit an ingredient list, it's sent to a serverless
function (`/api/analyze`) which calls **Google Gemini 2.0 Flash**. Gemini identifies every additive,
preservative, colourant, and sweetener it can recognise, rates each one `safe` / `caution` / `avoid`
based on mainstream international food-safety consensus, explains why in one plain sentence, and
returns a structured JSON verdict that the frontend renders as a stamped inspection label.

**The exact system prompt** (in `api/analyze.js`):

```
You are the ingredient-review engine inside FoodCheck PK, a consumer app used in Pakistan to help everyday shoppers understand food labels.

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
}
```

The response is validated and parsed server-side before reaching the client, with clear fallback
error messages if Gemini is unavailable or returns something unexpected.

## Tools, services, and models used

- **Frontend:** React 19 + Vite, hand-written CSS (no UI framework) for a fully custom design
- **Backend:** Vercel serverless function (Node.js)
- **AI model:** Google Gemini 2.0 Flash (free tier), via the Generative Language API
- **Hosting:** Vercel
- **Design & build assistance:** Claude (Anthropic) — used to design the visual identity, write the
  React components, and write the system prompt
- **Data:** hand-curated additive reference dataset, written for this project

## Screenshots

*(Add at least 3 screenshots here after running the app locally or visiting the live deployment —
e.g. the Checker with a result, the Additive Index, and mobile view.)*

| Checker with result | Additive Index | Mobile view |
|---|---|---|
| ![Checker](docs/screenshot-checker.png.png) | ![Database](docs/screenshot-database.png.png) | ![Mobile](docs/screenshot-mobile.png.jpeg) |

## How to run the project

### 1. Clone and install

```bash
git clone https://github.com/<your-username>/foodcheck-pk.git
cd foodcheck-pk
npm install
```

### 2. Add your Gemini API key

Get a free key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey), then:

```bash
cp .env.example .env
# edit .env and paste your key:
# GEMINI_API_KEY=your_key_here
```

### 3. Run locally

```bash
npm run dev
```

This starts the Vite frontend (`http://localhost:5173`) **and** a local dev server that mimics the
Vercel `/api/analyze` function (`http://localhost:8787`) together. Open `http://localhost:5173`.

### 4. Deploy to Vercel

```bash
npm install -g vercel
vercel
```

- When prompted, accept the defaults (Vercel auto-detects the Vite framework and the `/api` folder
  as serverless functions).
- In the Vercel dashboard → your project → **Settings → Environment Variables**, add:
  - `GEMINI_API_KEY` = your Gemini API key
- Redeploy (`vercel --prod`) after adding the environment variable.
- Copy the deployment URL into the **Live app** link at the top of this README.

## Project structure

```
foodcheck-pk/
├── api/
│   └── analyze.js          # Vercel serverless function — Gemini call + system prompt
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Checker.jsx      # Main AI checker UI
│   │   ├── ResultLabel.jsx  # Stamped result label rendering
│   │   ├── Database.jsx     # Searchable additive index
│   │   ├── About.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── additives.js     # Curated local reference dataset (40+ additives)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css            # Full design system
├── dev-server.js             # Local-only mock of the Vercel function for `npm run dev`
├── .env.example
└── vite.config.js
```

## Disclaimer

FoodCheck PK is a student project and is **not affiliated with, endorsed by, or an official channel
of the Punjab Food Authority**. Risk ratings reflect general international food-safety consensus,
not an official PFA determination, and the app does not provide medical advice.
