import { Equipment } from '@/types';

export const firearmsData: Equipment[] = [
  {
    id: 'ak-74m',
    slug: 'ak-74m',
    category: 'firearms',
    subcategory: 'assault_rifle',
    officialName: 'AK-74M (Avtomat Kalashnikova modernizirovannyy)',
    manufacturer: 'Kalashnikov Concern (formerly Izhmash)',
    countryCode: 'RU',
    yearIntroduced: 1991,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'AK-74',
    galleryImages: [],
    has3DModel: true,
    model3DId: 'ak74m',
    specifications: {
      caliber: '5.45×39mm',
      action: 'Gas-operated, rotating bolt',
      rateOfFire: '650 rounds/min',
      muzzleVelocity: '900 m/s',
      effectiveRange: '500 m',
      maximumRange: '3150 m',
      feedSystem: '30-round detachable box magazine',
      emptyWeight: '3.4 kg',
      barrelLength: '415 mm',
      overallLength: '943 mm (stock extended) / 705 mm (stock folded)',
    },
    translations: {
      uz: {
        name: 'AK-74M shturm avtomati',
        description: 'AK-74M — Kalashnikov avtomatining 5.45 mm kalibrli takomillashtirilgan va yig\'iluvchi polimer qo\'ndoqli asosiy umumqo\'shin modifikatsiyasi.',
        history: 'AK-74M 1990-yillarning boshlarida Izhmash zavodida ishlab chiqilgan bo\'lib, 1991-yilda qurollanishga qabul qilingan. U o\'zidan oldingi AK-74, AKS-74 va AK-74N modellarini yagona universal konstruksiyaga birlashtirdi.',
        technicalOverview: 'Avtomat gaz quvuri va aylanuvchi zatvor mexanizmiga ega. Chap tomonga yig\'iluvchi qora shishaplastik polimer qo\'ndoq, stvol qutisida optik va tungi nishonga olish moslamalari uchun universal planka (lastochkin quyrug\'i) mavjud.'
      },
      en: {
        name: 'AK-74M Assault Rifle',
        description: 'The AK-74M is a modernized 5.45×39mm general-issue service rifle featuring a side-folding polymer buttstock and standard optic side-rail.',
        history: 'Developed in the early 1990s by the Izhevsk Machine-Building Plant (Izhmash), the AK-74M entered production in 1991 to replace multiple previous variants (AK-74, AKS-74, AK-74N) into a standardized universal military arm.',
        technicalOverview: 'Operates via long-stroke gas piston with a dual-lug rotating bolt. Furnished with durable glass-filled polyamide furniture, left-folding solid stock, and an integral dovetail side rail for mounting daylight optical or night vision scopes.'
      },
      ru: {
        name: 'Автомат Калашникова АК-74М',
        description: 'АК-74М — модернизированный автомат калибра 5,45×39 мм, являющийся основным индивидуальным стрелковым оружием мотострелковых подразделений.',
        history: 'Разработан в начале 1990-х годов на Ижевском машиностроительном заводе и принят на вооружение в 1991 году, объединив в себе свойства автоматов АК-74, АКС-74 и АК-74Н.',
        technicalOverview: 'Автоматика основана на отводе пороховых газов с длинным ходом поршня и запиранием поворотом затвора. Снабжен складывающимся на левую сторону полиамидным прикладом и планкой «ласточкин хвост» для оптических и ночных прицелов.'
      }
    },
    components: [
      {
        id: 'barrel',
        name: { uz: 'Stvol va stvol tormozi', en: 'Barrel & Muzzle Brake-Compensator', ru: 'Ствол и дульный тормоз-компенсатор' },
        description: { uz: 'O\'qning aylanishi va chiqish tezligini ta\'minlaydi, sakrashni kamaytiradi.', en: 'Stabilizes bullet spin and reduces felt recoil and muzzle rise.', ru: 'Обеспечивает разгон и стабилизацию пули, снижает подброс и отдачу.' }
      },
      {
        id: 'receiver',
        name: { uz: 'Stvol qutisi (Resiver)', en: 'Stamped Steel Receiver', ru: 'Ствольная коробка' },
        description: { uz: 'Zatvor va uruvchi-tepki mexanizmini o\'z ichiga oladi.', en: 'Houses the bolt group and fire-control assembly.', ru: 'Объединяет все узлы и механизмы оружия в единое целое.' }
      },
      {
        id: 'bolt_carrier',
        name: { uz: 'Zatvor ramasi va porshen', en: 'Bolt Carrier with Gas Piston', ru: 'Затворная рама с газовым поршнем' },
        description: { uz: 'Gaz kamerasidagi gaz bosimi hisobiga harakatlanadi.', en: 'Driven rearward by expanding propellant combustion gases.', ru: 'Приводит в действие затвор при отводе пороховых газов.' }
      },
      {
        id: 'magazine',
        name: { uz: '30 talik o\'qdon', en: '30-Round Polymer Magazine', ru: 'Магазин на 30 патронов' },
        description: { uz: 'Patronlarni uzatish uchun mo\'ljallangan yengil polimer o\'qdon.', en: 'Feeds 5.45x39mm cartridges reliably via spring-driven follower.', ru: 'Обеспечивает подачу патронов 5,45×39 мм пружинным подавателем.' }
      }
    ]
  },
  {
    id: 'm4a1-carbine',
    slug: 'm4a1-carbine',
    category: 'firearms',
    subcategory: 'assault_rifle',
    officialName: 'M4A1 Carbine (5.56mm)',
    manufacturer: 'Colt Defense / FN America',
    countryCode: 'US',
    yearIntroduced: 1994,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'M4 carbine',
    galleryImages: [],
    has3DModel: true,
    model3DId: 'm4a1',
    specifications: {
      caliber: '5.56×45mm NATO',
      action: 'Direct impingement gas-operated, rotating bolt',
      rateOfFire: '700–950 rounds/min',
      muzzleVelocity: '884 m/s',
      effectiveRange: '500 m (point target) / 600 m (area target)',
      feedSystem: '30-round STANAG magazine',
      emptyWeight: '2.88 kg',
      barrelLength: '368 mm (14.5 in)',
      overallLength: '838 mm (extended) / 756 mm (collapsed)',
    },
    translations: {
      uz: {
        name: 'M4A1 Karabin',
        description: 'M4A1 — AQSh va NATO qurolli kuchlarining 5.56 mm kalibrli asosiy yengil va ixcham avtomat karabini.',
        history: 'M16A2 avtomatining qisqartirilgan varianti sifatida 1990-yillarda yaratilgan. M4A1 modeli to\'liq avtomatik otish rejimiga ega bo\'lib, AQSh maxsus kuchlari va piyodalari uchun standart qurolga aylandi.',
        technicalOverview: 'To\'g\'ridan-to\'g\'ri gaz chiqarish (Direct Impingement) tizimi, ko\'p tishli aylanuvchi zatvor, teleskopik ko\'p pog\'onali qo\'ndoq hamda pikatini plankalari (MIL-STD-1913) orqali taktik optika, fonar va lazerni o\'rnatish imkoniyatiga ega.'
      },
      en: {
        name: 'M4A1 Carbine',
        description: 'The M4A1 is a lightweight, gas-operated 5.56×45mm NATO selective-fire carbine widely deployed across US armed forces and allied nations.',
        history: 'Engineered by Colt as a compact evolution of the M16 platform with a 14.5-inch barrel. The A1 variant provides full-automatic fire capability along with heavier barrel contour under handguards for continuous firing rates.',
        technicalOverview: 'Features direct gas impingement operating system with multi-lug rotary bolt, flat-top receiver with Picatinny rail interface, collapsible multi-position stock, and compatibility with standard STANAG/PMAG magazines.'
      },
      ru: {
        name: 'Автоматический карабин M4A1',
        description: 'M4A1 — компактный американский автоматический карабин калибра 5,56×45 мм НАТО с режимом полностью автоматического огня.',
        history: 'Создан на базе штурмовой винтовки М16А2 в 1994 году. Принят на вооружение Корпуса морской пехоты, Армии США и сил специальных операций US SOCOM.',
        technicalOverview: 'Прямой газоотвод (Direct Impingement), поворотный затвор с семью боевыми упорами, алюминиевая ствольная коробка, планки Пикатинни для монтажа коллиматорных прицелов (ACOG, EOTech) и телескопический регулируемый приклад.'
      }
    }
  },
  {
    id: 'svd-dragunov',
    slug: 'svd-dragunov',
    category: 'firearms',
    subcategory: 'sniper_rifle',
    officialName: 'SVD (Snayperskaya Vintovka Dragunova)',
    manufacturer: 'Kalashnikov Concern (Izhmash)',
    countryCode: 'RU',
    yearIntroduced: 1963,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'Dragunov sniper rifle',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      caliber: '7.62×54mmR',
      action: 'Gas-operated, short-stroke piston, rotating bolt',
      rateOfFire: '30 rounds/min (practical)',
      muzzleVelocity: '830 m/s',
      effectiveRange: '800 m (with PSO-1) / 1200 m (max sighted)',
      feedSystem: '10-round detachable steel box magazine',
      emptyWeight: '4.3 kg (with PSO-1 and empty magazine)',
      barrelLength: '620 mm',
      overallLength: '1225 mm',
    },
    translations: {
      uz: {
        name: 'SVD Dragunov merganlik miltig\'i',
        description: 'SVD — 7.62×54mmR kalibrli yarim avtomatik merganlik miltig\'i bo\'lib, motoo\'qchi bo\'linmalarini masofadan aniq otish bilan qo\'llab-quvvatlash uchun xizmat qiladi.',
        history: 'Yevgeniy Dragunov boshchiligidagi konstruktorlar guruhi tomonidan 1958-1963 yillarda yaratilgan va 1963-yilda Sovet armiyasi qurollanishiga qabul qilingan. Dunyodagi eng ommabop va ishonchli merganlik qurollaridan biri.',
        technicalOverview: 'Qisqa porshen yurishiga ega gaz chiqarish tizimi, 3 ta jangovar tirgakka ega aylanuvchi zatvor, 4 karrali PSO-1 optik nishongohi va tunda otish uchun yoritiluvchi nishonga olish setkasi bilan ta\'minlangan.'
      },
      en: {
        name: 'SVD Dragunov Sniper Rifle',
        description: 'The SVD is a semi-automatic designated marksman rifle chambered in 7.62×54mmR designed for squad-level rapid-response precision fire.',
        history: 'Designed by Evgeny Dragunov between 1958 and 1963, winning the design contest for a new precision rifle for the Soviet military. Adopted in 1963 and deployed globally in dozens of conflicts.',
        technicalOverview: 'Short-stroke gas piston system decoupling bolt carrier weight for enhanced accuracy. Standard-issue with the PSO-1 4×24 telescopic sight featuring an illuminated rangefinding reticle and passive infrared detection screen.'
      },
      ru: {
        name: 'Снайперская винтовка Драгунова (СВД)',
        description: 'СВД — самозарядная снайперская винтовка калибра 7,62×54 мм R, предназначенная для поражения живой силы и небронированных целей на дистанциях до 800-1000 м.',
        history: 'Разработана коллективом конструкторов под руководством Е. Ф. Драгунова в 1958–1963 годах и принята на вооружение Советской Армии в 1963 году.',
        technicalOverview: 'Газоотводная автоматика с коротким ходом поршня, запирание ствола поворотом затвора на три боевых упора. Комплектуется оптическим прицелом ПСО-1 с 4-кратным увеличением и дальномерной сеткой.'
      }
    }
  },
  {
    id: 'barrett-m82a1',
    slug: 'barrett-m82a1',
    category: 'firearms',
    subcategory: 'sniper_rifle',
    officialName: 'Barrett M82A1 / M107 (.50 BMG)',
    manufacturer: 'Barrett Firearms Manufacturing',
    countryCode: 'US',
    yearIntroduced: 1989,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'Barrett M82',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      caliber: '12.7×99mm NATO (.50 BMG)',
      action: 'Short-recoil, rotating bolt',
      muzzleVelocity: '853 m/s',
      effectiveRange: '1800 m',
      maximumRange: '4000 m',
      feedSystem: '10-round detachable box magazine',
      emptyWeight: '14.0 kg',
      barrelLength: '737 mm (29 in)',
      overallLength: '1448 mm',
    },
    translations: {
      uz: {
        name: 'Barrett M82A1 yirik kalibrli miltiq',
        description: 'Barrett M82A1 — 12.7 mm kalibrli antimaterial merganlik miltig\'i bo\'lib, dushmanning yengil zirhli texnikasi, radiolokatorlari va uzoq masofadagi nishonlarini yo\'q qilishga mo\'ljallangan.',
        history: 'Ronnie Barrett tomonidan 1982-yilda yaratilgan va 1989-yilda Shvetsiya armiyasi hamda AQSh qurolli kuchlari safiga qabul qilingan.',
        technicalOverview: 'Qisqa stvol orqaga tepishi (short recoil) prinsipi asosida ishlaydi. Ikki kamerali yirik stvol tormozi otish paytidagi kuchli zarbani 70% gacha so\'ndiradi.'
      },
      en: {
        name: 'Barrett M82A1 Anti-Materiel Rifle',
        description: 'The Barrett M82A1 is a recoil-operated, semi-automatic anti-materiel sniper rifle chambered in .50 BMG (12.7×99mm NATO).',
        history: 'Designed by Ronnie Barrett in 1982, it pioneered the modern anti-materiel rifle doctrine, enabling engagement of hard-point targets, unexploded ordnance, radar cabins, and light armor.',
        technicalOverview: 'Utilizes short-recoil operation where the barrel recoils back a short distance, driving a rotating bolt. Equipped with an arrow-head high-efficiency muzzle brake absorbing up to 70% of recoil energy.'
      },
      ru: {
        name: 'Крупнокалиберная винтовка Barrett M82A1',
        description: 'Barrett M82A1 — самозарядная крупнокалиберная антиматериальная винтовка калибра 12,7×99 мм НАТО (.50 BMG).',
        history: 'Сконструирована Ронни Барреттом в 1982 году. Широко применялась в ходе операции «Буря в пустыне» и стоит на вооружении более чем 60 государств мира.',
        technicalOverview: 'Автоматика с коротким ходом ствола, двухкамерный дульный тормоз активного типа, снижающий отдачу на 70%, планка Пикатинни для установки оптических систем Leupold и тепловизионных насадок.'
      }
    }
  },
  {
    id: 'glock-17',
    slug: 'glock-17',
    category: 'firearms',
    subcategory: 'pistol',
    officialName: 'Glock 17 (9×19mm Parabellum)',
    manufacturer: 'Glock Ges.m.b.H.',
    countryCode: 'AT',
    yearIntroduced: 1982,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'Glock 17',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      caliber: '9×19mm Parabellum',
      action: 'Short recoil, locked breech (Browning-Petter-SIG system)',
      muzzleVelocity: '375 m/s',
      effectiveRange: '50 m',
      feedSystem: '17-round standard magazine (optional 19, 24, 31, 33 rounds)',
      emptyWeight: '625 g (empty) / 915 g (loaded)',
      barrelLength: '114 mm',
      overallLength: '204 mm',
    },
    translations: {
      uz: {
        name: 'Glock 17 to\'pponchasi',
        description: 'Glock 17 — yuqori mustahkamlikka ega polimer korpusli, 17 patron sig\'imli zamonaviy xizmat to\'pponchasi.',
        history: 'Avstriyalik muhandis Gaston Glock tomonidan 1980-yillarning boshlarida yaratilgan bo\'lib, 1982-yilda Avstriya armiyasi qurollanishiga qabul qilingan va dunyo to\'pponcha bozorida inqilob yasagan.',
        technicalOverview: 'Polimer ramka, Safe Action tizimi (uch bosqichli avtomatik xavfsizlik saqlagichlari), tashqi qo\'l saqlagichining yo\'qligi va favqulodda yuqori ishonchlilik bilan ajralib turadi.'
      },
      en: {
        name: 'Glock 17 Service Pistol',
        description: 'The Glock 17 is a polymer-framed, short recoil-operated, striker-fired semi-automatic pistol chambered in 9×19mm Parabellum.',
        history: 'Engineered by Gaston Glock in 1980 for the Austrian Armed Forces pistol trials, officially entering service in 1982. It became the global benchmark for military and law enforcement sidearms.',
        technicalOverview: 'Pioneered durable polymer receiver construction, striker-firing mechanism, and the proprietary Safe Action system incorporating three independent automatic mechanical safeties (trigger, firing pin, drop safety).'
      },
      ru: {
        name: 'Пистолет Glock 17',
        description: 'Glock 17 — австрийский самозарядный пистолет с полимерной рамкой калибра 9×19 мм Парабеллум на 17 патронов.',
        history: 'Разработан Гастоном Глоком и принят на вооружение ВС Австрии в 1982 году (под обозначением P80). Один из самых массовых армейских пистолетов в мире.',
        technicalOverview: 'Ударниковый УСМ одинарного действия, система предохранения Safe Action (три автоматических предохранителя), ствол с гексагональной нарезкой и антикоррозийное покрытие Tenifer/nDLC.'
      }
    }
  },
  {
    id: 'pkm-machine-gun',
    slug: 'pkm-machine-gun',
    category: 'firearms',
    subcategory: 'machine_gun',
    officialName: 'PKM (Pulemyot Kalashnikova Modernizirovannyy)',
    manufacturer: 'V.A. Degtyarev Plant / Kalashnikov Concern',
    countryCode: 'RU',
    yearIntroduced: 1969,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'PK machine gun',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      caliber: '7.62×54mmR',
      action: 'Gas-operated, open bolt, rotating bolt',
      rateOfFire: '650–750 rounds/min',
      muzzleVelocity: '825 m/s',
      effectiveRange: '1000 m (bipod) / 1500 m (tripod mount)',
      feedSystem: 'Belt-fed (100, 200, or 250-round non-disintegrating metallic belt)',
      emptyWeight: '7.5 kg (gun only) + 4.5 kg (tripod mount Stepanov)',
      barrelLength: '645 mm',
      overallLength: '1192 mm',
    },
    translations: {
      uz: {
        name: 'PKM umumqo\'shin pulemyoti',
        description: 'PKM — 7.62 mm kalibrli yengillashtirilgan va modernizatsiya qilingan pulemyot bo\'lib, piyodalar bo\'linmalarining asosiy avtomatik o\'t ochish qurolidir.',
        history: 'M. T. Kalashnikov tomonidan 1969-yilda takomillashtirilgan. PK pulemyotining massasi 1.5 kg ga yengillashtirilib, jahondagi eng yengil va ishonchli yagona pulemyotlardan biri bo\'lib qolmoqda.',
        technicalOverview: 'Stvol ostidagi gaz kamerasi, metall lenta orqali patron uzatish, tez almashtiriladigan qovurg\'asiz stvol va yig\'iluvchi ikki oyoqli tirgak (soshka) bilan jihozlangan.'
      },
      en: {
        name: 'PKM General-Purpose Machine Gun',
        description: 'The PKM is a gas-operated, belt-fed general-purpose machine gun chambered in 7.62×54mmR known for exceptional combat reliability and light weight.',
        history: 'Introduced in 1969 as an upgraded derivative of Mikhail Kalashnikov’s original 1961 PK design, trimming weight by 1.5 kg while enhancing barrel longevity and receiver manufacture.',
        technicalOverview: 'Features an open bolt gas system, rotating bolt locking mechanism, quick-detachable fluted barrel, and non-disintegrating metallic link belts fed from 100/200/250 round boxes.'
      },
      ru: {
        name: 'Единый пулемет Калашникова модернизированный (ПКМ)',
        description: 'ПКМ — советский и российский единый пулемёт калибра 7,62×54 мм R, признанный одним из лучших образцов пехотного автоматического оружия в мировой истории.',
        history: 'Модернизирован М. Т. Калашниковым в 1969 году. Масса тела пулемета снизилась с 9 до 7,5 кг при сохранении высокой огневой мощи и живучести ствола.',
        technicalOverview: 'Автоматика с отводом пороховых газов, стрельба с открытого затвора, быстросменный гладкий ствол без продольного оребрения, ленточное питание из коробок на 100, 200 и 250 патронов.'
      }
    }
  }
];
