'use client';
import { useEffect, useState, useCallback } from 'react';

// Sadržaj dana: pojavljuje se tek kada čitalac prođe „Rutu dana“ i krene da čita tekst.
// Računar: fiksiran spisak levo od teksta. Telefon: traka na vrhu sa trenutnom celinom i spisak odozdo.
export default function DayToc() {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(0);
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fillPx, setFillPx] = useState(0);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    const content = document.querySelector('[data-toc-content]');
    if (!content) return;
    const secs = [...content.querySelectorAll('section[id]')].filter((s) => s.querySelector('h2'));
    setItems(secs.map((s) => ({ id: s.id, t: s.querySelector('h2').textContent.trim() })));
    // Napredak: svaka celina dobija svoj deo trake, a traka je puna kada kraj poslednje celine stigne pri dnu ekrana.
    const onScroll = () => {
      const y = window.scrollY, vh = window.innerHeight;
      const top = content.getBoundingClientRect().top + y;
      const bottom = top + content.offsetHeight;
      setShow(y > top - 80 && y < bottom - vh * 0.5);
      if (!secs.length) return;
      const abs = (el) => el.getBoundingClientRect().top + y;
      const last = secs[secs.length - 1];
      const S0 = abs(secs[0]) - vh * 0.3;
      const E = Math.max(S0 + 1, abs(last) + last.offsetHeight - vh * 0.85);
      const n = secs.length;
      // Početak svake celine na skali 0–1; celine pri samom kraju koje se ne mogu doskrolovati dobijaju mali deo trake
      const st = secs.map((sec, i) => Math.min((abs(sec) - vh * 0.3 - S0) / (E - S0), 1 - (n - i) * 0.04));
      for (let i = 1; i < n; i++) st[i] = Math.max(st[i], st[i - 1] + 0.001);
      const p = Math.min(1, Math.max(0, (y - S0) / (E - S0)));
      let a = 0;
      st.forEach((v, i) => { if (p >= v) a = i; });
      const end = a + 1 < n ? st[a + 1] : 1;
      const frac = p >= 1 ? 1 : Math.min(1, Math.max(0, (p - st[a]) / (end - st[a])));
      setActive(a);
      setProgress(p);
      // Bočna traka prati stavke spiska: puni se do aktivne celine i kroz nju
      const track = document.querySelector('.toc-side .toc-track');
      const lis = document.querySelectorAll('.toc-side .toc-list li');
      if (track && lis[a]) {
        const tr = track.getBoundingClientRect(), li = lis[a].getBoundingClientRect();
        const h = p >= 1 ? tr.height : (y < S0 ? 0 : li.top - tr.top + frac * li.height);
        setFillPx(Math.min(tr.height, Math.max(0, h)));
      }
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
        <div className="toc-track"><div className="toc-fill" style={{ height: fillPx + 'px' }} /></div>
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
