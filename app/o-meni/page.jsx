import OMeni from '../../components/dc/OMeni';
import { PAGES } from '../../lib/routes';
import { meta } from '../../lib/seo';

export const metadata = meta({ ...PAGES.about, path: '/o-meni', image: '/media/o-meni/slika-01.jpg', type: 'profile' });

export default function Page() {
  return <OMeni />;
}
