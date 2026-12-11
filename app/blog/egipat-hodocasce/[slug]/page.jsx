import { notFound } from 'next/navigation';
import DanStrana from '../../../../components/dc/DanStrana';
import ScrollActiveDay from '../../../../components/ScrollActiveDay';
import BackToTop from '../../../../components/BackToTop';
import PlyrVideos from '../../../../components/PlyrVideos';
import LightboxFx from '../../../../components/LightboxFx';
import DayToc from '../../../../components/DayToc';
import { DAYS, BLOG_BASE, SITE_URL } from '../../../../lib/routes';
import { meta, dayImage, JsonLd } from '../../../../lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return DAYS.map((d) => ({ slug: d.slug }));
}

const bySlug = (slug) => DAYS.find((d) => d.slug === slug);

export async function generateMetadata({ params }) {
  const d = bySlug((await params).slug);
  if (!d) return {};
  return meta({ title: d.title, description: d.description, path: BLOG_BASE + '/' + d.slug, image: dayImage(d.n), type: 'article' });
}

export default async function Page({ params }) {
  const d = bySlug((await params).slug);
  if (!d) notFound();
  const img = dayImage(d.n);
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BlogPosting',
        headline: d.title.split(' | ')[0], description: d.description,
        author: { '@type': 'Person', name: 'Predrag Babarogić', url: SITE_URL + '/' },
        image: img ? SITE_URL + img : undefined, inLanguage: 'sr',
        mainEntityOfPage: SITE_URL + BLOG_BASE + '/' + d.slug,
        isPartOf: { '@type': 'Blog', name: 'Hodočašće u Egipat', url: SITE_URL + BLOG_BASE },
      }} />
      <div className="egy-theme"><DanStrana day={d.n} /></div>
      <ScrollActiveDay />
      <BackToTop />
      <PlyrVideos />
      <LightboxFx />
      <DayToc />
    </>
  );
}
