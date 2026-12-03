import { notFound } from 'next/navigation';
import OMeni from '../../components/dc/OMeni';
import { PAGES, SHOW_ABOUT } from '../../lib/routes';
import { meta } from '../../lib/seo';

// Stranica je privremeno sakrivena; vrati SHOW_ABOUT = true u lib/routes.js da se ponovo prikaže.
export const metadata = SHOW_ABOUT
  ? meta({ ...PAGES.about, path: '/o-meni', image: '/media/o-meni/slika-01.jpg', type: 'profile' })
  : { robots: { index: false, follow: false } };

export default function Page() {
  if (!SHOW_ABOUT) notFound();
  return <OMeni />;
}
