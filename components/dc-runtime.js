'use client';
// Mali sloj koji izvršava logiku stranica sa platna (klasa Component extends DCLogic)
// unutar React-a: this.props, this.state i this.setState rade kao na platnu.

import { useRef, useState } from 'react';
import { DAY_SLUGS, BLOG_BASE, ISLAND_BASE, ISLAND_SLUGS } from '../lib/routes';

export class DCLogic {
  constructor() {
    this.props = {};
    this.state = {};
  }
  renderVals() {
    return {};
  }
}

export function useDC(Component, props) {
  const ref = useRef(null);
  const [state, setState] = useState({});
  if (!ref.current) ref.current = new Component();
  const inst = ref.current;
  inst.props = props || {};
  inst.state = state;
  inst.setState = (next) => {
    setState((prev) => {
      const patch = typeof next === 'function' ? next(prev) : next;
      return { ...prev, ...patch };
    });
  };
  return inst.renderVals() || {};
}

const styleCache = new Map();
export function css(str) {
  if (str == null || str === '') return undefined;
  if (typeof str === 'object') return str;
  let o = styleCache.get(str);
  if (o) return o;
  o = {};
  for (const decl of String(str).split(/;(?![^(]*\))/)) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    if (!k) continue;
    const key = k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    o[key] = decl.slice(i + 1).trim();
  }
  styleCache.set(str, o);
  return o;
}

// Veze između stranica na platnu (Editorial.dc.html, Dan-03.dc.html#x ...) -> prave adrese sajta.
export function fixHref(h) {
  if (typeof h !== 'string') return h;
  const m = h.match(/^(?:\.\/)?([A-Za-z0-9-]+)\.dc\.html(#.*)?$/);
  if (!m) return h;
  const [, page, hash = ''] = m;
  if (page === 'Editorial' || page === 'Main') return '/' + hash;
  if (page === 'OMeni') return '/o-meni' + hash;
  if (page === 'Blog') return '/blog' + hash;
  if (page === 'Egipat') return BLOG_BASE + hash;
  if (page === 'Island') return ISLAND_BASE + hash;
  const di = page.match(/^IDan-(\d+)$/);
  if (di) return ISLAND_BASE + '/' + ISLAND_SLUGS[Number(di[1]) - 1] + hash;
  const d = page.match(/^Dan-(\d+)$/);
  if (d) return BLOG_BASE + '/' + DAY_SLUGS[Number(d[1]) - 1] + hash;
  return h;
}
