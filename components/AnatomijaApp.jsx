'use client';
import { useEffect } from 'react';

// Učitava skripte jednu po jednu, jer svaka zavisi od prethodne.
export default function AnatomijaApp({ base }) {
  useEffect(() => {
    if (window.__anatomija) return;
    window.__anatomija = true;
    (async () => {
      for (const f of ['data', 'data-kranijalni', 'izvodjenje', 'app']) {
        await new Promise((ok, err) => {
          const s = document.createElement('script');
          s.src = `${base}/${f}.js`;
          s.onload = ok;
          s.onerror = err;
          document.body.appendChild(s);
        });
      }
    })().catch(() => {
      document.getElementById('main').textContent = 'Sadržaj nije učitan. Osveži stranicu.';
    });
  }, [base]);
  return null;
}
