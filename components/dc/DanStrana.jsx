'use client';
// AUTOMATSKI GENERISANO iz dc-src/Dan-01.dc.html (scripts/convert-dc.mjs). Ne menjati ručno.
/* eslint-disable */
import { Fragment } from 'react';
import { DCLogic, useDC, css, fixHref } from '../dc-runtime';
import Dan from './Dan';

class Component extends DCLogic {
  renderVals() { return { day: this.props.day }; }
}

export default function DanStrana(props) {
  const v = useDC(Component, props);
  return (<div className="dc-root">{" "}<style dangerouslySetInnerHTML={{ __html: "\nbody{margin:0}\n" }} />{" "}<div style={{"fontFamily":"Inter, -apple-system, BlinkMacSystemFont, sans-serif","color":"var(--fg-18181b, #18181B)","background":"var(--bg-faf9f6, #FAF9F6)"}}>{" "}<header style={{"maxWidth":"1120px","margin":"0 auto","padding":"20px clamp(20px, 5cqi, 32px)","display":"flex","flexWrap":"wrap","gap":"8px 24px","justifyContent":"space-between","alignItems":"center"}}>{" "}<a href={fixHref("Editorial.dc.html")} style={{"fontFamily":"Newsreader, Georgia, serif","fontSize":"20px","color":"var(--fg-18181b, #18181B)","textDecoration":"none","minHeight":"44px","display":"inline-flex","alignItems":"center"}}>{"Predrag Babarogić"}</a>{" "}<div style={{"display":"flex","flexWrap":"wrap","alignItems":"center","gap":"8px 16px"}}><a href={fixHref("Egipat.dc.html")} style={{"fontSize":"15px","color":"var(--fg-52525b, #52525B)","textDecoration":"none","minHeight":"44px","display":"inline-flex","alignItems":"center"}}>{"Egipat: deset dana hodočašća"}</a>{" "}<span data-theme-slot="1" style={{"display":"inline-flex","alignItems":"center"}}></span></div></header>{" "}<Dan day={v.day} />{" "}<footer style={{"background":"var(--bg-232b35, #232B35)"}}>{" "}<div style={{"maxWidth":"1120px","margin":"0 auto","padding":"32px clamp(20px, 5cqi, 32px)","display":"flex","flexWrap":"wrap","justifyContent":"space-between","gap":"12px","fontFamily":"'JetBrains Mono', ui-monospace, monospace","fontSize":"13px","color":"var(--fg-aeb8c4, #AEB8C4)"}}>{" "}<span>{"© 2026 Predrag Babarogić"}</span>{" "}<a href={fixHref("mailto:babarogicp@gmail.com")} style={{"color":"var(--fg-b9ccf5, #B9CCF5)"}}>{"babarogicp@gmail.com"}</a>{" "}</div>{" "}</footer>{" "}</div>{" "}</div>);
}
