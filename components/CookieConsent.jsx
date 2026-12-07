'use client';
import { useEffect, useState } from 'react';

// Google tag (GTM kontejner). Učitava se tek kada posetilac prihvati kolačiće.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-MX9858RD';
const KEY = 'kolacici'; // 'da' | 'ne'

function loadGoogleTag() {
  if (window.__gtagLoaded) return;
  window.__gtagLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
  document.head.appendChild(s);
}

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let v = null;
    try { v = localStorage.getItem(KEY); } catch (e) {}
    if (v === 'da') loadGoogleTag();
    else if (v !== 'ne') setShow(true);
    // Omogućava da se izbor promeni kasnije, npr. linkom „Kolačići“ u futeru.
    window.otvoriKolacice = () => setShow(true);
  }, []);

  if (!show) return null;

  const choose = (yes) => {
    try { localStorage.setItem(KEY, yes ? 'da' : 'ne'); } catch (e) {}
    setShow(false);
    if (yes) loadGoogleTag();
    else if (window.__gtagLoaded) window.location.reload();
  };

  return (
    <div className="cookie-banner" role="region" aria-label="Kolačići">
      <p>
        Koristim Google Analytics da vidim koliko ljudi čita sajt i koje stranice. Analitika se
        uključuje samo ako prihvatiš kolačiće.
      </p>
      <div className="cookie-actions">
        <button type="button" className="cookie-no" onClick={() => choose(false)}>Ne, hvala</button>
        <button type="button" className="cookie-yes" onClick={() => choose(true)}>Prihvatam</button>
      </div>
    </div>
  );
}
