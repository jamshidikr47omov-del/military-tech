import { Equipment } from '@/types';

export const helicoptersData: Equipment[] = [
  {
    id: 'ka-52-alligator',
    slug: 'ka-52-alligator',
    category: 'helicopters',
    subcategory: 'attack_helicopter',
    officialName: 'Kamov Ka-52 "Alligator" (Hokum-B)',
    manufacturer: 'Progress Arsenyev Aviation Company / Russian Helicopters',
    countryCode: 'RU',
    yearIntroduced: 2011,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'Kamov Ka-52',
    galleryImages: [],
    has3DModel: true,
    model3DId: 'ka52',
    specifications: {
      role: 'All-Weather Attack and Reconnaissance Helicopter',
      crew: '2 (Pilot and Weapons Systems Officer side-by-side)',
      rotorSystem: 'Coaxial counter-rotating rotors (no tail rotor needed)',
      maxSpeed: '300 km/h (dive: 350 km/h)',
      combatRadius: '470 km',
      serviceCeiling: '5,500 m',
      armament: '30mm 2A42 selective-fire cannon, 12 × Vikhr-1 supersonic ATGMs, Igla-S AAMs, B-8V20 rocket pods',
      sensors: 'FH01 Arbalet-52 dual-band radar, GOES-451 electro-optical turret, L370 Vitebsk DIRCM suite',
      safety: 'K-37-800M rocket-assisted crew ejection seats (rotor blades jettisoned prior to ejection)',
    },
    translations: {
      uz: {
        name: 'Ka-52 «Alligator» zarbdor vertolyoti',
        description: 'Ka-52 — koaksial (qarama-qarshi aylanuvchi ikki vintli) sxemaga ega, dunyoda yagona uchuvchilarni katapulta qilish tizimi bilan jihozlangan har qanday ob-havoda harakatlanuvchi og\'ir zarbdor vertolyot.',
        history: 'Mashhur bir kishilik Ka-50 «Qora akula» asosida Kamov konstruktorlik byurosi tomonidan yaratilgan. 2011-yilda Rossiya armiya aviatsiyasiga qabul qilingan.',
        technicalOverview: 'Dum vinti yo\'qligi tufayli kuchli yon shamolda barqaror, 30 mm 2A42 to\'pi, 10 km gacha uchuvchi «Vixr-1» tovushdan tez tankka qarshi raketalari va «Vitebsk» lazerli mudofaa tizimiga ega.'
      },
      en: {
        name: 'Kamov Ka-52 Alligator Attack Helicopter',
        description: 'The Ka-52 Alligator is a twin-seat reconnaissance and combat attack helicopter featuring Kamov’s signature coaxial counter-rotating rotor layout.',
        history: 'Evolved from the single-seat Ka-50 Black Shark. Series deliveries commenced in 2011, establishing it as a primary close air support platform.',
        technicalOverview: 'Tail-rotorless coaxial design confers exceptional hovering agility in high-altitude/hot conditions. Outfitted with K-37-800M ejection seats, Arbalet-52 radar, and the Vitebsk directional infrared countermeasures (DIRCM) system.'
      },
      ru: {
        name: 'Боевой вертолет Ка-52 «Аллигатор»',
        description: 'Ка-52 — российский разведывательно-ударный вертолет с соосной схемой расположения несущих винтов, предназначенный для уничтожения бронетехники и воздушных целей.',
        history: 'Разработан ОКБ «Камов». Серийно выпускается заводом «Прогресс» и состоит на вооружении армейской авиации ВКС России с 2011 года.',
        technicalOverview: 'Соосная схема винтов, катапультно-амортизационная система спасения экипажа К-37-800М, РЛС «Арбалет-52», ПТУР «Вихрь-1» и бортовой комплекс обороны Л370 «Витебск».'
      }
    }
  },
  {
    id: 'ah-64e-apache-guardian',
    slug: 'ah-64e-apache-guardian',
    category: 'helicopters',
    subcategory: 'attack_helicopter',
    officialName: 'Boeing AH-64E Apache Guardian',
    manufacturer: 'Boeing Defense, Space & Security',
    countryCode: 'US',
    yearIntroduced: 2013,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'Boeing AH-64 Apache',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      role: 'Heavy Attack Helicopter',
      crew: '2 (Pilot rear, Co-pilot/Gunner forward in tandem)',
      maxSpeed: '293 km/h (158 knots)',
      combatRadius: '480 km',
      serviceCeiling: '6,100 m',
      powerplant: '2 × General Electric T700-GE-701D turboshaft engines (1,994 shp each)',
      radar: 'AN/APG-78 Longbow mast-mounted millimeter-wave fire control radar',
      armament: '1 × 30mm M230 Chain Gun, up to 16 × AGM-114 Hellfire or JAGM missiles, Hydra 70 rockets',
      mannedUnmannedTeaming: 'MUM-T Level 4 drone control capability from cockpit',
    },
    translations: {
      uz: {
        name: 'AH-64E Apache Guardian zarbdor vertolyoti',
        description: 'AH-64E — AQSh va NATO davlatlarining Longbow radari va uchuvchisiz apparatlarni boshqarish qobiliyatiga ega eng zamonaviy og\'ir zarbdor vertolyoti.',
        history: 'AH-64D Longbow modelining tubdan yangilangan varianti sifatida yaratilgan va 2013-yilda AQSh armiyasi xizmatiga topshirilgan.',
        technicalOverview: 'Vint tepasida joylashgan AN/APG-78 Longbow millimetrli radari 128 tagacha nishonni bir vaqtda aniqlaydi. Dronlarni havoda to\'g\'ridan-to\'g\'ri kabinadan boshqarish (MUM-T) imkoniyatiga ega.'
      },
      en: {
        name: 'Boeing AH-64E Apache Guardian',
        description: 'The AH-64E Apache Guardian is the primary multi-role attack helicopter for the US Army, featuring mast-mounted millimeter-wave radar and drone teaming.',
        history: 'Formally known as AH-64D Block III, redesignated AH-64E in 2012 and fielded globally across premier allied armed forces.',
        technicalOverview: 'Equipped with upgraded T700-GE-701D engines with composite rotor blades, Manned-Unmanned Teaming (MUM-T) enabling aircrew to control UAV sensors and flightpaths, and AN/APG-78 Longbow radar.'
      },
      ru: {
        name: 'Ударный вертолет AH-64E Apache Guardian',
        description: 'AH-64E — новейшая модификация всепогодного ударного вертолета «Апач», оснащенная композитными лопастями и надвтулочной РЛС Лонгбоу.',
        history: 'Серийно поставляется Армии США с 2013 года, а также на экспорт в Великобританию, Израиль, Польшу, Тайвань и Саудовскую Аравию.',
        technicalOverview: 'Миллиметровая РЛС AN/APG-78 Longbow, пушка М230 калибра 30 мм, ракеты AGM-114 Hellfire и аппаратура сопряжения с беспилотными аппаратами MUM-T.'
      }
    }
  },
  {
    id: 'mi-24p-hind',
    slug: 'mi-24p-hind',
    category: 'helicopters',
    subcategory: 'attack_helicopter',
    officialName: 'Mil Mi-24P "Krokodil" (Hind-F)',
    manufacturer: 'Mil Moscow Helicopter Plant / Rostvertol',
    countryCode: 'RU',
    yearIntroduced: 1981,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'Mil Mi-24',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      role: 'Heavy Attack and Troop Transport Helicopter',
      crew: '2-3 + up to 8 fully equipped soldiers in troop compartment',
      maxSpeed: '320 km/h',
      range: '450 km',
      armament: 'Fixed twin-barrel 30mm GSh-30-2K autocannon (750 rounds), 9M114 Shturm-V / 9M120 Ataka ATGMs, S-8 rockets',
      serviceCeiling: '4,500 m',
    },
    translations: {
      uz: {
        name: 'Mi-24P «Krokodil» og\'ir jangovar vertolyoti',
        description: 'Mi-24P — afsonaviy zarbdor va ayni paytda 8 nafar desantchini tashiydigan «uchar tank» nomini olgan og\'ir vertolyot.',
        history: 'O\'zbekiston Qurolli Kuchlari safida ham xizmat qilayotgan eng ishonchli jangovar vertolyotlardan biri.',
        technicalOverview: 'O\'ng bortida o\'rnatilgan kuchli 30 mm GSh-30-2K to\'pi, zirhlangan kabina kabinasi va desant bo\'limi bilan ajralib turadi.'
      },
      en: {
        name: 'Mil Mi-24P Hind-F Combat Helicopter',
        description: 'The Mi-24P is a legendary heavy gunship and low-capacity troop transport known universally for its heavy titanium cockpit tub and twin 30mm side cannon.',
        history: 'Adopted in 1981 and widely operated by over 50 nations, including the Armed Forces of Uzbekistan.',
        technicalOverview: 'Armed with the fixed dual-barrel 30mm GSh-30-2K automatic cannon alongside Shturm/Ataka anti-tank missiles and B-8V20 unguided rocket pods.'
      },
      ru: {
        name: 'Транспортно-боевой вертолет Ми-24П',
        description: 'Ми-24П — тяжелый ударный вертолет с неподвижной спаренной пушечной установкой ГШ-30-2К и возможностью перевозки 8 десантников.',
        history: 'Серийно производился с 1981 по 1989 год. Состоит на вооружении ВВС десятков стран, включая Республику Узбекистан.',
        technicalOverview: 'Бронированная кабина с лобовыми бронестеклами, пушка ГШ-30-2К калибра 30 мм с высоким темпом стрельбы и комплекс управляемого вооружения «Штурм-В».'
      }
    }
  }
];
