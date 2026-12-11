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
      'Tekstovi Predraga Babarogića o digitalnim proizvodima, ljudima i putovanjima: putopisi iz Egipta i sa Islanda.',
  },
  island: {
    title: 'Island za 10 dana: road trip od 3.400 km | Putopis',
    description:
      'Deset dana vožnje oko Islanda: ruta po danima, skriveni vodopadi, Zapadni fjordovi, cene, saveti za uštedu i lov na polarnu svetlost.',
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

// Putopis Island 2016 (iz blog/seo-plan.md). Stranica n: 1 = Dan 1–2, 2 = Dan 3 ... 9 = Dan 10, 10 = Epilog.
// ready: false = tekst još nije objavljen (stranica se ne pravi, kartica stoji kao „uskoro“).
export const ISLAND_BASE = '/blog/island-road-trip';
export const ISLAND_DAYS = [
  ['dan-1-2-rejkjavik', true, 'Dan 1–2: Rejkjavik, zaliv koji isparava | Island', 'Dva dana u Rejkjaviku: Hallgrímskirkja, Harpa, Perlan, „najbolji hot-dog na svetu“, islandske cene i auto uz savet „Hold the door“.'],
  ['dan-3-zlatni-krug', true, 'Dan 3: Zlatni krug, Kerið i put ka zapadu | Island', 'Zlatni krug za jedan dan: krater Kerið, Gullfoss, gejzir Strokkur i Þingvellir, pa vožnja ka Grundarfjörðuru uz konje i zalazak sunca.'],
  ['dan-4-snaefellsnes', true, 'Dan 4: Snæfellsnes i noć ka fjordovima | Island', 'Poluostrvo Snæfellsnes: Kirkjufell, Arnarstapi i put ka glečeru Snæfellsjökull, pa najduža vožnja putovanja, 657 km do Ísafjörðura.'],
  ['dan-5-zapadni-fjordovi', true, 'Dan 5: Zapadni fjordovi, Dynjandi, Rauðisandur | Island', 'Zapadni fjordovi: vidikovac Sandafell, vodopad Dynjandi koji smo zvali Đandi, plaža Rauðisandur i kućica sa privatnim vodopadom.'],
  ['dan-6-sever-aldeyjarfoss', true, 'Dan 6: Hvítserkur, Goðafoss i Aldeyjarfoss | Island', 'Sever Islanda: okamenjeni trol Hvítserkur, Akureyri, Vodopad bogova Goðafoss i skriveni Aldeyjarfoss, gde smo bili potpuno sami.'],
  ['dan-7-myvatn-dettifoss', true, 'Dan 7: Hverfjall, Grjótagjá i Dettifoss | Island', 'Vulkanski predeli kod Mývatna: krater Hverfjall, pećina Grjótagjá, Krafla, zastrašujući Dettifoss i Selfoss, pa otključana kuća u Reyðarfjörðuru.'],
  ['dan-8-hengifoss-vestrahorn', true, 'Dan 8: Hengifoss i Vestrahorn na Stokksnesu | Island', 'Istočni fjordovi: pešačenje do vodopada Hengifoss, pusta crna plaža i Vestrahorn, „Betmenova planina“ nad crnim dinama Stokksnesa.'],
  ['dan-9-jokulsarlon-svartifoss', true, 'Dan 9: Jökulsárlón, Svartifoss, Fjaðrárgljúfur | Island', 'Glečerska laguna Jökulsárlón, bazaltni stubovi Svartifossa i kanjon Fjaðrárgljúfur, pa noć u Víku u čekanju polarne svetlosti.'],
  ['dan-10-juzna-obala-aurora', true, 'Dan 10: Južna obala, Gljúfrabúi i Aurora | Island', 'Reynisfjara, Dyrhólaey, olupina aviona na Sólheimasanduru, Skógafoss, Seljalandsfoss, skriveni Gljúfrabúi i polarna svetlost iznad Selfossa.'],
  ['epilog', true, 'Epilog: Island u brojkama | Island', 'Kraj putovanja i cela ruta oko Islanda na jednoj mapi: 3.400 km, 10 dana, 9 prenoćišta, preko 100 km pešačenja i više od 2.500 fotografija.'],
].map(([slug, ready, title, description], i) => ({ n: i + 1, slug, ready, title, description }));
export const ISLAND_SLUGS = ISLAND_DAYS.map((d) => d.slug);

// Stranica „O meni“ je privremeno sakrivena. Promeni u true da se vrati
// (i ukloni klasu .about-hidden iz app/globals.css).
export const SHOW_ABOUT = false;
