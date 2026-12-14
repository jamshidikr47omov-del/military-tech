import { Equipment } from '@/types';

export const tanksData: Equipment[] = [
  {
    id: 't-90m-proryv',
    slug: 't-90m-proryv',
    category: 'tanks',
    subcategory: 'mbt',
    officialName: 'T-90M "Proryv-3" Main Battle Tank',
    manufacturer: 'Uralvagonzavod',
    countryCode: 'RU',
    yearIntroduced: 2020,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'T-90',
    galleryImages: [],
    has3DModel: true,
    model3DId: 't90m',
    specifications: {
      crew: '3 (Commander, Gunner, Driver)',
      combatWeight: '48 tonnes',
      mainArmament: '125mm 2A46M-5 smoothbore gun (capable of firing 9M119M Refleks ATGMs)',
      secondaryArmament: '7.62mm PKTM machine gun, 12.7mm Kord in remote weapon station (UDP T05BV-1)',
      armor: 'Composite multi-layered armor + "Relikt" explosive reactive armor (ERA) + slat cage',
      engine: 'V-92S2F V12 multi-fuel diesel (1,130 hp)',
      maxRoadSpeed: '60 km/h (forward) / 15 km/h (reverse)',
      operationalRange: '550 km',
      fireControl: 'Kalina automated fire control system with Sosna-U and Hawkeye panoramic sight',
    },
    translations: {
      uz: {
        name: 'T-90M «Proriv» asosiy jangovar tanki',
        description: 'T-90M — T-90 oilasining eng chuqur modernizatsiya qilingan varianti bo\'lib, yangi payvandlangan minora, kuchaytirilgan reaktiv zirh va avtomatlashtirilgan o\'t ochishni boshqarish tizimiga ega.',
        history: 'Uralvagonzavod tomonidan «Proriv-3» loyihasi doirasida yaratilgan. Davlat sinovlaridan so\'ng 2020-yilda Rossiya armiyasining 1-gvardiya tank armiyasiga topshirila boshlangan.',
        technicalOverview: 'T-90M tanki yangi payvandlangan minoraga ega. Jangovar zaxiraning bir qismi minora orqasidagi izolyatsiyalangan bo\'lmaga (vipanch paneliga) chiqarilgan. «Kalina» o\'t ochish tizimi va «Relikt» dinamik himoyasi bilan jihozlangan.'
      },
      en: {
        name: 'T-90M Proryv Main Battle Tank',
        description: 'The T-90M "Proryv-3" is the most advanced production modification of the T-90 main battle tank, featuring an all-new welded turret and upgraded armor protection.',
        history: 'Developed by the Ural Design Bureau of Transport Machine-Building (UKBTM) under the Proryv-3 program. First delivered to frontline combat units in spring 2020.',
        technicalOverview: 'Integrates the Kalina digital fire control system with multichannel commander/gunner thermal optics, Relikt explosive reactive armor (ERA), and isolated turret bustle ammunition storage with blowout panels.'
      },
      ru: {
        name: 'Основной боевой танк Т-90М «Прорыв»',
        description: 'Т-90М — глубокая модернизация основного боевого танка Т-90А с новой сварной башней, пушкой 2А46М-5 и цифровой СУО «Калина».',
        history: 'Создан в рамках ОКР «Прорыв-3» на Уралвагонзаводе. Серийно поставляется в танковые подразделения ВС РФ с апреля 2020 года.',
        technicalOverview: 'Новая башня с кормовой нишей для боекомплекта, модульный комплекс динамической защиты «Реликт», круглосуточная СУО «Калина» с панорамным прицелом командира и дистанционно управляемый пулемет «Корд».'
      }
    },
    components: [
      {
        id: 'turret',
        name: { uz: 'Payvandlangan yangi minora', en: 'Welded Turret Assembly', ru: 'Сварная башня с нишей БК' },
        description: { uz: 'Yangi ko\'p qatlamli kompozit zirh va izolyatsiyalangan orqa o\'q-dori bo\'linmasi.', en: 'Optimized ballistic profile with rear bustle ammunition compartment and blowout panels.', ru: 'Оптимизированная геометрия с изолированным отсеком боеукладки.' }
      },
      {
        id: 'gun',
        name: { uz: '125 mm 2A46M-5 silliq stvolli to\'p', en: '125mm 2A46M-5 Smoothbore Cannon', ru: '125-мм гладкоствольная пушка 2А46М-5' },
        description: { uz: 'BOSQICH o\'qlar va stvol orqali uchiriluvchi 9M119M boshqariluvchi raketalarini otadi.', en: 'High-pressure gun launching APFSDS darts, HE-Frag shells, and 9M119M Refleks guided missiles.', ru: 'Повышенная точность стрельбы, совместимость с БОПС «Свинец» и ТУР «Рефлекс-М».' }
      },
      {
        id: 'relikt_era',
        name: { uz: '«Relikt» dinamik himoyasi', en: 'Relikt Explosive Reactive Armor (ERA)', ru: 'Комплекс динамической защиты «Реликт»' },
        description: { uz: 'Kumulyativ snaryadlar va tandem kallaklarga qarshi ikki tomonlama portlovchi plitalar.', en: 'Advanced ERA offering superior protection against tandem shaped charges and modern APFSDS.', ru: 'Модули ДЗ 3-го поколения, нейтрализующие тандемные кумулятивные струи и ОБПС.' }
      }
    ]
  },
  {
    id: 'm1a2-sepv3-abrams',
    slug: 'm1a2-sepv3-abrams',
    category: 'tanks',
    subcategory: 'mbt',
    officialName: 'M1A2 SEPv3 (System Enhancement Package v3) Abrams',
    manufacturer: 'General Dynamics Land Systems (GDLS)',
    countryCode: 'US',
    yearIntroduced: 2020,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'M1 Abrams',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      crew: '4 (Commander, Gunner, Loader, Driver)',
      combatWeight: '66.8 tonnes (73.6 short tons)',
      mainArmament: '120mm M256 smoothbore cannon (L/44)',
      secondaryArmament: '1 × .50 cal (12.7mm) M2HB heavy machine gun (CROWS-LP), 2 × 7.62mm M240 machine guns',
      armor: 'Chobham composite armor matrix with Depleted Uranium (DU) mesh insert + Trophy APS ready',
      engine: 'Honeywell AGT1500 multi-fuel gas turbine engine (1,500 hp)',
      maxRoadSpeed: '67 km/h',
      operationalRange: '426 km',
      fireControl: 'Integrated FLIR (3rd-gen thermal), ammunition data link (ADL) for programmable rounds (AMP)',
    },
    translations: {
      uz: {
        name: 'M1A2 SEPv3 Abrams asosiy tanki',
        description: 'M1A2 SEPv3 — AQSh quruqlikdagi qo\'shinlarining eng zamonaviy og\'ir asosiy jangovar tanki bo\'lib, 3-avlod issiqlik ko\'rish tizimi va Trophy faol himoya tizimiga ega.',
        history: 'M1A2 Abrams oilasining uchinchi tizimli takomillashtirish dasturi (SEPv3). AQSh armiyasi bo\'linmalariga 2020-yildan seriyali ravishda yetkazib berilmoqda.',
        technicalOverview: 'Gaz turbinali Honeywell dvigateli, tugagan uran (DU) qatlamli Chobham kompozit zirhi, dasturlashtiriluvchi XM1147 snaryadlari uchun ma\'lumotlar uzatish liniyasi (ADL) va masofadan boshqariluvchi CROWS-LP pulemyot minorasi bilan ta\'minlangan.'
      },
      en: {
        name: 'M1A2 SEPv3 Abrams Main Battle Tank',
        description: 'The M1A2 SEPv3 is the premier US Army main battle tank featuring upgraded network architecture, 3rd-Gen FLIR optics, and depleted-uranium enhanced armor.',
        history: 'Engineered by General Dynamics to modernize the Abrams fleet for multi-domain high-intensity conflict. Officially accepted into service in 2020.',
        technicalOverview: 'Equipped with an AGT1500 gas turbine, Ammunition Data Link (ADL) for firing programmable Advanced Multi-Purpose (AMP) munitions, auxiliary power unit (APU) inside the hull, and Trophy active protection system (APS) integration.'
      },
      ru: {
        name: 'Основной боевой танк M1A2 SEPv3 Abrams',
        description: 'M1A2 SEPv3 — новейшая модификация американского ОБТ «Абрамс» с модернизированной силовой электроникой, броней из обедненного урана и 3-м поколением тепловизоров FLIR.',
        history: 'Поступил на вооружение бронетанковых бригадных боевых групп (ABCT) Армии США в 2020 году.',
        technicalOverview: 'Газотурбинный двигатель AGT1500 мощностью 1500 л.с., многослойная композитная броня с урановыми элементами, линия передачи данных ADL для программируемых снарядов М1147 и КАЗ Trophy.'
      }
    }
  },
  {
    id: 'leopard-2a7-plus',
    slug: 'leopard-2a7-plus',
    category: 'tanks',
    subcategory: 'mbt',
    officialName: 'Krauss-Maffei Wegmann Leopard 2A7+ / 2A7V',
    manufacturer: 'KNDS (Krauss-Maffei Wegmann)',
    countryCode: 'DE',
    yearIntroduced: 2014,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'Leopard 2',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      crew: '4 (Commander, Gunner, Loader, Driver)',
      combatWeight: '66.5 tonnes',
      mainArmament: '120mm Rheinmetall Rh-120 L/55A1 smoothbore gun',
      secondaryArmament: '1 × 7.62mm MG3A1 machine gun, FLW 200 remote weapon station',
      armor: '3rd-generation modular composite armor with full 360° protection kit',
      engine: 'MTU MB 873 Ka-501 twin-turbo diesel V12 (1,500 hp)',
      maxRoadSpeed: '70 km/h',
      operationalRange: '450 km',
      fireControl: 'PERI R17A3 panoramic commander sight with 3rd-gen Attica thermal imager',
    },
    translations: {
      uz: {
        name: 'Leopard 2A7+ jangovar tanki',
        description: 'Leopard 2A7+ — Germaniya tomonidan ishlab chiqarilgan, shahar janglari va umumqo\'shin to\'qnashuvlariga to\'liq moslashtirilgan dunyodagi eng ilg\'or tanklardan biri.',
        history: 'KMW tomonidan yaratilgan bo\'lib, 2014-yildan Germaniya Bundesveri va xalqaro ittifoqchilar (Daniya, Vengriya) safiga qabul qilingan.',
        technicalOverview: 'Uzun stvolli Rheinmetall L/55A1 to\'pi (snaryad tezligi 1,750 m/s), 360 darajali dumaloq himoya paketi, mina va IEDlarga qarshi mustahkamlangan taglik va FLW 200 masofaviy moduli bilan jihozlangan.'
      },
      en: {
        name: 'Leopard 2A7+ Main Battle Tank',
        description: 'The Leopard 2A7+ is a next-generation main battle tank developed by Krauss-Maffei Wegmann optimized for both symmetric conventional warfare and urban operations.',
        history: 'Unveiled by KMW in 2010 and entered German Army service in 2014, serving as the benchmark for NATO armored divisions.',
        technicalOverview: 'Armed with the Rheinmetall 120mm L/55A1 high-pressure smoothbore gun, third-generation composite armor modules, Steyr auxiliary power unit, and PERI R17 A3 commander panoramic sight.'
      },
      ru: {
        name: 'Основной боевой танк Leopard 2A7+',
        description: 'Leopard 2A7+ — современная модификация немецкого танка «Леопард-2», адаптированная для общевойскового боя высокой интенсивности и городских операций.',
        history: 'Разработан компанией Krauss-Maffei Wegmann. Первые образцы переданы Бундесверу в декабре 2014 года.',
        technicalOverview: 'Длинноствольная пушка Rheinmetall L/55A1 калибра 120 мм, модульное круговое бронирование, усиленное противоминное днище, дизель MTU мощностью 1500 л.с. и панорамный прицел PERI R17A3.'
      }
    }
  },
  {
    id: 'bmp-3m',
    slug: 'bmp-3m',
    category: 'tanks',
    subcategory: 'ifv',
    officialName: 'BMP-3 (Boyevaya Mashina Pekhoty-3)',
    manufacturer: 'Kurganmashzavod',
    countryCode: 'RU',
    yearIntroduced: 1987,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'BMP-3',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      crew: '3 (Commander, Gunner, Driver) + 7 Dismounts',
      combatWeight: '18.7 tonnes',
      mainArmament: '100mm 2A70 rifled gun/missile launcher + coaxial 30mm 2A72 autocannon',
      secondaryArmament: '3 × 7.62mm PKTM machine guns (one coaxial, two bow hull-mounted)',
      armor: 'Aluminum alloy hull with high-hardness steel spaced armor inserts',
      engine: 'UTD-29M 4-stroke liquid-cooled diesel (500 hp)',
      maxRoadSpeed: '70 km/h (road) / 10 km/h (amphibious in water)',
      operationalRange: '600 km',
    },
    translations: {
      uz: {
        name: 'BMP-3 piyodalar jangovar mashinasi',
        description: 'BMP-3 — mislsiz o\'t ochish quvvatiga ega bo\'lgan suzuvchi zanjirli piyodalar jangovar mashinasi.',
        history: 'Kurganmashzavod tomonidan ishlab chiqilgan va 1987-yilda qabul qilingan. Dunyoda tengi yo\'q 100 mm to\'p va 30 mm avtomatik to\'p juftligiga ega.',
        technicalOverview: '100 mm 2A70 to\'p-raketa otish moslamasi (9M117 Bastion raketalari bilan), 30 mm 2A72 to\'pi va suv to\'siqlaridan suv oqimi generatorlari (vodomyotlar) yordamida suzib o\'tish qobiliyatiga ega.'
      },
      en: {
        name: 'BMP-3 Infantry Fighting Vehicle',
        description: 'The BMP-3 is an amphibious tracked infantry fighting vehicle renowned for carrying the heaviest direct armament of any production IFV.',
        history: 'Designed by the Kurgan Machine-Building Plant in the late Soviet period and continuously upgraded with modern thermal fire control systems (Sodema).',
        technicalOverview: 'Unique unified weapon mount combining the 100mm 2A70 low-pressure rifled gun (firing 9M117M guided missiles) and the 30mm 2A72 coaxial autocannon, plus amphibious waterjets.'
      },
      ru: {
        name: 'Боевая машина пехоты БМП-3',
        description: 'БМП-3 — советская и российская боевая машина пехоты, обладающая рекордной огневой мощью в своем классе.',
        history: 'Принята на вооружение в 1987 году. Модернизированная версия оснащается прицельным комплексом «Содема» с тепловизором и дополнительными бронеэкранами.',
        technicalOverview: 'Единый боевой блок: 100-мм орудие 2А70 с возможностью пуска ПТУР «Бастион», спаренная 30-мм автоматическая пушка 2А72 и пулемет ПКТМ, алюминиевая броня и амфибийные водометы.'
      }
    }
  }
];
