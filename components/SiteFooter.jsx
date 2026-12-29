// Futer sajta za stranice koje nisu nastale na platnu (isti izgled kao u components/dc/).
export default function SiteFooter() {
  return (
<footer className="foot" style={{"background":"var(--bg-232b35, #232B35)","color":"var(--fg-aeb8c4, #AEB8C4)"}}>
<div style={{"maxWidth":"1120px","margin":"0 auto","padding":"36px clamp(20px, 5cqi, 32px)","display":"flex","flexWrap":"wrap","justifyContent":"space-between","alignItems":"center","gap":"16px 28px","fontFamily":"Inter, -apple-system, BlinkMacSystemFont, sans-serif","fontSize":"13px"}}>
<span>{"© 2026 Predrag Babarogić · Novi Sad, Srbija"}</span>
<div style={{"display":"flex","flexWrap":"wrap","alignItems":"center","gap":"12px 20px"}}>
<nav aria-label="Stranice" style={{"display":"flex","gap":"20px"}}>
<a className="ft-link" href="/" style={{"color":"var(--fg-aeb8c4, #AEB8C4)","textDecoration":"none","minHeight":"40px","display":"inline-flex","alignItems":"center"}}>{"Početna"}</a>
<a className="ft-link" href="/blog" style={{"color":"var(--fg-aeb8c4, #AEB8C4)","textDecoration":"none","minHeight":"40px","display":"inline-flex","alignItems":"center"}}>{"Blog"}</a>
<a className="ft-link about-hidden" href="/o-meni" style={{"color":"var(--fg-aeb8c4, #AEB8C4)","textDecoration":"none","minHeight":"40px","display":"inline-flex","alignItems":"center"}}>{"O meni"}</a>
</nav>
<span aria-hidden="true" style={{"width":"1px","height":"20px","background":"var(--bg-46525f, #46525F)"}}></span>
<div style={{"display":"flex","gap":"4px","marginRight":"-10px"}}>
<a className="ft-ic" href="mailto:babarogicp@gmail.com" aria-label="Pošalji mejl" title="babarogicp@gmail.com" style={{"display":"inline-flex","alignItems":"center","justifyContent":"center","width":"40px","height":"40px","borderRadius":"10px","color":"var(--fg-aeb8c4, #AEB8C4)"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3.5 6.5 L12 13 L20.5 6.5"></path></svg></a>
<a className="ft-ic" href="https://www.facebook.com/babarogicp" target="_blank" rel="noopener" aria-label="Facebook profil" style={{"display":"inline-flex","alignItems":"center","justifyContent":"center","width":"40px","height":"40px","borderRadius":"10px","color":"var(--fg-aeb8c4, #AEB8C4)"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.55l.4-3h-2.95V8.6c0-.87.25-1.45 1.5-1.45h1.6V4.47A21 21 0 0 0 14.27 4.3c-2.3 0-3.87 1.4-3.87 3.98v2.22H7.8v3h2.6V21z"></path></svg></a>
<a className="ft-ic" href="https://www.linkedin.com/in/babarogicp" target="_blank" rel="noopener" aria-label="LinkedIn profil" style={{"display":"inline-flex","alignItems":"center","justifyContent":"center","width":"40px","height":"40px","borderRadius":"10px","color":"var(--fg-aeb8c4, #AEB8C4)"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.25H3zM9.5 9.75h3.8v1.55h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.93 1.3-1.93 2.64V21h-4z"></path></svg></a>
</div>
</div>
</div>
</footer>
  );
}
