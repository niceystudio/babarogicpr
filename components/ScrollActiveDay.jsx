'use client';
import { useEffect } from 'react';

// Na telefonu je traka sa danima uža od ekrana; pomeri je tako da izabrani dan bude u sredini.
export default function ScrollActiveDay() {
  useEffect(() => {
    const el = document.querySelector('a[data-day-chip][aria-current="page"]');
    const box = el && el.parentElement;
    if (!box || box.scrollWidth <= box.clientWidth) return;
    box.scrollLeft = el.offsetLeft - box.offsetLeft - (box.clientWidth - el.offsetWidth) / 2;
  }, []);
  return null;
}
