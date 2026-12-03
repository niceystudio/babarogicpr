'use client';
// AUTOMATSKI GENERISANO iz dc-src/Egipat.dc.html (scripts/convert-dc.mjs). Ne menjati ručno.
/* eslint-disable */
import { Fragment } from 'react';
import { DCLogic, useDC, css, fixHref } from '../dc-runtime';


class Component extends DCLogic {
  renderVals() {
    const D = [
      ['Beograd → Kairo', 'Beograd, Atina, Kairo'],
      ['Stari Kairo', 'Sveti Đorđe, Zeitun, Viseća crkva, Sveti Nektarije'],
      ['Giza i Mokatam', 'Piramide, Grad smeća, Sveti Simon Kožar'],
      ['Pustinja svetih otaca', 'Istočna pustinja, Sveti Antonije, Sveti Pavle'],
      ['Preko Sueca', 'Suecki kanal, Raito, put ka Svetoj Katarini'],
      ['Sveta Katarina', 'Manastir, Nesagoriva kupina, isposnica Starca Pajsija'],
      ['Mojsijeva gora', 'Noćni uspon, liturgija na vrhu, svitanje nad Sinajem'],
      ['Wadi El Natrun', 'Četiri manastira egipatskih monaha'],
      ['Aleksandrija', 'Sveti Sava, Sveti Marko, Sveti Mina'],
      ['Odakle krenuti, kakvu poruku poslati', 'Povratak: Kairo, Atina, Beograd']
    ];
    // Naslovni mozaik: hero fotografije iz dana [dan, src, alt, pozicija]
    const MOS = [
      [4, '/media/egipat/dan-04/hero-3-lg.webp', 'Palme i zvonici Manastira Svetog Antonija iznad oaze, sa planinama u pozadini', '50% 50%'],
      [2, '/media/egipat/dan-02/hero-1-lg.webp', 'Kupola sa freskom Presvete Bogorodice raširenih ruku', '50% 18%'],
      [7, '/media/egipat/naslovna/slika-01.webp', 'Crvenkasti granitni vrhovi Sinaja i pustinja do horizonta pod vedrim plavim nebom', '50% 68%'],
      [3, '/media/egipat/dan-03/hero-3-lg.webp', 'Trojica iz grupe prave selfi ispred Sfinge i piramida u Gizi', '50% 30%'],
      [5, '/media/egipat/dan-05/hero-3-lg.webp', 'Dve kamile u sinajskoj pustinji pored puta, u pozadini planine pod vedrim nebom', '50% 70%']
    ];
    // Slike na karticama dana
    const TH = {
      1: ['/media/egipat/dan-01/d01-04.jpg', 'Svetla grada noću kroz prozor aviona', '50% 50%'],
      2: ['/media/egipat/dan-02/hero-2.webp', 'Grupa u drevnoj koptskoj crkvi sa drvenim ikonostasom i lusterom', '50% 55%'],
      3: ['/media/egipat/dan-03/hero-2.webp', 'Grupa hodočasnika u pećinskoj crkvi Svetog Simona, uklesanoj u stenu', '50% 40%'],
      4: ['/media/egipat/dan-04/hero-2.webp', 'Koptski monah ispred drevne freske u Manastiru Svetog Antonija', '50% 35%'],
      5: ['/media/egipat/dan-05/hero-1.webp', 'Suecki kanal: kontejnerski brod plovi između peščanih obala', '50% 50%'],
      6: ['/media/egipat/dan-06/hero-1.webp', 'Dve devojčice ispred kamenog zida i stenovite planine Sinaja', '50% 45%'],
      7: ['/media/egipat/dan-07/hero-1.webp', 'Hodočasnik u vunenoj kapi gleda svitanje sa vrha Mojsijeve gore', '50% 45%'],
      8: ['/media/egipat/dan-08/hero-1.webp', 'Stara monaška trpeza u Sirijskom manastiru sa figurama monaha za stolom', '40% 55%'],
      9: ['/media/egipat/dan-09/hero-1.webp', 'Ulazni portal i zvonik katedrale Svetog Mine u Mariutu', '45% 45%'],
      10: ['/media/egipat/dan-10/hero-1.webp', 'Izlazak sunca iza planine, avion na pisti aerodroma', '50% 40%']
    };
    const pad = (n) => String(n).padStart(2, '0');
    const mos = MOS.map((m) => ({
      href: 'Dan-' + pad(m[0]) + '.dc.html',
      src: m[1], alt: m[2],
      imgStyle: 'object-position: ' + m[3],
      label: 'Dan ' + pad(m[0]) + ' · ' + D[m[0] - 1][0],
      aria: 'Dan ' + m[0] + ': ' + D[m[0] - 1][0]
    }));
    const base = 'display: flex; flex-direction: column; overflow: hidden; border-radius: 12px; text-decoration: none; border: 1px solid var(--bd-e4e4e7, #E4E4E7); background: var(--bg-ffffff, #FFFFFF); transition: border-color .2s ease';
    const days = D.map((d, i) => {
      const n = i + 1, t = TH[n];
      return {
        num: pad(n),
        short: d[0], places: d[1],
        href: 'Dan-' + pad(n) + '.dc.html',
        hasImg: !!t, noImg: !t,
        img: t ? t[0] : '', alt: t ? t[1] : '',
        imgStyle: 'display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: ' + (t ? t[2] : '50% 50%'),
        cardStyle: base
      };
    });
    return { mos, days };
  }
}

export default function Egipat(props) {
  const v = useDC(Component, props);
  return (<div className="dc-root">{" "}<style dangerouslySetInnerHTML={{ __html: "\nhtml{scroll-behavior:smooth}\n@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}}\nbody{margin:0}\n.eg-mos{display:grid;grid-template-columns:2fr 1fr 1fr;grid-template-rows:repeat(2,minmax(0,1fr));gap:6px;height:clamp(320px,min(34cqi,50vh),560px)}\n.eg-mos > div:first-child{grid-row:1 / span 2}\n.eg-tile{position:relative;display:block;overflow:hidden;min-height:0;background:var(--bg-e7e2d8, #E7E2D8)}\n.eg-tile img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .6s ease}\n.eg-card:hover{border-color:var(--bd-c9b79c, #C9B79C) !important}\n.eg-cta-row{display:flex;flex-wrap:wrap;align-items:center;gap:14px 28px;margin-top:2px}\n.eg-cta{font-family:Inter,-apple-system,BlinkMacSystemFont,sans-serif;box-sizing:border-box;max-width:100%;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:56px;padding:0 30px;border-radius:999px;background:var(--bg-18181b, #18181B);color:var(--fg-faf9f6, #FAF9F6);text-decoration:none;font-size:17px;font-weight:500;letter-spacing:.01em;box-shadow:0 6px 18px rgba(24,24,27,.18);transition:background .2s ease,transform .2s ease}\n.eg-cta:hover{background:var(--bg-3f3f46, #3F3F46);transform:translateY(-1px)}\n.eg-cta:focus-visible,.eg-cta-alt:focus-visible{outline:2px solid var(--bd-1d4ed8, #1D4ED8);outline-offset:3px}\n.eg-cta-arrow{transition:transform .2s ease}\n.eg-cta:hover .eg-cta-arrow{transform:translateX(3px)}\n.eg-cta-alt{font-family:Inter,-apple-system,BlinkMacSystemFont,sans-serif;display:inline-flex;align-items:center;gap:8px;min-height:44px;color:var(--fg-3f3f46, #3F3F46);text-decoration:underline;text-decoration-color:var(--bd-d4d4d8, #D4D4D8);text-underline-offset:5px;font-size:16px}\n.eg-cta-alt:hover{color:var(--fg-18181b, #18181B);text-decoration-color:var(--bd-18181b, #18181B)}\n@media (prefers-reduced-motion: reduce){.eg-cta,.eg-cta-arrow{transition:none}}\n@container (max-width: 720px){\n  .eg-nav-link{display:none !important}\n  .eg-cta-row{flex-direction:column;align-items:stretch}\n  .eg-cta{width:100%}\n  .eg-cta-alt{justify-content:center}\n  .eg-mos{grid-template-columns:2fr 1fr;grid-template-rows:repeat(2,minmax(0,1fr));height:clamp(190px,min(56cqi,32vh),340px)}\n  .eg-mos > div:first-child{grid-row:1 / span 2;grid-column:auto}\n  .eg-mos > div:nth-child(n+4){display:none}\n}\n" }} />{" "}<div style={{"containerType":"inline-size","fontFamily":"Inter, -apple-system, BlinkMacSystemFont, sans-serif","fontSize":"17px","lineHeight":"1.65","color":"var(--fg-18181b, #18181B)","background":"var(--bg-faf9f6, #FAF9F6)"}}>{" "}<header style={{"maxWidth":"1120px","margin":"0 auto","padding":"20px clamp(20px, 5cqi, 32px)","display":"flex","flexWrap":"wrap","gap":"12px 24px","justifyContent":"space-between","alignItems":"center"}}>{" "}<a href={fixHref("Editorial.dc.html")} style={{"fontFamily":"Newsreader, Georgia, serif","fontSize":"20px","color":"var(--fg-18181b, #18181B)","textDecoration":"none","minHeight":"44px","display":"inline-flex","alignItems":"center"}}>{"Predrag Babarogić"}</a>{" "}<nav style={{"display":"flex","gap":"24px","fontSize":"15px"}}>{" "}<a className="eg-nav-link" href={fixHref("#ruta")} style={{"color":"var(--fg-52525b, #52525B)","textDecoration":"none","minHeight":"44px","display":"inline-flex","alignItems":"center"}}>{"Svi dani"}</a>{" "}<a className="eg-nav-link" href={fixHref("mailto:babarogicp@gmail.com")} style={{"color":"var(--fg-52525b, #52525B)","textDecoration":"none","minHeight":"44px","display":"inline-flex","alignItems":"center"}}>{"Kontakt"}</a>{" "}<span data-theme-slot="1" style={{"display":"inline-flex","alignItems":"center"}}></span></nav>{" "}</header>{" "}<section style={{"maxWidth":"1120px","margin":"0 auto","padding":"clamp(8px, 2cqi, 24px) clamp(20px, 5cqi, 32px) clamp(20px, 3cqi, 32px)","display":"flex","flexDirection":"column","gap":"12px"}}>{" "}<p style={{"margin":"0","fontFamily":"Inter, -apple-system, BlinkMacSystemFont, sans-serif","fontSize":"13px","letterSpacing":"0.06em","textTransform":"uppercase","color":"var(--fg-8a4f17, #8A4F17)","fontWeight":"600"}}>{"Putopis · 7–16. novembar 2026"}</p>{" "}<h1 style={{"margin":"0","fontFamily":"Newsreader, Georgia, serif","fontWeight":"400","fontSize":"clamp(32px, 4.6cqi, 56px)","lineHeight":"1.08","letterSpacing":"-0.025em"}}>{"Egipat: deset dana hodočašća od Kaira do Sinaja"}</h1>{" "}</section>{" "}<figure style={{"margin":"0","padding":"0 6px"}}>{" "}<div className="eg-mos">{" "}{(v.mos || []).map((m, __i0) => (<Fragment key={__i0}>{" "}<div className="eg-tile">{" "}<img src={m.src} alt={m.alt} style={css(m.imgStyle)} />{" "}</div>{" "}</Fragment>))}{" "}</div>{" "}<figcaption style={{"maxWidth":"1120px","margin":"0 auto","padding":"8px clamp(14px, 5cqi, 26px) 0","fontFamily":"Inter, -apple-system, BlinkMacSystemFont, sans-serif","fontSize":"12px","color":"var(--fg-52525b, #52525B)"}}>{"Kadrovi sa puta · Sveti Antonije, Stari Kairo, Sinajske planine, Giza i pustinja"}</figcaption>{" "}</figure>{" "}<section style={{"maxWidth":"1120px","margin":"0 auto","padding":"clamp(18px, 2.5cqi, 28px) clamp(20px, 5cqi, 32px) 32px","display":"flex","flexDirection":"column","gap":"18px"}}>{" "}<p style={{"margin":"0","maxWidth":"760px","fontFamily":"Newsreader, Georgia, serif","fontSize":"clamp(19px, 2.2cqi, 23px)","lineHeight":"1.45","color":"var(--fg-3f3f46, #3F3F46)"}}>{"Od koptskih crkava starog Kaira i pustinje Svetog Antonija, preko Svete Katarine i noćnog uspona na Mojsijevu goru, do Aleksandrije i Svetog Mine."}</p>{" "}<div className="eg-cta-row">{" "}<a className="eg-cta" href={fixHref("Dan-01.dc.html")}>{"Započni čitanje"}</a>{" "}<a className="eg-cta-alt" href={fixHref("#ruta")}>{"Pogledaj sve dane"}</a>{" "}</div>{" "}<p style={{"margin":"0","display":"flex","flexWrap":"wrap","gap":"6px 20px","fontFamily":"Inter, -apple-system, BlinkMacSystemFont, sans-serif","fontSize":"13px","color":"var(--fg-52525b, #52525B)"}}><span>{"10 dana"}</span><span>{"Predrag Babarogić"}</span></p>{" "}</section>{" "}<section id="ruta" style={{"maxWidth":"1120px","margin":"0 auto","padding":"48px clamp(20px, 5cqi, 32px) clamp(56px, 8cqi, 104px)","display":"flex","flexDirection":"column","gap":"28px"}}>{" "}<div style={{"display":"flex","flexWrap":"wrap","justifyContent":"space-between","alignItems":"baseline","gap":"8px 24px"}}>{" "}<h2 style={{"margin":"0","fontFamily":"Newsreader, Georgia, serif","fontWeight":"400","fontSize":"clamp(28px, 3.4cqi, 36px)","letterSpacing":"-0.02em"}}>{"Put po danima"}</h2>{" "}<p style={{"margin":"0","fontSize":"15px","color":"var(--fg-52525b, #52525B)"}}>{"Izaberi dan i čitaj redom ili preskoči na ono što te zanima."}</p>{" "}</div>{" "}<div style={{"display":"grid","gridTemplateColumns":"repeat(auto-fill, minmax(min(100%, 300px), 1fr))","gap":"16px"}}>{" "}{(v.days || []).map((d, __i0) => (<Fragment key={__i0}>{" "}<a className="eg-card" href={fixHref(d.href)} style={css(d.cardStyle)}>{" "}{d.hasImg ? (<>{" "}<img src={d.img} alt={d.alt} loading="lazy" style={css(d.imgStyle)} />{" "}</>) : null}{" "}{d.noImg ? (<>{" "}<span style={{"display":"flex","alignItems":"center","justifyContent":"center","aspectRatio":"16 / 10","background":"var(--bg-efebe3, #EFEBE3)","fontFamily":"Inter, -apple-system, BlinkMacSystemFont, sans-serif","fontSize":"12px","color":"var(--fg-8a8478, #8A8478)"}}>{"Fotografije uskoro"}</span>{" "}</>) : null}{" "}<span style={{"display":"flex","flexDirection":"column","gap":"6px","padding":"16px 20px 20px","flex":"1"}}>{" "}<span style={{"fontFamily":"Inter, -apple-system, BlinkMacSystemFont, sans-serif","fontSize":"13px","color":"var(--fg-8a4f17, #8A4F17)"}}>{"DAN "}{d.num}</span>{" "}<span style={{"fontFamily":"Newsreader, Georgia, serif","fontSize":"22px","lineHeight":"1.25","color":"var(--fg-18181b, #18181B)"}}>{d.short}</span>{" "}<span style={{"fontSize":"14px","lineHeight":"1.5","color":"var(--fg-52525b, #52525B)"}}>{d.places}</span>{" "}</span>{" "}</a>{" "}</Fragment>))}{" "}</div>{" "}<div style={{"display":"flex","justifyContent":"center"}}>{" "}<a href={fixHref("Dan-01.dc.html")} style={{"display":"inline-flex","alignItems":"center","minHeight":"48px","padding":"0 26px","borderRadius":"999px","background":"var(--bg-18181b, #18181B)","color":"var(--fg-faf9f6, #FAF9F6)","fontWeight":"500","fontSize":"15px","textDecoration":"none"}}>{"Kreni od Dana 1 →"}</a>{" "}</div>{" "}</section>{" "}<footer style={{"background":"var(--bg-232b35, #232B35)","color":"var(--fg-f3f1ec, #F3F1EC)"}}>{" "}<div style={{"maxWidth":"1120px","margin":"0 auto","padding":"48px clamp(20px, 5cqi, 32px)","display":"flex","flexWrap":"wrap","justifyContent":"space-between","gap":"12px","fontFamily":"Inter, -apple-system, BlinkMacSystemFont, sans-serif","fontSize":"13px","color":"var(--fg-aeb8c4, #AEB8C4)"}}>{" "}<span>{"© 2026 Predrag Babarogić"}</span>{" "}<a href={fixHref("mailto:babarogicp@gmail.com")} style={{"color":"var(--fg-b9ccf5, #B9CCF5)"}}>{"babarogicp@gmail.com"}</a>{" "}</div>{" "}</footer>{" "}</div>{" "}</div>);
}
