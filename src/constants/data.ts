import type { Category, ContactInfo, ContactProfile, Product } from '../types/catalog'

export const CONTACT: ContactInfo = {
  whatsapp: "573205851765",
  whatsappDisplay: "+57 320 5851765",
  instagram: "https://www.instagram.com/floristeriarossi/",
  instagramHandle: "@floristeriarossi",
  address: "Carrera 3 #10-57 Local 2 Cartago, Valle",
  // Horario tomado de Google Business. Fin de semana pendiente de confirmación:
  // mantener showHours en false hasta que el negocio confirme el horario completo.
  hours: [
    "Lunes a viernes: 8:30 AM a 6:30 PM",
  ],
  showHours: false,
}

export const CONTACT_PROFILES: ContactProfile[] = [
  {
    name: 'César Cardona Giraldo',
    role: 'Florista',
    photo: '/assets/images/cesar.webp',
    photoClassName: 'object-center',
    whatsapp: '573205851765',
    whatsappDisplay: '3205851765',
    instagram: 'https://www.instagram.com/ccgcesarprado/',
    instagramHandle: 'ccgcesarprado',
  },
  {
    name: 'Lucely Cardona Giraldo',
    role: 'Propietaria',
    photo: '/assets/images/lucely.webp',
    photoClassName: 'object-[50%_15%] scale-[1.18]',
    whatsapp: '573136591946',
    whatsappDisplay: '3136591946',
    instagram: 'https://www.instagram.com/cardona_lucely/',
    instagramHandle: 'cardona_lucely',
  },
]

export const CATEGORIES: Category[] = [
  {"id":"bouquets","label":"Bouquets"},
  {"id":"engalanados","label":"Engalanados"},
  {"id":"fruteros","label":"Fruteros"},
  {"id":"funebres","label":"Fúnebres"},
  {"id":"funebres-en-piana","label":"Fúnebres en Piaña"},
  {"id":"toda-ocasion","label":"Toda Ocasión"}
]

export const PRODUCTS: Product[] = [
  {
    "id": "bouquets-01",
    "name": "Bouquet 01",
    "image": "/assets/images/bouquets/img_20250801_075533_255.webp",
    "thumbnail": "/assets/images/bouquets/img_20250801_075533_255-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-02",
    "name": "Bouquet 02",
    "image": "/assets/images/bouquets/img_20250924_151348_368.webp",
    "thumbnail": "/assets/images/bouquets/img_20250924_151348_368-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-03",
    "name": "Bouquet 03",
    "image": "/assets/images/bouquets/img_20251020_100046_152.webp",
    "thumbnail": "/assets/images/bouquets/img_20251020_100046_152-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-04",
    "name": "Bouquet 04",
    "image": "/assets/images/bouquets/img_20251217_143545_740.webp",
    "thumbnail": "/assets/images/bouquets/img_20251217_143545_740-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-05",
    "name": "Bouquet 05",
    "image": "/assets/images/bouquets/img_20251219_152219_873_1_.webp",
    "thumbnail": "/assets/images/bouquets/img_20251219_152219_873_1_-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-06",
    "name": "Bouquet 06",
    "image": "/assets/images/bouquets/img_20251220_100750_974.webp",
    "thumbnail": "/assets/images/bouquets/img_20251220_100750_974-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-07",
    "name": "Bouquet 07",
    "image": "/assets/images/bouquets/img_20260308_130143_155.webp",
    "thumbnail": "/assets/images/bouquets/img_20260308_130143_155-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-08",
    "name": "Bouquet 08",
    "image": "/assets/images/bouquets/img_20260308_130202_606.webp",
    "thumbnail": "/assets/images/bouquets/img_20260308_130202_606-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-09",
    "name": "Bouquet 09",
    "image": "/assets/images/bouquets/img_20260501_113553_974.webp",
    "thumbnail": "/assets/images/bouquets/img_20260501_113553_974-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-10",
    "name": "Bouquet 10",
    "image": "/assets/images/bouquets/img_20260814_114332_334_1_.webp",
    "thumbnail": "/assets/images/bouquets/img_20260814_114332_334_1_-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-11",
    "name": "Bouquet 11",
    "image": "/assets/images/bouquets/img-20250527-wa0066.webp",
    "thumbnail": "/assets/images/bouquets/img-20250527-wa0066-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-12",
    "name": "Bouquet 12",
    "image": "/assets/images/bouquets/photoroom-20240414_100230.webp",
    "thumbnail": "/assets/images/bouquets/photoroom-20240414_100230-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-13",
    "name": "Bouquet 13",
    "image": "/assets/images/bouquets/photoroom-20240508_162122.webp",
    "thumbnail": "/assets/images/bouquets/photoroom-20240508_162122-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-14",
    "name": "Bouquet 14",
    "image": "/assets/images/bouquets/photoroom-20240624_121909.webp",
    "thumbnail": "/assets/images/bouquets/photoroom-20240624_121909-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-15",
    "name": "Bouquet 15",
    "image": "/assets/images/bouquets/photoroom-20240917_084011.webp",
    "thumbnail": "/assets/images/bouquets/photoroom-20240917_084011-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-16",
    "name": "Bouquet 16",
    "image": "/assets/images/bouquets/photoroom-20241001_110350.webp",
    "thumbnail": "/assets/images/bouquets/photoroom-20241001_110350-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-17",
    "name": "Bouquet 17",
    "image": "/assets/images/bouquets/photoroom-20241106_151157.webp",
    "thumbnail": "/assets/images/bouquets/photoroom-20241106_151157-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-18",
    "name": "Bouquet 18",
    "image": "/assets/images/bouquets/photoroom-20241125_160226.webp",
    "thumbnail": "/assets/images/bouquets/photoroom-20241125_160226-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-19",
    "name": "Bouquet 19",
    "image": "/assets/images/bouquets/photoroom-20241128_153827.webp",
    "thumbnail": "/assets/images/bouquets/photoroom-20241128_153827-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-20",
    "name": "Bouquet 20",
    "image": "/assets/images/bouquets/screenshot_20251223-163244.webp",
    "thumbnail": "/assets/images/bouquets/screenshot_20251223-163244-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "bouquets-21",
    "name": "Bouquet 21",
    "image": "/assets/images/bouquets/screenshot_20251223-163345.webp",
    "thumbnail": "/assets/images/bouquets/screenshot_20251223-163345-sm.webp",
    "categoryId": "bouquets"
  },
  {
    "id": "engalanados-01",
    "name": "Engalanado 01",
    "image": "/assets/images/engalanados/EN1.webp",
    "thumbnail": "/assets/images/engalanados/EN1-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-02",
    "name": "Engalanado 02",
    "image": "/assets/images/engalanados/EN2.webp",
    "thumbnail": "/assets/images/engalanados/EN2-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-03",
    "name": "Engalanado 03",
    "image": "/assets/images/engalanados/EN3.webp",
    "thumbnail": "/assets/images/engalanados/EN3-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-04",
    "name": "Engalanado 04",
    "image": "/assets/images/engalanados/EN4.webp",
    "thumbnail": "/assets/images/engalanados/EN4-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-05",
    "name": "Engalanado 05",
    "image": "/assets/images/engalanados/EN5.webp",
    "thumbnail": "/assets/images/engalanados/EN5-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-06",
    "name": "Engalanado 06",
    "image": "/assets/images/engalanados/EN6.webp",
    "thumbnail": "/assets/images/engalanados/EN6-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-07",
    "name": "Engalanado 07",
    "image": "/assets/images/engalanados/EN7.webp",
    "thumbnail": "/assets/images/engalanados/EN7-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-08",
    "name": "Engalanado 08",
    "image": "/assets/images/engalanados/EN8.webp",
    "thumbnail": "/assets/images/engalanados/EN8-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-09",
    "name": "Engalanado 09",
    "image": "/assets/images/engalanados/EN9.webp",
    "thumbnail": "/assets/images/engalanados/EN9-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-10",
    "name": "Engalanado 10",
    "image": "/assets/images/engalanados/EN10.webp",
    "thumbnail": "/assets/images/engalanados/EN10-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-11",
    "name": "Engalanado 11",
    "image": "/assets/images/engalanados/EN11.webp",
    "thumbnail": "/assets/images/engalanados/EN11-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-12",
    "name": "Engalanado 12",
    "image": "/assets/images/engalanados/EN12.webp",
    "thumbnail": "/assets/images/engalanados/EN12-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-13",
    "name": "Engalanado 13",
    "image": "/assets/images/engalanados/EN13.webp",
    "thumbnail": "/assets/images/engalanados/EN13-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-14",
    "name": "Engalanado 14",
    "image": "/assets/images/engalanados/EN14.webp",
    "thumbnail": "/assets/images/engalanados/EN14-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "engalanados-15",
    "name": "Engalanado 15",
    "image": "/assets/images/engalanados/EN15.webp",
    "thumbnail": "/assets/images/engalanados/EN15-sm.webp",
    "categoryId": "engalanados"
  },
  {
    "id": "fruteros-01",
    "name": "Frutero 01",
    "image": "/assets/images/fruteros/img_20250618_170053_838.webp",
    "thumbnail": "/assets/images/fruteros/img_20250618_170053_838-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-02",
    "name": "Frutero 02",
    "image": "/assets/images/fruteros/img_20251028_112742_993.webp",
    "thumbnail": "/assets/images/fruteros/img_20251028_112742_993-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-03",
    "name": "Frutero 03",
    "image": "/assets/images/fruteros/img_20260107_084026_690.webp",
    "thumbnail": "/assets/images/fruteros/img_20260107_084026_690-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-04",
    "name": "Frutero 04",
    "image": "/assets/images/fruteros/img_20260215_133803_719.webp",
    "thumbnail": "/assets/images/fruteros/img_20260215_133803_719-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-05",
    "name": "Frutero 05",
    "image": "/assets/images/fruteros/img_20260406_125121_767.webp",
    "thumbnail": "/assets/images/fruteros/img_20260406_125121_767-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-06",
    "name": "Frutero 06",
    "image": "/assets/images/fruteros/img-20250828-wa0039.webp",
    "thumbnail": "/assets/images/fruteros/img-20250828-wa0039-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-07",
    "name": "Frutero 07",
    "image": "/assets/images/fruteros/photoroom-20240203_140805.webp",
    "thumbnail": "/assets/images/fruteros/photoroom-20240203_140805-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-08",
    "name": "Frutero 08",
    "image": "/assets/images/fruteros/photoroom-20240203_141024.webp",
    "thumbnail": "/assets/images/fruteros/photoroom-20240203_141024-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-09",
    "name": "Frutero 09",
    "image": "/assets/images/fruteros/photoroom-20240329_121405.webp",
    "thumbnail": "/assets/images/fruteros/photoroom-20240329_121405-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-10",
    "name": "Frutero 10",
    "image": "/assets/images/fruteros/photoroom-20240329_192544.webp",
    "thumbnail": "/assets/images/fruteros/photoroom-20240329_192544-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-11",
    "name": "Frutero 11",
    "image": "/assets/images/fruteros/photoroom-20240329_192551.webp",
    "thumbnail": "/assets/images/fruteros/photoroom-20240329_192551-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-12",
    "name": "Frutero 12",
    "image": "/assets/images/fruteros/photoroom-20240331_084954.webp",
    "thumbnail": "/assets/images/fruteros/photoroom-20240331_084954-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-13",
    "name": "Frutero 13",
    "image": "/assets/images/fruteros/photoroom-20240418_170529.webp",
    "thumbnail": "/assets/images/fruteros/photoroom-20240418_170529-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-14",
    "name": "Frutero 14",
    "image": "/assets/images/fruteros/photoroom-20240421_191307.webp",
    "thumbnail": "/assets/images/fruteros/photoroom-20240421_191307-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-15",
    "name": "Frutero 15",
    "image": "/assets/images/fruteros/photoroom-20240730_205840.webp",
    "thumbnail": "/assets/images/fruteros/photoroom-20240730_205840-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-16",
    "name": "Frutero 16",
    "image": "/assets/images/fruteros/photoroom-20241007_202233.webp",
    "thumbnail": "/assets/images/fruteros/photoroom-20241007_202233-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-17",
    "name": "Frutero 17",
    "image": "/assets/images/fruteros/photoroom-20241220_164639.webp",
    "thumbnail": "/assets/images/fruteros/photoroom-20241220_164639-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "fruteros-18",
    "name": "Frutero 18",
    "image": "/assets/images/fruteros/screenshot_20251008-180119.webp",
    "thumbnail": "/assets/images/fruteros/screenshot_20251008-180119-sm.webp",
    "categoryId": "fruteros"
  },
  {
    "id": "funebres-01",
    "name": "Arreglo Fúnebre 01",
    "image": "/assets/images/funebres/img_20250421_101232_120.webp",
    "thumbnail": "/assets/images/funebres/img_20250421_101232_120-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-02",
    "name": "Arreglo Fúnebre 02",
    "image": "/assets/images/funebres/img_20250628_131407_513.webp",
    "thumbnail": "/assets/images/funebres/img_20250628_131407_513-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-03",
    "name": "Arreglo Fúnebre 03",
    "image": "/assets/images/funebres/img_20250929_123337_646.webp",
    "thumbnail": "/assets/images/funebres/img_20250929_123337_646-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-04",
    "name": "Arreglo Fúnebre 04",
    "image": "/assets/images/funebres/img_20251113_170725_181.webp",
    "thumbnail": "/assets/images/funebres/img_20251113_170725_181-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-05",
    "name": "Arreglo Fúnebre 05",
    "image": "/assets/images/funebres/img_20251128_153452_720_1_1.webp",
    "thumbnail": "/assets/images/funebres/img_20251128_153452_720_1_1-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-06",
    "name": "Arreglo Fúnebre 06",
    "image": "/assets/images/funebres/img_20260114_095539_500_1_.webp",
    "thumbnail": "/assets/images/funebres/img_20260114_095539_500_1_-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-07",
    "name": "Arreglo Fúnebre 07",
    "image": "/assets/images/funebres/img_20260124_190545_451.webp",
    "thumbnail": "/assets/images/funebres/img_20260124_190545_451-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-08",
    "name": "Arreglo Fúnebre 08",
    "image": "/assets/images/funebres/img-20260806-wa0040.webp",
    "thumbnail": "/assets/images/funebres/img-20260806-wa0040-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-09",
    "name": "Arreglo Fúnebre 09",
    "image": "/assets/images/funebres/photoroom-20240225_171516.webp",
    "thumbnail": "/assets/images/funebres/photoroom-20240225_171516-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-10",
    "name": "Arreglo Fúnebre 10",
    "image": "/assets/images/funebres/photoroom-20240819_221830.webp",
    "thumbnail": "/assets/images/funebres/photoroom-20240819_221830-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-11",
    "name": "Arreglo Fúnebre 11",
    "image": "/assets/images/funebres/screenshot_20250319-172119.webp",
    "thumbnail": "/assets/images/funebres/screenshot_20250319-172119-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-12",
    "name": "Arreglo Fúnebre 12",
    "image": "/assets/images/funebres/screenshot_20250319-172147.webp",
    "thumbnail": "/assets/images/funebres/screenshot_20250319-172147-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-13",
    "name": "Arreglo Fúnebre 13",
    "image": "/assets/images/funebres/screenshot_20250705-151203.webp",
    "thumbnail": "/assets/images/funebres/screenshot_20250705-151203-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-14",
    "name": "Arreglo Fúnebre 14",
    "image": "/assets/images/funebres/screenshot_20250705-151309.webp",
    "thumbnail": "/assets/images/funebres/screenshot_20250705-151309-sm.webp",
    "categoryId": "funebres"
  },
  {
    "id": "funebres-en-piana-01",
    "name": "Arreglo en Piaña 01",
    "image": "/assets/images/funebres-en-piana/img_20250319_091904_365.webp",
    "thumbnail": "/assets/images/funebres-en-piana/img_20250319_091904_365-sm.webp",
    "categoryId": "funebres-en-piana"
  },
  {
    "id": "funebres-en-piana-02",
    "name": "Arreglo en Piaña 02",
    "image": "/assets/images/funebres-en-piana/img_20250909_163412_129.webp",
    "thumbnail": "/assets/images/funebres-en-piana/img_20250909_163412_129-sm.webp",
    "categoryId": "funebres-en-piana"
  },
  {
    "id": "funebres-en-piana-03",
    "name": "Arreglo en Piaña 03",
    "image": "/assets/images/funebres-en-piana/img_20260428_105610_843.webp",
    "thumbnail": "/assets/images/funebres-en-piana/img_20260428_105610_843-sm.webp",
    "categoryId": "funebres-en-piana"
  },
  {
    "id": "funebres-en-piana-04",
    "name": "Arreglo en Piaña 04",
    "image": "/assets/images/funebres-en-piana/img-20250422-wa0031.webp",
    "thumbnail": "/assets/images/funebres-en-piana/img-20250422-wa0031-sm.webp",
    "categoryId": "funebres-en-piana"
  },
  {
    "id": "funebres-en-piana-05",
    "name": "Arreglo en Piaña 05",
    "image": "/assets/images/funebres-en-piana/img-20260402-wa0019.webp",
    "thumbnail": "/assets/images/funebres-en-piana/img-20260402-wa0019-sm.webp",
    "categoryId": "funebres-en-piana"
  },
  {
    "id": "funebres-en-piana-06",
    "name": "Arreglo en Piaña 06",
    "image": "/assets/images/funebres-en-piana/photoroom-20240226_112514.webp",
    "thumbnail": "/assets/images/funebres-en-piana/photoroom-20240226_112514-sm.webp",
    "categoryId": "funebres-en-piana"
  },
  {
    "id": "funebres-en-piana-07",
    "name": "Arreglo en Piaña 07",
    "image": "/assets/images/funebres-en-piana/photoroom-20240302_193128.webp",
    "thumbnail": "/assets/images/funebres-en-piana/photoroom-20240302_193128-sm.webp",
    "categoryId": "funebres-en-piana"
  },
  {
    "id": "funebres-en-piana-08",
    "name": "Arreglo en Piaña 08",
    "image": "/assets/images/funebres-en-piana/photoroom-20240329_192544.webp",
    "thumbnail": "/assets/images/funebres-en-piana/photoroom-20240329_192544-sm.webp",
    "categoryId": "funebres-en-piana"
  },
  {
    "id": "funebres-en-piana-09",
    "name": "Arreglo en Piaña 09",
    "image": "/assets/images/funebres-en-piana/photoroom-20240412_112904.webp",
    "thumbnail": "/assets/images/funebres-en-piana/photoroom-20240412_112904-sm.webp",
    "categoryId": "funebres-en-piana"
  },
  {
    "id": "funebres-en-piana-10",
    "name": "Arreglo en Piaña 10",
    "image": "/assets/images/funebres-en-piana/photoroom-20240918_083440.webp",
    "thumbnail": "/assets/images/funebres-en-piana/photoroom-20240918_083440-sm.webp",
    "categoryId": "funebres-en-piana"
  },
  {
    "id": "funebres-en-piana-11",
    "name": "Arreglo en Piaña 11",
    "image": "/assets/images/funebres-en-piana/photoroom-20250213_122953.webp",
    "thumbnail": "/assets/images/funebres-en-piana/photoroom-20250213_122953-sm.webp",
    "categoryId": "funebres-en-piana"
  },
  {
    "id": "funebres-en-piana-12",
    "name": "Arreglo en Piaña 12",
    "image": "/assets/images/funebres-en-piana/screenshot_20260119-205416.webp",
    "thumbnail": "/assets/images/funebres-en-piana/screenshot_20260119-205416-sm.webp",
    "categoryId": "funebres-en-piana"
  },
  {
    "id": "funebres-en-piana-13",
    "name": "Arreglo en Piaña 13",
    "image": "/assets/images/funebres-en-piana/screenshot_20260323-203252.webp",
    "thumbnail": "/assets/images/funebres-en-piana/screenshot_20260323-203252-sm.webp",
    "categoryId": "funebres-en-piana"
  }
]
