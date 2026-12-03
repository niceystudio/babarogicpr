export default function NotFound() {
  return (
    <main style={{ maxWidth: 640, margin: '0 auto', padding: '120px 24px', fontFamily: 'Inter, sans-serif', color: '#18181B' }}>
      <h1 style={{ fontFamily: 'Newsreader, Georgia, serif', fontWeight: 400, fontSize: 44, margin: 0 }}>Stranica nije pronađena</h1>
      <p style={{ color: '#52525B' }}>Adresa ne postoji ili je promenjena.</p>
      <a href="/" style={{ color: '#1D4ED8' }}>Na početnu stranu</a>
    </main>
  );
}
