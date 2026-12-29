import './anatomija.css';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import BackToTop from '../../components/BackToTop';
import AnatomijaApp from '../../components/AnatomijaApp';

// Stranica se deli samo linkom: nije u navigaciji ni u sitemapu i ne indeksira se.
export const metadata = {
  title: { absolute: 'Anatomija mišića | Pomoć pri učenju' },
  description: 'Vežbe, mišići, kartice i simulacija kolokvijuma.',
  robots: { index: false, follow: false, noarchive: true, noimageindex: true },
};

export default function Page() {
  return (
    <div className="dc-root">
      <div className="ana">
        <SiteHeader />
        <section className="ana-hero">
          <div>
            <p className="ana-kick">Pomoć pri učenju</p>
            <h1>Anatomija mišića</h1>
          </div>
          <div className="sw" id="sw" role="group" aria-label="Deo tela">
            <button type="button" data-p="kra">Kranijalni deo</button>
            <button type="button" data-p="kau">Kaudalni deo</button>
          </div>
        </section>
        <div id="ana-top" />
        <div className="ana-bar">
          <nav id="nav" aria-label="Delovi stranice">
            <a href="#vezbe">Vežbe</a>
            <a href="#misici">Mišići</a>
            <a href="#kartice">Kartice</a>
            <a href="#simulacija">Simulacija</a>
          </nav>
        </div>
        <main id="main" suppressHydrationWarning><p className="mut">Učitavam…</p></main>
        <dialog id="dlg" aria-label="Mišić" />
        <SiteFooter />
      </div>
      <BackToTop />
      <AnatomijaApp base="/anatomija-k7m4x9q2" />
    </div>
  );
}
