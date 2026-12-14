import { Equipment } from '@/types';

export const aircraftData: Equipment[] = [
  {
    id: 'f-22-raptor',
    slug: 'f-22-raptor',
    category: 'aircraft',
    subcategory: 'fighter_5gen',
    officialName: 'Lockheed Martin F-22A Raptor',
    manufacturer: 'Lockheed Martin Aeronautics / Boeing Defense',
    countryCode: 'US',
    yearIntroduced: 2005,
    status: 'active',
    generation: '5th Generation Stealth Fighter',
    imageUrl: '',
    wikiTitle: 'Lockheed Martin F-22 Raptor',
    galleryImages: [],
    has3DModel: true,
    model3DId: 'f22',
    specifications: {
      role: 'Air Superiority Stealth Fighter',
      crew: '1 (Pilot)',
      maxSpeed: 'Mach 2.25 (2,414 km/h) at altitude',
      supercruise: 'Mach 1.82 without afterburners',
      combatRange: '852 km (clean) / Ferry: 3,220 km',
      serviceCeiling: '20,000 m (65,000 ft)',
      thrustToWeight: '1.08 (loaded weight)',
      radarCrossSection: '~0.0001 m² (marble-sized)',
      powerplant: '2 × Pratt & Whitney F119-PW-100 afterburning turbofans with 2D thrust vectoring',
      armament: '1 × 20mm M61A2 Vulcan, 6 × AIM-120D AMRAAM, 2 × AIM-9X Sidewinder in internal weapon bays',
    },
    translations: {
      uz: {
        name: 'F-22A Raptor qiruvchi samolyoti',
        description: 'F-22A Raptor — beshinchi avlodga mansub, dunyodagi ilk operativ stels ko\'p maqsadli havoda ustunlikka erishuvchi og\'ir qiruvchi samolyot.',
        history: 'AQSh Harbiy-havo kuchlarining ATF (Advanced Tactical Fighter) dasturi doirasida ishlab chiqilgan. Ilk parvozi 1997-yilda amalga oshirilgan va 2005-yilda qurollanishga qabul qilingan.',
        technicalOverview: 'Superkruiz (forsajsiz tovushdan tez uchish), o\'ta yuqori manyovrchanlik (vektorli tortish kuchiga ega dvigatellar), integratsiyalashgan avionika va AN/APG-77 AESA radariga ega.'
      },
      en: {
        name: 'Lockheed Martin F-22A Raptor',
        description: 'The F-22A Raptor is an all-weather stealth tactical fighter aircraft developed for the USAF, combining stealth, supercruise, supermaneuverability, and sensor fusion.',
        history: 'Born out of the Advanced Tactical Fighter (ATF) program in the late 1980s, the F-22 first flew in 1997 and entered operational service in December 2005 as the world\'s first operational 5th-generation fighter.',
        technicalOverview: 'Features an all-aspect low-observable airframe with internal weapons bays, Pratt & Whitney F119 engines with 2D pitch-axis thrust vectoring nozzles, and an AN/APG-77 Active Electronically Scanned Array (AESA) radar.'
      },
      ru: {
        name: 'Истребитель 5-го поколения F-22A Raptor',
        description: 'F-22A Raptor — американский многоцелевой малозаметный истребитель пятого поколения, созданный для завоевания господства в воздухе.',
        history: 'Разработан по программе ATF консорциумом Lockheed Martin и Boeing. Принят на вооружение ВВС США в 2005 году, став первым в истории строевым истребителем 5-го поколения.',
        technicalOverview: 'Технология малозаметности (Stealth), бесфорсажный сверхзвуковой крейсерский полёт (Supercruise), управляемый вектор тяги в вертикальной плоскости и бортовая РЛС с АФАР AN/APG-77.'
      }
    },
    components: [
      {
        id: 'cockpit',
        name: { uz: 'Germetik kabina va HUD', en: 'Glass Cockpit & HOTAS', ru: 'Фонарь кабины и кабина пилота' },
        description: { uz: 'Keng burchakli indikator (HUD) va ko\'p funksiyali rangli displeylar.', en: 'Integrated helmet cueing, HOTAS flight controls, and panoramic glass displays.', ru: 'Панорамные многофункциональные дисплеи и индикатор на лобовом стекле (ИЛС).' }
      },
      {
        id: 'engines',
        name: { uz: 'F119-PW-100 dvigatellari', en: 'Pratt & Whitney F119 Turbofans', ru: 'Турбореактивные двигатели F119' },
        description: { uz: 'Forsajsiz tovushdan tez uchish (superkruiz) va 2D buriluvchi soplolar.', en: 'Twin afterburning turbofans delivering 35,000 lbf of thrust each with 2D vectoring.', ru: 'Два ТРДДФ с плоскими соплами с управляемым вектором тяги.' }
      },
      {
        id: 'internal_bay',
        name: { uz: 'Ichki qurol bo\'limi', en: 'Internal Weapons Bay', ru: 'Внутрифюзеляжные отсеки вооружения' },
        description: { uz: 'Radar nurlarining qaytishini kamaytirish uchun raketalar fyuzelyaj ichida joylashadi.', en: 'Carries air-to-air missiles internally to maintain a minimal radar cross section.', ru: 'Скрывает ракеты «воздух-воздух» AIM-120 для сохранения малозаметности.' }
      }
    ]
  },
  {
    id: 'su-57-felon',
    slug: 'su-57-felon',
    category: 'aircraft',
    subcategory: 'fighter_5gen',
    officialName: 'Sukhoi Su-57 (PAK FA / Felon)',
    manufacturer: 'Komsomolsk-on-Amur Aircraft Plant (KnAAPO) / Sukhoi',
    countryCode: 'RU',
    yearIntroduced: 2020,
    status: 'active',
    generation: '5th Generation Multirole Stealth Fighter',
    imageUrl: '',
    wikiTitle: 'Sukhoi Su-57',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      role: '5th-Gen Multirole Air Superiority Fighter',
      crew: '1 (Pilot)',
      maxSpeed: 'Mach 2.0 (2,135 km/h)',
      supercruise: 'Mach 1.3 (with Stage 1 AL-41F1 engines)',
      range: '3,500 km (subsonic clean) / 1,500 km (supersonic)',
      serviceCeiling: '20,000 m',
      radarCrossSection: '~0.1–0.5 m²',
      powerplant: '2 × NPO Saturn AL-41F1 (izdeliye 117) / izdeliye 30 afterburning turbofans',
      avionics: 'Sh-121 radar system with N036 Byelka AESA (forward, cheek, and wing-leading edge arrays)',
      armament: '1 × 30mm GSh-30-1, internal bays: 4 × R-77M (K-77M), 2 × R-74M2, Kh-69 cruise missiles',
    },
    translations: {
      uz: {
        name: 'Su-57 ko\'p maqsadli stels qiruvchisi',
        description: 'Su-57 — beshinchi avlodga mansub Rossiyaning ko\'p maqsadli, har qanday ob-havoda havo, quruqlik va dengiz nishonlarini yo\'q qilishga mo\'ljallangan stels qiruvchisi.',
        history: 'PAK FA dasturi doirasida T-50 prototipi sifatida ishlab chiqilgan. Birinchi parvozini 2010-yilda amalga oshirgan va 2020-yil dekabrida Rossiya Aerokosmik kuchlari safiga qabul qilingan.',
        technicalOverview: '3D barcha yo\'nalishlarga buriluvchi vektorli tortish tizimi, Sh-121 ko\'p to\'lqinli radar kompleksi (old, yon va qanot cheti AESA panellari) va optik-lokatsion stansiya (101KS Atoll) bilan ta\'minlangan.'
      },
      en: {
        name: 'Sukhoi Su-57 Multirole Stealth Fighter',
        description: 'The Su-57 is a 5th-generation twin-engine multirole stealth fighter designed for air superiority and precision ground/maritime strikes.',
        history: 'Developed under the PAK FA program (T-50 designators) to supersede MiG-29 and Su-27 airframes. First flew in January 2010 and entered operational service in December 2020.',
        technicalOverview: 'Equipped with 3D all-axis thrust vectoring nozzles providing super-maneuverability, distributed aperture radar suite (N036 Byelka AESA in X and L-bands), and integrated 101KS electro-optical countermeasures.'
      },
      ru: {
        name: 'Многоцелевой истребитель 5-го поколения Су-57',
        description: 'Су-57 — российский многофункциональный истребитель пятого поколения, предназначенный для уничтожения всех видов воздушных, наземных и надводных целей.',
        history: 'Создан ОКБ Сухого в рамках программы ПАК ФА (Т-50). Первый полет состоялся 29 января 2010 года. Поставки серийных машин начались в конце 2020 года.',
        technicalOverview: 'Всеракурсное управление вектором тяги, интегрированная радиоэлектронная система Ш-121 с пятью антеннами АФАР Н036 «Белка», оптико-локационный комплекс 101КС «Атолл» и внутренние грузоотсеки.'
      }
    }
  },
  {
    id: 'f-35-lightning-ii',
    slug: 'f-35-lightning-ii',
    category: 'aircraft',
    subcategory: 'fighter_5gen',
    officialName: 'Lockheed Martin F-35 Lightning II',
    manufacturer: 'Lockheed Martin / BAE Systems / Northrop Grumman',
    countryCode: 'US',
    yearIntroduced: 2015,
    status: 'active',
    generation: '5th Generation Multirole Stealth Fighter',
    imageUrl: '',
    wikiTitle: 'Lockheed Martin F-35 Lightning II',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      role: 'Multirole Stealth Strike Fighter',
      crew: '1 (Pilot)',
      maxSpeed: 'Mach 1.6 (1,960 km/h)',
      combatRadius: '1,239 km (F-35A on internal fuel)',
      serviceCeiling: '15,000 m (50,000 ft)',
      powerplant: '1 × Pratt & Whitney F135-PW-100 afterburning turbofan (191 kN thrust with afterburner)',
      radarCrossSection: '~0.001 m²',
      avionics: 'AN/APG-81 AESA radar, AN/AAQ-37 Electro-optical Distributed Aperture System (DAS), EOTS',
      armament: '1 × 25mm GAU-22/A 4-barrel rotary cannon (F-35A), internal payload up to 2,600 kg',
    },
    translations: {
      uz: {
        name: 'F-35 Lightning II stels qiruvchisi',
        description: 'F-35 Lightning II — beshinchi avlodga mansub, axborotlarni birlashtirish (sensor fusion) tizimi va zamonaviy stels texnologiyasi bilan jihozlangan universal ko\'p maqsadli zarbdor qiruvchi.',
        history: 'JSF (Joint Strike Fighter) dasturi doirasida ishlab chiqilgan. Uch xil variantda ishlab chiqariladi: F-35A (oddiy aerodromdan uchish), F-35B (qisqa yugurib ko\'tarilish va vertikal qo\'nish), F-35C (aviatauvchilar uchun).',
        technicalOverview: 'Dunyodagi eng kuchli bir dvigatelli qiruvchi (F135), uchuvchi shlemiga 360 darajali tasvirni uzatuvchi DAS optik tizimi va AN/APG-81 ilg\'or AESA radari bilan qurollangan.'
      },
      en: {
        name: 'Lockheed Martin F-35 Lightning II',
        description: 'The F-35 Lightning II is a single-engine, all-weather stealth multirole combat aircraft designed for ground-attack, electronic warfare, and air-defense missions.',
        history: 'Born from the Joint Strike Fighter (JSF) program to replace legacy F-16, A-10, Harrier II, and F/A-18 aircraft across the US military and international coalition partners.',
        technicalOverview: 'Pioneered full sensor fusion where radar, DAS (360° situational awareness), and EOTS data combine into a single tactical picture projected onto the pilot\'s Helmet-Mounted Display System (HMDS).'
      },
      ru: {
        name: 'Истребитель-бомбардировщик 5-го поколения F-35',
        description: 'F-35 Lightning II — семейство американских малозаметных многофункциональных истребителей пятого поколения, выпускаемое в трёх основных модификациях (A, B, C).',
        history: 'Победитель конкурса по программе JSF (X-35 против X-32). Принят на вооружение Корпуса морской пехоты США в 2015 году (F-35B) и ВВС США в 2016 году (F-35A).',
        technicalOverview: 'Радар с АФАР AN/APG-81, распределенная оптико-электронная система DAS (6 инфракрасных камер по периметру фюзеляжа), бескомпромиссная интеграция в единую сетецентрическую боевую сеть Link 16/MADL.'
      }
    }
  },
  {
    id: 'su-35s-flanker-e',
    slug: 'su-35s-flanker-e',
    category: 'aircraft',
    subcategory: 'fighter_4gen',
    officialName: 'Sukhoi Su-35S (Flanker-E)',
    manufacturer: 'Sukhoi / KnAAPO',
    countryCode: 'RU',
    yearIntroduced: 2014,
    status: 'active',
    generation: 'Generation 4++ Air Superiority Fighter',
    imageUrl: '',
    wikiTitle: 'Sukhoi Su-35',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      role: 'Heavy Multirole Air Superiority Fighter',
      crew: '1 (Pilot)',
      maxSpeed: 'Mach 2.25 (2,400 km/h) at altitude',
      range: '3,600 km (internal fuel) / 4,500 km (with external drop tanks)',
      serviceCeiling: '18,000 m',
      powerplant: '2 × Saturn AL-41F1S afterburning turbofans with 3D thrust vectoring nozzles',
      radar: 'Irbis-E PESA radar (detects 3 m² target at up to 400 km)',
      hardpoints: '12 external pylons carrying up to 8,000 kg ordnance',
    },
    translations: {
      uz: {
        name: 'Su-35S og\'ir qiruvchi samolyoti',
        description: 'Su-35S — «4++» avlodiga mansub chuqur modernizatsiya qilingan, o\'ta yuqori manyovrchan va kuchli qurollanishga ega ko\'p maqsadli og\'ir qiruvchi samolyot.',
        history: 'Mashhur Su-27 platformasining eng cho\'qqi evolyutsiyasi sifatida ishlab chiqilgan. 2008-yilda ilk parvozini qilgan va 2014-yilda Rossiya qurolli kuchlariga topshirilgan.',
        technicalOverview: 'AL-41F1S barcha o\'qlarda buriluvchi dvigatellari samolyotga havoda har qanday burchakda boshqarilish (supermanyovrchanlik) imkonini beradi. Kuchli «Irbis-E» radari bir vaqtning o\'zida 30 tagacha nishonni kuzatadi.'
      },
      en: {
        name: 'Sukhoi Su-35S Flanker-E Fighter',
        description: 'The Su-35S is a heavily upgraded Generation 4++ super-maneuverable air superiority fighter derived from the legendary Su-27 Flanker airframe.',
        history: 'Designed to bridge the capability gap until 5th-generation platforms matured. First flown in February 2008 and operational with the Russian Aerospace Forces since 2014.',
        technicalOverview: 'Powered by twin AL-41F1S turbofans with omnidirectional thrust-vectoring nozzles. Equipped with the Irbis-E passive electronically scanned array (PESA) radar with up to 400 km detection capability and OLS-35 optical locating station.'
      },
      ru: {
        name: 'Сверхманёвренный истребитель Су-35С',
        description: 'Су-35С — российский многоцелевой сверхманёвренный истребитель поколения 4++, предназначенный для завоевания господства в воздухе и ударов по наземным объектам.',
        history: 'Является глубокой модернизацией платформы Т-10С (Су-27). Серийные поставки в строевые полки ВКС России начались в 2014 году.',
        technicalOverview: 'Двигатели АЛ-41Ф1С с управляемым в любой плоскости вектором тяги, БРЛС с пассивной ФАР «Ирбис-Э», оптико-локационная станция ОЛС-35 и комплекс РЭБ «Хибины-М».'
      }
    }
  }
];
