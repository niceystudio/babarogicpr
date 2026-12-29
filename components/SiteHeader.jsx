// Zaglavlje sajta za stranice koje nisu nastale na platnu (isti izgled kao u components/dc/).
const link = { minHeight: 44, display: 'inline-flex', alignItems: 'center', textDecoration: 'none', color: 'var(--fg-52525b, #52525B)' };

export default function SiteHeader() {
  return (
    <header style={{ boxSizing: 'border-box', width: '100%', maxWidth: 1184, margin: '0 auto', padding: '20px clamp(20px, 5cqi, 32px)', display: 'flex', flexWrap: 'wrap', gap: '12px 24px', justifyContent: 'space-between', alignItems: 'center' }}>
      <a href="/" style={{ ...link, fontFamily: 'Newsreader, Georgia, serif', fontSize: 20, color: 'var(--fg-18181b, #18181B)' }}>Predrag Babarogić</a>
      <nav aria-label="Glavna navigacija" style={{ display: 'flex', gap: 24, fontSize: 15 }}>
        <a href="/blog" style={link}>Blog</a>
        <a className="about-hidden" href="/o-meni" style={link}>O meni</a>
        <span data-theme-slot="1" style={{ display: 'inline-flex', alignItems: 'center' }} />
      </nav>
    </header>
  );
}
