import { DAYS, BLOG_BASE, SITE_URL, SHOW_ABOUT } from '../lib/routes';

export const dynamic = 'force-static';

export default function sitemap() {
  const paths = ['/', ...(SHOW_ABOUT ? ['/o-meni'] : []), '/blog', BLOG_BASE, ...DAYS.map((d) => BLOG_BASE + '/' + d.slug)];
  return paths.map((p) => ({ url: SITE_URL + p, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7 }));
}
