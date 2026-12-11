import MEDIA from '../scripts/media-names.json';
import { SITE_URL, SITE_NAME } from './routes';

const ALL = Object.values(MEDIA);

// Fotografija za deljenje (Open Graph): glavna fotografija dana, inače prva fotografija tog dana.
export function dayImage(n) {
  const d = 'egipat/dan-' + String(n).padStart(2, '0') + '/';
  const pick =
    ALL.find((p) => p === d + 'hero-1-lg.webp') ||
    ALL.find((p) => p === d + 'hero-1.webp') ||
    ALL.find((p) => p.startsWith(d) && /\/d\d\d-\d\d-lg\.webp$/.test(p)) ||
    ALL.find((p) => p.startsWith(d) && p.endsWith('.webp'));
  return pick ? '/media/' + pick : undefined;
}

// Fotografija za deljenje stranice putopisa Island: prva fotografija iz kolaža dana.
const ISLAND_OG = { 1: 'dan-01/i01-09-lg.webp', 2: 'dan-03/i03-05-lg.webp', 3: 'dan-04/i04-03-lg.webp', 4: 'dan-05/i05-10-lg.webp', 5: 'dan-06/i06-20-lg.webp', 6: 'dan-07/i07-12-lg.webp', 7: 'dan-08/i08-23-lg.webp', 8: 'dan-09/i09-01-lg.webp', 9: 'dan-10/i10-26-lg.webp', 10: 'dan-10/i10-31-lg.webp' };
export function islandImage(n) {
  return ISLAND_OG[n] ? '/media/island/' + ISLAND_OG[n] : undefined;
}

export function meta({ title, description, path, image, type = 'website' }) {
  const url = SITE_URL + path;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type, siteName: SITE_NAME, locale: 'sr_RS',
      images: image ? [{ url: SITE_URL + image }] : undefined,
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, images: image ? [SITE_URL + image] : undefined },
  };
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
