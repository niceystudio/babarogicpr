import Blog from '../../components/dc/Blog';
import { PAGES, SITE_URL, BLOG_BASE, ISLAND_BASE } from '../../lib/routes';
import { meta, JsonLd } from '../../lib/seo';

export const metadata = meta({ ...PAGES.blog, path: '/blog', image: '/media/egipat/dan-04/hero-3-lg.webp' });

export default function Page() {
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Blog', name: 'Blog – Predrag Babarogić', url: SITE_URL + '/blog',
        inLanguage: 'sr', author: { '@type': 'Person', name: 'Predrag Babarogić', url: SITE_URL + '/' },
        blogPost: [
          { '@type': 'BlogPosting', headline: 'Srbi na Islandu: 3.400 kilometara vatre, leda i čistog ludila', url: SITE_URL + ISLAND_BASE },
          { '@type': 'BlogPosting', headline: 'Egipat: deset dana hodočašća od Kaira do Sinaja', url: SITE_URL + BLOG_BASE },
        ],
      }} />
      <Blog />
    </>
  );
}
