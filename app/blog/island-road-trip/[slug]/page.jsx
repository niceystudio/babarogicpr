import { notFound } from 'next/navigation';
import IslandStrana from '../../../../components/dc/IslandStrana';
import ScrollActiveDay from '../../../../components/ScrollActiveDay';
import BackToTop from '../../../../components/BackToTop';
import PlyrVideos from '../../../../components/PlyrVideos';
import LightboxFx from '../../../../components/LightboxFx';
import DayToc from '../../../../components/DayToc';
import { ISLAND_DAYS, ISLAND_BASE, SITE_URL } from '../../../../lib/routes';
import { meta, islandImage, JsonLd } from '../../../../lib/seo';

export const dynamicParams = false;

// Prave se samo dani čiji je tekst objavljen (ready).
export function generateStaticParams() {
  return ISLAND_DAYS.filter((d) => d.ready).map((d) => ({ slug: d.slug }));
}

const bySlug = (slug) => ISLAND_DAYS.find((d) => d.slug === slug && d.ready);

export async function generateMetadata({ params }) {
  const d = bySlug((await params).slug);
  if (!d) return {};
  return meta({ title: d.title, description: d.description, path: ISLAND_BASE + '/' + d.slug, image: islandImage(d.n), type: 'article' });
}

export default async function Page({ params }) {
  const d = bySlug((await params).slug);
  if (!d) notFound();
  const img = islandImage(d.n);
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BlogPosting',
        headline: d.title.split(' | ')[0], description: d.description,
        author: { '@type': 'Person', name: 'Predrag Babarogić', url: SITE_URL + '/' },
        image: img ? SITE_URL + img : undefined, inLanguage: 'sr',
        mainEntityOfPage: SITE_URL + ISLAND_BASE + '/' + d.slug,
        isPartOf: { '@type': 'Blog', name: 'Srbi na Islandu', url: SITE_URL + ISLAND_BASE },
      }} />
      <div className="isl-theme"><IslandStrana day={d.n} /></div>
      <ScrollActiveDay />
      <BackToTop />
      <PlyrVideos />
      <LightboxFx />
      <DayToc />
    </>
  );
}
