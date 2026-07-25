import { useState, useEffect } from 'react';
import additives, { RISK_META } from '../data/additives.js';
import ResultLabel from './ResultLabel.jsx';

const HISTORY_KEY = 'foodcheck_history_v1';
const EXAMPLE = 'Water, Sugar, Citric Acid (E330), Sodium Benzoate (E211), Tartrazine (E102), Aspartame (E951), Natural Flavouring, Sodium Nitrite (E250)';

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHistory(items) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, 8)));
}

// Cross-reference free-text ingredient names against our local dataset
function matchLocalAdditives(text) {
  const lower = text.toLowerCase();
  return additives.filter((a) => {
    const codeHit = lower.includes(a.code.toLowerCase());
    const nameHit = lower.includes(a.name.toLowerCase().split(' (')[0].split(' /')[0]);
    return codeHit || nameHit;
  });
}

export default function Checker() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  async function handleAnalyze() {
    const ingredientText = text.trim();
    if (!ingredientText) return;
    setLoading(true);
    setError('');
    setResult(null);

    const localMatches = matchLocalAdditives(ingredientText);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients: ingredientText }),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || `Request failed (${res.status})`);
      }
      const data = await res.json();

      const finalResult = {
        summary: data.summary,
        overallLevel: data.overallLevel,
        flags: data.flags || [],
        localMatches,
        input: ingredientText,
        timestamp: Date.now(),
      };
      setResult(finalResult);

      const updated = [
        { input: ingredientText, overallLevel: data.overallLevel, timestamp: finalResult.timestamp },
        ...history.filter((h) => h.input !== ingredientText),
      ];
      setHistory(updated);
      saveHistory(updated);
    } catch (e) {
      setError(e.message || 'Something went wrong while analysing this label. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Ingredient Label Checker</p>
        <h1>Know what's really in your food, before you buy it.</h1>
        <p className="lede">
          Paste the ingredient list from any packet, bottle, or wrapper. FoodCheck PK cross-checks it
          against a food-safety reference and an AI reviewer, then flags anything worth knowing —
          in plain language, not chemistry jargon.
        </p>
      </section>

      <div className="checker">
        <label htmlFor="ingredients">Paste ingredient list</label>
        <textarea
          id="ingredients"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`e.g. ${EXAMPLE}`}
        />
        <div className="checker-row">
          <span className="hint">
            {text.length === 0 ? 'Tip: include E-numbers if the label has them.' : `${text.length} characters`}
          </span>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn ghost" onClick={() => setText(EXAMPLE)} type="button">Try an example</button>
            <button className="btn" onClick={handleAnalyze} disabled={loading || !text.trim()} type="button">
              {loading ? 'Analysing…' : 'Analyse label'}
            </button>
          </div>
        </div>
        {error && <div className="error-box">{error}</div>}
      </div>

      {result && <ResultLabel result={result} />}

      {history.length > 0 && (
        <div className="history">
          <h3>Recent checks</h3>
          {history.map((h) => (
            <div
              key={h.timestamp}
              className="history-item"
              onClick={() => setText(h.input)}
              title="Click to reuse this ingredient list"
            >
              <span>{h.input.length > 90 ? h.input.slice(0, 90) + '…' : h.input}</span>
              <time>{RISK_META[h.overallLevel]?.label || ''}</time>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
