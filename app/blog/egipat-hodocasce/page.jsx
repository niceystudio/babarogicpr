import Egipat from '../../../components/dc/Egipat';
import { PAGES, BLOG_BASE } from '../../../lib/routes';
import { meta, dayImage } from '../../../lib/seo';

export const metadata = meta({ ...PAGES.egypt, path: BLOG_BASE, image: dayImage(6), type: 'article' });

export default function Page() {
  return <Egipat />;
}
