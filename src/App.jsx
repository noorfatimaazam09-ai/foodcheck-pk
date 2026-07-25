import { useState } from 'react';
import Header from './components/Header.jsx';
import Checker from './components/Checker.jsx';
import Database from './components/Database.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [tab, setTab] = useState('checker');

  return (
    <>
      <Header tab={tab} setTab={setTab} />
      <main className="wrap">
        {tab === 'checker' && <Checker />}
        {tab === 'database' && <Database />}
        {tab === 'about' && <About />}
      </main>
      <Footer />
    </>
  );
}
