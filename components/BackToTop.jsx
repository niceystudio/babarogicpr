'use client';
import { useEffect, useState } from 'react';

// Dugme „Nazad na vrh“: pojavljuje se kada se stranica spusti dovoljno nisko.
export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const toTop = () => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };
  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Nazad na vrh stranice"
      title="Nazad na vrh"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className="back-to-top"
      data-show={show ? '1' : '0'}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
      <span className="back-to-top-label">Idi na vrh</span>
    </button>
  );
}
