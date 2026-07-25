export default function Header({ tab, setTab }) {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="#" onClick={(e) => { e.preventDefault(); setTab('checker'); }}>
          <span className="brand-mark">FC</span>
          <span className="brand-name">FoodCheck<span>PK</span></span>
        </a>
        <nav className="tabs">
          <button className={tab === 'checker' ? 'active' : ''} onClick={() => setTab('checker')}>Checker</button>
          <button className={tab === 'database' ? 'active' : ''} onClick={() => setTab('database')}>Additive Index</button>
          <button className={tab === 'about' ? 'active' : ''} onClick={() => setTab('about')}>About</button>
        </nav>
      </div>
    </header>
  );
}
