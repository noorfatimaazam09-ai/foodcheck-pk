import { useState, useMemo } from 'react';
import additives, { RISK_META } from '../data/additives.js';

export default function Database() {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return additives.filter((a) => {
      const matchesQuery =
        !q || a.name.toLowerCase().includes(q) || a.code.toLowerCase().includes(q) || a.category.toLowerCase().includes(q);
      const matchesLevel = level === 'all' || a.level === level;
      return matchesQuery && matchesLevel;
    });
  }, [query, level]);

  return (
    <section className="about-section" style={{ paddingTop: 44 }}>
      <p className="eyebrow">Reference Index</p>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 10px' }}>
        {additives.length} common additives, explained
      </h1>
      <p style={{ color: 'var(--text-muted)', maxWidth: '60ch', lineHeight: 1.6 }}>
        Browse the same reference data the AI checker draws on — E-numbers, what they're used for,
        and why they're rated the way they are.
      </p>

      <div className="db-toolbar">
        <input
          type="text"
          placeholder="Search by name, E-number, or category…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="all">All risk levels</option>
          <option value="safe">Generally Safe</option>
          <option value="caution">Use With Caution</option>
          <option value="avoid">Best Avoided</option>
        </select>
      </div>

      <div className="card-grid">
        {filtered.map((a) => {
          const m = RISK_META[a.level];
          return (
            <div className="a-card" key={a.code} style={{ borderLeftColor: m.color }}>
              <div className="code">{a.code} · {a.category}</div>
              <h4>{a.name}</h4>
              <div className="cat">Common in: {a.uses}</div>
              <p>{a.note}</p>
              <span className="level-tag" style={{ background: m.color, color: '#171d18' }}>{m.label}</span>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p style={{ color: 'var(--text-muted)' }}>No additives match that search.</p>
        )}
      </div>
    </section>
  );
}
