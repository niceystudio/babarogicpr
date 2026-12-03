'use client';
import { useEffect, useState, useCallback } from 'react';

// Sadržaj dana: pojavljuje se tek kada čitalac prođe „Rutu dana“ i krene da čita tekst.
// Računar: fiksiran spisak levo od teksta. Telefon: traka na vrhu sa trenutnom celinom i spisak odozdo.
export default function DayToc() {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(0);
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    const content = document.querySelector('[data-toc-content]');
    if (!content) return;
    const secs = [...content.querySelectorAll('section[id]')].filter((s) => s.querySelector('h2'));
    setItems(secs.map((s) => ({ id: s.id, t: s.querySelector('h2').textContent.trim() })));
    const onScroll = () => {
      const y = window.scrollY, vh = window.innerHeight;
      const top = content.getBoundingClientRect().top + y;
      const bottom = top + content.offsetHeight;
      setShow(y > top - 80 && y < bottom - vh * 0.5);
      let a = 0;
      secs.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * 0.3) a = i; });
      setActive(a);
      setProgress(Math.min(1, Math.max(0, (y + vh * 0.3 - top) / (bottom - top))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  useEffect(() => {
    if (!sheet) return;
    const k = (e) => { if (e.key === 'Escape') setSheet(false); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [sheet]);

  const go = useCallback((e, id) => {
    e.preventDefault();
    setSheet(false);
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.matchMedia('(max-width: 1199px)').matches;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (mobile ? 64 : 24), behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#' + id);
  }, []);

  if (items.length < 2) return null;
  const cur = items[active] || items[0];
  const list = (
    <ol className="toc-list">
      {items.map((it, i) => (
        <li key={it.id}>
          <a href={'#' + it.id} onClick={(e) => go(e, it.id)} aria-current={i === active ? 'true' : undefined}>
            <span className="toc-n">{String(i + 1).padStart(2, '0')}</span>
            <span>{it.t}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav className="toc-side" data-show={show ? '1' : '0'} aria-label="Sadržaj dana" aria-hidden={!show}>
        <p className="toc-title">U ovom danu</p>
        <div className="toc-track"><div className="toc-fill" style={{ height: progress * 100 + '%' }} /></div>
        {list}
      </nav>

      <div className="toc-bar" data-show={show ? '1' : '0'} aria-hidden={!show}>
        <button type="button" className="toc-bar-btn" onClick={() => setSheet(true)} aria-haspopup="dialog" aria-expanded={sheet} tabIndex={show ? 0 : -1}>
          <span className="toc-n">{active + 1}/{items.length}</span>
          <span className="toc-bar-t">{cur.t}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </button>
        <div className="toc-bar-prog" style={{ transform: `scaleX(${progress})` }} />
      </div>

      {sheet && (
        <div className="toc-sheet-wrap" onClick={() => setSheet(false)}>
          <div className="toc-sheet" role="dialog" aria-modal="true" aria-label="Sadržaj dana" onClick={(e) => e.stopPropagation()}>
            <div className="toc-sheet-head">
              <p className="toc-title">U ovom danu</p>
              <button type="button" onClick={() => setSheet(false)} aria-label="Zatvori sadržaj" className="toc-x" autoFocus>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            {list}
          </div>
        </div>
      )}
    </>
  );
}
