import Editorial from '../components/dc/Editorial';
import { PAGES, SITE_URL } from '../lib/routes';
import { meta, JsonLd } from '../lib/seo';

export const metadata = meta({ ...PAGES.home, path: '/', image: '/media/pocetna/slika-01.webp', type: 'profile' });

export default function Home() {
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Person', name: 'Predrag Babarogić',
        jobTitle: 'Senior Product Manager', worksFor: { '@type': 'Organization', name: 'Nicey Studio' },
        address: { '@type': 'PostalAddress', addressLocality: 'Novi Sad', addressCountry: 'RS' },
        email: 'mailto:babarogicp@gmail.com', url: SITE_URL + '/',
      }} />
      <Editorial />
    </>
  );
}
