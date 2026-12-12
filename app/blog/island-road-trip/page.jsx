import Island from '../../../components/dc/Island';
import MapZoom from '../../../components/MapZoom';
import BackToTop from '../../../components/BackToTop';
import { PAGES, ISLAND_BASE } from '../../../lib/routes';
import { meta, islandImage } from '../../../lib/seo';

export const metadata = meta({ ...PAGES.island, path: ISLAND_BASE, image: islandImage(4), type: 'article' });

export default function Page() {
  return (<><div className="isl-theme"><Island /></div><BackToTop /><MapZoom /></>);
}
