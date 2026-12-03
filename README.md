# babarogicpr

Lični sajt Predraga Babarogića: početna, O meni i putopis „Hodočašće u Egipat“.

- Next.js, statički izvoz (`output: 'export'`), objavljuje se na Vercelu.
- Stranice su dizajnirane na Claude platnu. Izvorni `.dc.html` fajlovi su u `dc-src/`;
  `scripts/convert-dc.mjs` ih pre svakog builda prevodi u React komponente u `components/dc/`.
- Fotografije i snimci su u `public/media/` (WebP i mp4). `scripts/media-names.json` povezuje
  adrese sa platna (`/_blob/<id>`) sa fajlovima.
- Adrese stranica, naslovi i opisi za pretragu: `lib/routes.js`.

## Rad

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # gotov sajt u out/
```

Kada se doda domen, u Vercelu postaviti `NEXT_PUBLIC_SITE_URL=https://tvoj-domen.rs`
(koristi se za kanonske adrese, sitemap i Open Graph).
