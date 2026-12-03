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
