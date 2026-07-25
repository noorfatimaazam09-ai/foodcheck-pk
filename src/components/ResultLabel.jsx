import { RISK_META } from '../data/additives.js';

const STAMP_TEXT = {
  safe: 'Looks Fine',
  caution: 'Worth A Look',
  avoid: 'Heads Up',
};

export default function ResultLabel({ result }) {
  const { summary, overallLevel, flags, localMatches } = result;
  const meta = RISK_META[overallLevel] || RISK_META.caution;

  // Merge AI flags with local reference matches, de-duplicating by name/code
  const seen = new Set();
  const combined = [];

  (flags || []).forEach((f) => {
    const key = (f.code || f.name || '').toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    combined.push({ name: f.name, code: f.code, level: f.level, note: f.note, source: 'ai' });
  });

  (localMatches || []).forEach((m) => {
    const key = (m.code || m.name || '').toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    combined.push({ name: m.name, code: m.code, level: m.level, note: m.note, source: 'reference' });
  });

  return (
    <div className="label-sheet">
      <div className="stamp" style={{ borderColor: meta.color, color: meta.color }}>
        {STAMP_TEXT[overallLevel] || 'Reviewed'}
      </div>
      <p className="label-head">AI Label Review</p>
      <h3>{summary}</h3>

      {combined.length > 0 && (
        <div className="chips">
          {combined.map((item, i) => {
            const m = RISK_META[item.level] || RISK_META.caution;
            return (
              <span key={i} className="chip" style={{ background: m.color }}>
                <span className="dot" />
                {item.code || item.name}
              </span>
            );
          })}
        </div>
      )}

      <div className="verdict">
        <h4>What to know</h4>
        {combined.length === 0 ? (
          <p>No specific additives of concern were flagged in this list. Always check for allergens separately.</p>
        ) : (
          <ul className="flag-list">
            {combined.map((item, i) => {
              const m = RISK_META[item.level] || RISK_META.caution;
              return (
                <li key={i} className="flag-item">
                  <span className="flag-swatch" style={{ background: m.color }} />
                  <span>
                    <b>{item.name}{item.code ? ` (${item.code})` : ''}:</b> {item.note}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <p className="disclaimer">
        This is general food-safety guidance generated with AI assistance and a curated reference list —
        it is not an official Punjab Food Authority determination and is not medical advice. If you have
        allergies or a medical condition, check with a professional and read the full label yourself.
      </p>
    </div>
  );
}
