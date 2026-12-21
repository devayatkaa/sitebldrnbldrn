'use client';
import { useLanguage } from './Language';
import { useState, useEffect } from 'react';

const modes = ['Crimson', 'Chrome', 'Xerox'];

export default function Footer() {
  const { t } = useLanguage();
  const [mode, setMode] = useState(0);
  function apply(index: number) {
    document.documentElement.dataset.mode = modes[index];
    setMode(index);
  }
  useEffect(() => {
    try { apply(Math.max(0, modes.indexOf(localStorage.getItem('bldrn-mode') || ''))); } catch {}
  }, []);
  return <footer className="wrap mono">
    <span>BLADERUNVFX © 2026</span>
    {mode === 2 && <img className="cat" src="/cat.png" alt={t.cat}/>}
    <button aria-label={t.theme + modes[mode]} title={modes[mode]} onClick={() => {
      const next = (mode + 1) % modes.length;
      apply(next);
      try { localStorage.setItem('bldrn-mode', modes[next]); } catch {}
    }}><span className="checker"/></button>
  </footer>;
}
