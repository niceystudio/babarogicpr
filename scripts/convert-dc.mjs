// Prevodi .dc.html stranice sa Claude platna (folder dc-src/) u React komponente
// (components/dc/*.jsx). Pokreće se automatski pre `next build` i `next dev`.
//
// Kada izmeniš stranicu na platnu: preuzmi novi .dc.html u dc-src/ i pokreni `npm run build`.
// Nove fotografije: dodaj ih u public/media/ i upiši /_blob/<id> -> putanju u scripts/media-names.json.

import fs from 'node:fs';
import path from 'node:path';
import { parseDocument } from 'htmlparser2';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'dc-src');
const OUT = path.join(ROOT, 'components', 'dc');
const MEDIA = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', 'media-names.json'), 'utf8'));

// Komponente koje se prevode; Dan-NN omotači se ne prevode, već ih zamenjuje ruta [slug].
const PAGES = { Editorial: 'Editorial', OMeni: 'OMeni', Blog: 'Blog', Egipat: 'Egipat', Dan: 'Dan', Island: 'Island', IslandDan: 'IslandDan' };

const ATTR_RENAME = {
  class: 'className', srcset: 'srcSet', charset: 'charSet', for: 'htmlFor',
  tabindex: 'tabIndex', readonly: 'readOnly', 'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace',
};
const DROP_ATTRS = (n) => n.startsWith('hint-');

function camel(n) {
  if (n.startsWith('aria-') || n.startsWith('data-')) return n;
  if (ATTR_RENAME[n]) return ATTR_RENAME[n];
  return n.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

function replaceBlobs(s) {
  return s.replace(/\/_blob\/([0-9a-f]{32})/g, (m, id) => {
    if (!MEDIA[id]) throw new Error('Nepoznat medij: ' + id);
    return '/media/' + MEDIA[id];
  });
}

// "a: b; c-d: e" -> {a:'b', cD:'e'}
function styleToObject(str) {
  const out = {};
  for (const decl of str.split(/;(?![^(]*\))/)) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    const v = decl.slice(i + 1).trim();
    if (!k) continue;
    const key = k.startsWith('--') ? k : k.replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[key] = v;
  }
  return out;
}

const EXPR_ONLY = /^\s*\{\{([\s\S]*?)\}\}\s*$/;

// Izraz iz {{ }}: slobodni identifikatori idu na `v.` osim promenljivih iz petlji.
function expr(e, scope) {
  e = e.trim();
  if (/^(true|false|null|-?\d+(\.\d+)?)$/.test(e)) return e;
  const m = e.match(/^([A-Za-z_$][\w$]*)(.*)$/s);
  if (!m) throw new Error('Nepodržan izraz: ' + e);
  return (scope.has(m[1]) ? m[1] : 'v.' + m[1]) + m[2];
}

function attrValue(name, raw, scope) {
  const m = raw.match(EXPR_ONLY);
  let js;
  if (m) js = expr(m[1], scope);
  else if (/\{\{/.test(raw)) {
    js = '`' + raw.replace(/`/g, '\\`').replace(/\$\{/g, '\\${').replace(/\{\{([\s\S]*?)\}\}/g, (_, x) => '${' + expr(x, scope) + '}') + '`';
  } else js = null;

  if (name === 'style') {
    if (js === null) return '{' + JSON.stringify(styleToObject(raw)) + '}';
    return '{css(' + js + ')}';
  }
  if (name === 'href') return '{fixHref(' + (js ?? JSON.stringify(raw)) + ')}';
  if (js === null) return JSON.stringify(raw);
  return '{' + js + '}';
}

function textNode(t, scope) {
  t = t.replace(/\s+/g, ' ');
  if (!t) return '';
  const parts = [];
  let last = 0;
  t.replace(/\{\{([\s\S]*?)\}\}/g, (m, x, off) => {
    if (off > last) parts.push('{' + JSON.stringify(t.slice(last, off)) + '}');
    parts.push('{' + expr(x, scope) + '}');
    last = off + m.length;
  });
  if (last < t.length) parts.push('{' + JSON.stringify(t.slice(last)) + '}');
  return parts.join('');
}

const VOID = new Set(['img', 'br', 'hr', 'input', 'meta', 'link', 'source', 'area', 'col', 'embed', 'track', 'wbr']);

function children(node, scope, ctx) {
  return (node.children || []).map((c) => el(c, scope, ctx)).join('');
}

function el(n, scope, ctx) {
  if (n.type === 'text') return textNode(n.data, scope);
  if (n.type === 'comment' || n.type === 'directive') return '';
  if (n.type === 'script') return '';
  if (n.type === 'style') {
    const css = (n.children || []).map((c) => c.data).join('');
    return '<style dangerouslySetInnerHTML={{ __html: ' + JSON.stringify(css) + ' }} />';
  }
  if (n.type !== 'tag') return '';
  const name = n.name;
  const a = n.attribs || {};

  if (name === 'helmet') {
    // Fontovi se učitavaju u app/layout.jsx; ovde zadržavamo samo stilove stranice.
    return (n.children || []).filter((c) => c.type === 'style').map((c) => el(c, scope, ctx)).join('');
  }
  if (name === 'sc-for') {
    const as = a.as || 'item';
    const list = a.list.match(EXPR_ONLY)[1];
    const inner = new Set(scope); inner.add(as);
    const idx = '__i' + scope.size;
    return '{(' + expr(list, scope) + ' || []).map((' + as + ', ' + idx + ') => (<Fragment key={' + idx + '}>' + children(n, inner, ctx) + '</Fragment>))}';
  }
  if (name === 'sc-if') {
    const val = a.value.match(EXPR_ONLY)[1];
    return '{' + expr(val, scope) + ' ? (<>' + children(n, scope, ctx) + '</>) : null}';
  }
  if (name === 'dc-import') {
    const comp = a.name;
    ctx.imports.add(comp);
    const props = Object.entries(a).filter(([k]) => k !== 'name' && !DROP_ATTRS(k)).map(([k, v]) => camel(k) + '=' + attrValue(k, v, scope)).join(' ');
    return '<' + comp + ' ' + props + ' />';
  }
  if (name === 'x-dc') return children(n, scope, ctx);

  const attrs = Object.entries(a)
    .filter(([k]) => !DROP_ATTRS(k))
    .map(([k, v]) => {
      const nk = camel(k);
      return nk + '=' + attrValue(k, v, scope);
    }).join(' ');
  const tag = name;
  if (VOID.has(tag)) return '<' + tag + (attrs ? ' ' + attrs : '') + ' />';
  return '<' + tag + (attrs ? ' ' + attrs : '') + '>' + children(n, scope, ctx) + '</' + tag + '>';
}


// Boje u stilovima idu kroz CSS promenljive (var(--fg-xxxxxx, #XXXXXX)), da bi tamna tema
// mogla da ih zameni u app/globals.css. Vrsta zavisi od svojstva: tekst, pozadina ili ivica.
const KIND = (prop) => /^(color|fill|stroke|caret-color)$/.test(prop) ? 'fg'
  : /^background/.test(prop) ? 'bg'
  : /^(border|outline|text-decoration|column-rule)/.test(prop) ? 'bd' : null;
function themeColors(src) {
  // Crteži (mape, ilustracije) u <svg> ostaju u svetlim bojama; tematizuju se samo stilovi oko njih.
  return src.split(/(<svg[\s\S]*?<\/svg>)/).map((part) => part.startsWith('<svg') ? part : themeStyles(part)).join('');
}
function themeStyles(src) {
  return src.replace(/([a-z-]+)(\s*:\s*)([^;"'{}<>\n]*?#[0-9A-Fa-f]{6}\b[^;"'{}<>\n]*)/g, (m, prop, sep, val) => {
    const k = KIND(prop);
    if (!k) return m;
    return prop + sep + val.replace(/#([0-9A-Fa-f]{6})\b/g, (h, x) => `var(--${k}-${x.toLowerCase()}, #${x})`);
  });
}

// Mesto za prekidač teme u zaglavlju svake stranice.
const SLOT = '<span data-theme-slot="1" style="display: inline-flex; align-items: center"></span>';
function addThemeSlot(src) {
  const hs = src.indexOf('<header'), he = src.indexOf('</header>', hs);
  if (hs < 0 || he < 0) return src;
  const head = src.slice(hs, he);
  const ni = head.lastIndexOf('</nav>');
  if (ni >= 0) return src.slice(0, hs + ni) + SLOT + src.slice(hs + ni);
  // Zaglavlje bez <nav>: poslednji link i prekidač idu zajedno desno.
  const ai = head.lastIndexOf('<a ');
  if (ai <= head.indexOf('<a ')) return src.slice(0, he) + SLOT + src.slice(he);
  return src.slice(0, hs + ai) + '<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px">' + src.slice(hs + ai, he) + SLOT + '</div>' + src.slice(he);
}
function convert(file, compName, patch) {
  let src = fs.readFileSync(path.join(SRC, file), 'utf8');
  if (patch) src = patch(src);
  if (file !== 'Dan.dc.html' && file !== 'IslandDan.dc.html') src = addThemeSlot(src);
  src = themeColors(src);
  src = replaceBlobs(src);
  const si = src.indexOf('<script type="text/x-dc"');
  const tpl = src.slice(0, si);
  const scriptTag = src.slice(si);
  const logic = scriptTag.slice(scriptTag.indexOf('>') + 1, scriptTag.lastIndexOf('</script>'));

  const doc = parseDocument(tpl, { lowerCaseTags: false, lowerCaseAttributeNames: false, recognizeSelfClosing: true, decodeEntities: true });
  const find = (nodes, nm) => {
    for (const x of nodes) {
      if (x.name === nm) return x;
      const r = x.children && find(x.children, nm);
      if (r) return r;
    }
    return null;
  };
  const root = find(doc.children, 'x-dc');
  const ctx = { imports: new Set() };
  const jsx = children(root, new Set(), ctx);

  const imports = [...ctx.imports].map((c) => `import ${c} from './${c}';`).join('\n');
  const code = `'use client';
// AUTOMATSKI GENERISANO iz dc-src/${file} (scripts/convert-dc.mjs). Ne menjati ručno.
/* eslint-disable */
import { Fragment } from 'react';
import { DCLogic, useDC, css, fixHref } from '../dc-runtime';
${imports}

${logic.trim()}

export default function ${compName}(props) {
  const v = useDC(Component, props);
  return (<div className="dc-root">${jsx}</div>);
}
`;
  fs.writeFileSync(path.join(OUT, compName + '.jsx'), code);
}

fs.mkdirSync(OUT, { recursive: true });
for (const [name, comp] of Object.entries(PAGES)) convert(name + '.dc.html', comp);
// Okvir stranice dana (zaglavlje + dan + futer), napravljen od Dan-01 omotača sa brojem dana kao parametrom.
convert('Dan-01.dc.html', 'DanStrana', (s) => s
  .replace('day="{{ 1 }}"', 'day="{{ day }}"')
  // Link „Egipat: deset dana hodočašća“ u zaglavlju je suvišan (traka sa danima ima „Svi dani“); umesto njega ide „Blog“.
  .replace(/(<a href=")Egipat\.dc\.html(" style="[^"]*">)Egipat: deset dana hodočašća(<\/a>)/, '$1Blog.dc.html$2Blog$3')
  .replace(/renderVals\(\) \{ return \{\}; \}/, 'renderVals() { return { day: this.props.day }; }'));
// Isti okvir za putopis Island: umesto šablona Dan ide IslandDan.
convert('Dan-01.dc.html', 'IslandStrana', (s) => s
  .replace('name="Dan" day="{{ 1 }}"', 'name="IslandDan" day="{{ day }}"')
  .replace(/(<a href=")Egipat\.dc\.html(" style="[^"]*">)Egipat: deset dana hodočašća(<\/a>)/, '$1Blog.dc.html$2Blog$3')
  .replace(/renderVals\(\) \{ return \{\}; \}/, 'renderVals() { return { day: this.props.day }; }'));
console.log('dc: prevedeno', Object.keys(PAGES).length + 2, 'komponenti');
