// Adrese i SEO podaci stranica (iz blog/seo-plan.md).

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.babarogicpr.site').replace(/\/$/, '');
export const SITE_NAME = 'Predrag Babarogić';
export const BLOG_BASE = '/blog/egipat-hodocasce';

export const DAY_SLUGS = [
  'dan-1-beograd-atina-kairo',
  'dan-2-koptski-kairo',
  'dan-3-giza-sveti-simon',
  'dan-4-sveti-antonije-i-pavle',
  'dan-5-suec-raito',
  'dan-6-sveta-katarina',
  'dan-7-mojsijeva-gora',
  'dan-8-wadi-el-natrun',
  'dan-9-aleksandrija',
  'dan-10-povratak',
];

export const PAGES = {
  home: {
    title: 'Predrag Babarogić – Senior Product Manager i putopisi',
    description:
      'Predrag Babarogić, Senior Product Manager iz Novog Sada. Pišem o digitalnim proizvodima, ljudima i putovanjima. Najnoviji putopis: hodočašće u Egipat.',
  },
  about: {
    title: 'O meni | Predrag Babarogić',
    description:
      'Predrag Babarogić, Senior Product Manager iz Novog Sada. Više od deset godina u razvoju digitalnih proizvoda.',
  },
  blog: {
    title: 'Blog | Predrag Babarogić',
    description:
      'Tekstovi Predraga Babarogića o digitalnim proizvodima, ljudima i putovanjima. Za sada: putopis sa hodočašća u Egipat.',
  },
  egypt: {
    title: 'Hodočašće u Egipat: 10 dana od Kaira do Sinaja | Putopis',
    description:
      'Putopis sa hodočašća u Egipat: koptski Kairo, manastiri Svetog Antonija i Pavla, Sveta Ekaterina, noćni uspon na Mojsijevu goru i Aleksandrija, dan po dan.',
  },
};

export const DAYS = [
  ['Dan 1: Beograd, Atina, Kairo | Hodočašće u Egipat', 'Prvi dan hodočašća u Egipat: let iz Beograda, devet sati čekanja u Atini, noćni dolazak u Kairo, vodič Moheb i noć u vojnom hotelu The Guard.'],
  ['Dan 2: Koptski Kairo, Viseća crkva i Zeitun | Egipat', 'Hrišćanski Kairo za jedan dan: crkva Svetog Đorđa, Viseća crkva, Zeitun, mesto javljanja Presvete Bogorodice, i kelija Svetog Nektarija.'],
  ['Dan 3: Piramide, Grad smeća i Sveti Simon | Egipat', 'Piramide u Gizi, Manšijat Naser i zajednica Zabalina, i pećinska crkva Svetog Simona Kožara uklesana u stene Mokatama, za 20.000 vernika.'],
  ['Dan 4: Manastiri Svetog Antonija i Pavla | Egipat', 'Kroz Istočnu pustinju do najstarijih manastira na svetu: Sveti Antonije Veliki i Sveti Pavle Tivejski, oaza pod liticama i noć na Crvenom moru.'],
  ['Dan 5: Preko Sueca do Sinaja i manastira Raito | Egipat', 'Tunelom ispod Sueckog kanala iz Afrike u Aziju, manastir Raito i 43 mučenika u El-Toru, pa uspon u planine do Svete Ekaterine.'],
  ['Dan 6: Manastir Svete Ekaterine na Sinaju | Egipat', 'Liturgija u pet ujutru, Nesagoriva kupina, riznica i ikona Gospoda Sinajskog, i uspon do isposnice gde je živeo Starac Pajsije.'],
  ['Dan 7: Noćni uspon na Mojsijevu goru | Egipat', 'Noćni uspon na Mojsijevu goru: kamilja staza pod zvezdama, 750 Stepenica pokajanja, liturgija na vrhu od 2.285 m i svitanje nad Sinajem.'],
  ['Dan 8: Wadi El Natrun, pustinja monaha | Egipat', 'Četiri drevna manastira Wadi El Natruna: Sveti Makarije, Sveti Bišoj, Sirijski manastir i Baramos, kolevka hrišćanskog monaštva.'],
  ['Dan 9: Aleksandrija, Sveti Marko i Sveti Mina | Egipat', 'Aleksandrija: liturgija u manastiru Svetog Save, koptska katedrala Svetog Marka, šetalište uz more i manastir Svetog Mine u Mariutu.'],
  ['Dan 10: Deset nezaboravnih dana | Egipat', 'Povratak kući i utisci posle deset dana hodočašća u Egipat: šta nosimo sa sobom i zašto se hrišćanski Egipat vredi doživeti.'],
].map(([title, description], i) => ({ n: i + 1, slug: DAY_SLUGS[i], title, description }));

// Stranica „O meni“ je privremeno sakrivena. Promeni u true da se vrati
// (i ukloni klasu .about-hidden iz app/globals.css).
export const SHOW_ABOUT = false;
