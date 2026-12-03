'use client';
import { useEffect } from 'react';

// Galerija fotografija: slika se „uveća“ sa mesta na kome je kliknuta, pozadina se zatamni,
// a stranica se ne skroluje dok je galerija otvorena.
const DIALOG = '[role="dialog"][aria-label="Fotografija u većem formatu"]';

export default function LightboxFx() {
  useEffect(() => {
    let from = null;
    let open = false;
    let saved = null;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onClick = (e) => {
      const btn = e.target.closest && e.target.closest('button[aria-label^="Otvori fotografiju"]');
      const img = btn && btn.querySelector('img');
      from = img ? img.getBoundingClientRect() : null;
    };

    const lock = () => {
      const html = document.documentElement;
      const sw = window.innerWidth - html.clientWidth;
      saved = { overflow: html.style.overflow, pr: document.body.style.paddingRight };
      html.style.overflow = 'hidden';
      if (sw > 0) document.body.style.paddingRight = sw + 'px';
    };
    const unlock = () => {
      if (!saved) return;
      document.documentElement.style.overflow = saved.overflow;
      document.body.style.paddingRight = saved.pr;
      saved = null;
    };

    const zoom = (dlg) => {
      const img = dlg.querySelector(':scope > img');
      if (!img || reduce) return;
      const run = () => {
        const to = img.getBoundingClientRect();
        if (!from || !to.width) {
          img.animate([{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.2,.7,.2,1)' });
          return;
        }
        const sx = from.width / to.width, sy = from.height / to.height, s = Math.min(sx, sy);
        const dx = from.left + from.width / 2 - (to.left + to.width / 2);
        const dy = from.top + from.height / 2 - (to.top + to.height / 2);
        img.animate(
          [{ transform: `translate(${dx}px, ${dy}px) scale(${s})`, opacity: 0.6 }, { transform: 'none', opacity: 1 }],
          { duration: 380, easing: 'cubic-bezier(.2,.75,.15,1)' }
        );
        from = null;
      };
      if (img.complete && img.naturalWidth) run(); else img.addEventListener('load', run, { once: true });
    };

    const check = () => {
      const dlg = document.querySelector(DIALOG);
      if (dlg && !open) { open = true; lock(); zoom(dlg); }
      else if (!dlg && open) { open = false; unlock(); }
    };

    // Tastatura radi i kada fokus nije u galeriji (Esc zatvara, strelice listaju).
    const onKey = (e) => {
      const dlg = document.querySelector(DIALOG);
      if (!dlg || dlg.contains(document.activeElement)) return;
      const sel = { Escape: 'Zatvori fotografiju', ArrowLeft: 'Prethodna fotografija', ArrowRight: 'Sledeća fotografija' }[e.key];
      const b = sel && dlg.querySelector(`button[aria-label^="${sel}"]`);
      if (b) { e.preventDefault(); b.click(); }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick, true);
    const mo = new MutationObserver(check);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick, true); mo.disconnect(); unlock(); };
  }, []);
  return null;
}
