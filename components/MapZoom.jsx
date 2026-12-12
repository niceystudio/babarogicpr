'use client';
import { useEffect } from 'react';

// Mapa na naslovnoj putopisa: klik otvara uvećan prikaz preko stranice (bez novog taba).
// Zatvara se klikom bilo gde, dugmetom × ili tasterom Esc.
export default function MapZoom() {
  useEffect(() => {
    let overlay = null;
    let last = null;
    const close = () => {
      if (!overlay) return;
      overlay.remove(); overlay = null;
      document.documentElement.style.overflow = '';
      if (last) last.focus();
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[data-zoom]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      last = a;
      const img = a.querySelector('img');
      overlay = document.createElement('div');
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Mapa u većem formatu');
      overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(10,10,12,.88);display:flex;align-items:center;justify-content:center;padding:clamp(12px,4vw,48px);cursor:zoom-out';
      const big = document.createElement('img');
      big.src = a.getAttribute('href');
      big.alt = img ? img.alt : '';
      big.style.cssText = 'max-width:min(100%,1200px);max-height:100%;width:min(100%,1200px);height:auto;aspect-ratio:640/450;object-fit:contain;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.5)';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Zatvori mapu');
      btn.textContent = '×';
      btn.style.cssText = 'position:absolute;top:12px;right:16px;width:44px;height:44px;border:0;border-radius:999px;background:rgba(255,255,255,.12);color:#fff;font-size:28px;line-height:1;cursor:pointer';
      overlay.append(big, btn);
      overlay.addEventListener('click', close);
      document.body.appendChild(overlay);
      document.documentElement.style.overflow = 'hidden';
      btn.focus();
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        big.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' });
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); close(); };
  }, []);
  return null;
}
