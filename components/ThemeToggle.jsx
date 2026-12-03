'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const KEY = 'tema';
const OPTIONS = [
  { id: 'light', label: 'Svetla tema', icon: (
    <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></>
  ) },
  { id: 'auto', label: 'Automatski (prema podešavanjima uređaja)', icon: (
    <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>
  ) },
  { id: 'dark', label: 'Tamna tema', icon: (
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  ) },
];

function apply(mode) {
  const el = document.documentElement;
  if (mode === 'auto') el.removeAttribute('data-theme'); else el.setAttribute('data-theme', mode);
}

export default function ThemeToggle() {
  const [mode, setMode] = useState(null);
  const [slot, setSlot] = useState(null);
  useEffect(() => {
    let m = 'auto';
    try { m = localStorage.getItem(KEY) || 'auto'; } catch (e) {}
    setMode(m);
    setSlot(document.querySelector('[data-theme-slot]'));
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => { let cur = 'auto'; try { cur = localStorage.getItem(KEY) || 'auto'; } catch (e) {} if (cur === 'auto') apply('auto'); };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  if (!mode) return null;
  const choose = (m) => {
    setMode(m);
    try { if (m === 'auto') localStorage.removeItem(KEY); else localStorage.setItem(KEY, m); } catch (e) {}
    apply(m);
  };
  const ui = (
    <div className={'theme-switch' + (slot ? '' : ' theme-switch-float')} role="group" aria-label="Tema prikaza">
      {OPTIONS.map((o) => (
        <button key={o.id} type="button" aria-pressed={mode === o.id} aria-label={o.label} title={o.label} onClick={() => choose(o.id)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{o.icon}</svg>
        </button>
      ))}
    </div>
  );
  return slot ? createPortal(ui, slot) : ui;
}
