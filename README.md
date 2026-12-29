# babarogicpr

Lični sajt Predraga Babarogića: početna, O meni i putopisi „Hodočašće u Egipat“ i „Srbi na Islandu“.

- Next.js, statički izvoz (`output: 'export'`), objavljuje se na Vercelu.
- Stranice su dizajnirane na Claude platnu. Izvorni `.dc.html` fajlovi su u `dc-src/`;
  `scripts/convert-dc.mjs` ih pre svakog builda prevodi u React komponente u `components/dc/`.
- Fotografije i snimci su u `public/media/` (WebP i mp4). `scripts/media-names.json` povezuje
  adrese sa platna (`/_blob/<id>`) sa fajlovima.
- Adrese stranica, naslovi i opisi za pretragu: `lib/routes.js`.
- Putopis Island: `dc-src/Island.dc.html` (naslovna) i `dc-src/IslandDan.dc.html` (šablon dana sa sadržajem),
  fotografije i mape u `public/media/island/`. Dan se objavljuje kad mu se u `ISLAND_DAYS` (`lib/routes.js`) stavi `ready: true`.

## Rad

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # gotov sajt u out/
```

Kada se doda domen, u Vercelu postaviti `NEXT_PUBLIC_SITE_URL=https://tvoj-domen.rs`
(koristi se za kanonske adrese, sitemap i Open Graph).

## Materijali za učenje (samo preko linka)

Stranica `app/anatomija-k7m4x9q2/` koristi zaglavlje, futer, temu i boje sajta, a sadržaj i logika su u
`public/anatomija-k7m4x9q2/` (`data*.js`, `izvodjenje.js`, `app.js`, slike u WebP formatu, PDF skripte). Namerno nije u
navigaciji ni u sitemapu, a `vercel.json` joj dodaje zabranu indeksiranja. Ne dodavati je u `robots.txt`: pretraživač tada
ne bi video tu zabranu.
