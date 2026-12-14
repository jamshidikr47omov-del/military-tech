export interface UzbekistanBranch {
  id: string;
  name: { uz: string; en: string; ru: string };
  description: { uz: string; en: string; ru: string };
  icon: string;
  role: { uz: string; en: string; ru: string };
}

export interface UzbekistanInstitution {
  id: string;
  name: { uz: string; en: string; ru: string };
  city: { uz: string; en: string; ru: string };
  established: number;
  description: { uz: string; en: string; ru: string };
  faculties: { uz: string[]; en: string[]; ru: string[] };
}

export interface NationalDefenseTech {
  id: string;
  name: string;
  type: { uz: string; en: string; ru: string };
  manufacturer: string;
  description: { uz: string; en: string; ru: string };
  specifications: Record<string, string>;
  imageUrl: string;
}

export const uzbekistanBranches: UzbekistanBranch[] = [
  {
    id: 'land_forces',
    name: {
      uz: 'Quruqlikdagi qo\'shinlar',
      en: 'Land Forces of Uzbekistan',
      ru: 'Сухопутные войска Узбекистана'
    },
    description: {
      uz: 'Qurolli Kuchlarning eng asosiy va ko\'p sonli qismi bo\'lib, mamlakat suvereniteti va quruqlikdagi sarhadlarini himoya qilish vazifasini bajaradi.',
      en: 'The core and most numerous component of the Armed Forces, tasked with defending the sovereignty and territorial integrity of the nation across all military districts.',
      ru: 'Основной и наиболее многочисленный вид Вооруженных Сил, предназначенный для отражения агрессии и защиты сухопутных рубежей государства.'
    },
    icon: 'Shield',
    role: {
      uz: 'Motoo\'qchi, tank, artilleriya, muhandislik va havo-desant bo\'linmalari',
      en: 'Motorized rifle, tank, missile-artillery, airborne, and engineering brigades',
      ru: 'Мотострелковые, танковые, ракетно-артиллерийские и десантно-штурмовые бригады'
    }
  },
  {
    id: 'air_force_air_defense',
    name: {
      uz: 'Harbiy havo kuchlari va HHM qo\'shinlari',
      en: 'Air Force and Air Defense Forces',
      ru: 'Войска ПВО и ВВС'
    },
    description: {
      uz: 'O\'zbekiston osmonini dushman havo hujumlaridan ishonchli himoya qilish, qo\'shinlarni havoda qo\'llab-quvvatlash va desant operatsiyalarini ta\'minlaydi.',
      en: 'Guarantees the aerial integrity of the Republic of Uzbekistan, providing combat air patrol, ground close air support, tactical airlift, and airspace surveillance.',
      ru: 'Обеспечивают неприкосновенность воздушного пространства Республики Узбекистан, противовоздушную оборону административно-промышленных центров и авиационную поддержку войск.'
    },
    icon: 'Plane',
    role: {
      uz: 'MiG-29, Su-25 samolyotlari, Mi-24, Mi-8/17 vertolyotlari, Pechora-2M va zamonaviy HHM komplekslari',
      en: 'MiG-29, Su-25 combat jets, Mi-24, Mi-8/17 helicopters, Pechora-2M and radar networks',
      ru: 'Истребители МиГ-29, штурмовики Су-25, вертолеты Ми-24/Ми-8, ЗРК «Печора-2М» и РЛС'
    }
  },
  {
    id: 'special_forces',
    name: {
      uz: 'Maxsus operatsiya kuchlari',
      en: 'Special Operations Forces',
      ru: 'Силы специальных операций'
    },
    description: {
      uz: 'Tog\'li, cho\'l va o\'ta murakkab sharoitlarda maxsus operatsiyalarni, aksilterror harakatlarni va razvedka vazifalarini bajaruvchi elita bo\'linmalari.',
      en: 'Elite agile units specialized in high-altitude mountain warfare, counter-terrorism, deep tactical reconnaissance, and precision rapid-reaction missions.',
      ru: 'Высокомобильные элитные подразделения, подготовленные для ведения антитеррористических операций, действий в высокогорье и ведения специальной разведки.'
    },
    icon: 'Target',
    role: {
      uz: 'Aksilterror, tog\' tayyorgarligi, maxsus qutqaruv va tezkor harakatlar',
      en: 'Mountain warfare training, tactical reconnaissance, fast-roping and counter-insurgency',
      ru: 'Горная и парашютно-десантная подготовка, специальные штурмовые операции'
    }
  },
  {
    id: 'national_guard',
    name: {
      uz: 'O\'zbekiston Respublikasi Milliy gvardiyasi',
      en: 'National Guard of the Republic of Uzbekistan',
      ru: 'Национальная гвардия Республики Узбекистан'
    },
    description: {
      uz: 'Davlatning strategik obyektlarini qo\'riqlash, jamoat xavfsizligini ta\'minlash va fuqarolar huquqlarini himoya qilish bilan shug\'ullanuvchi tuzilma.',
      en: 'Paramilitary state security organization maintaining civil order, safeguarding vital strategic state infrastructure, and ensuring public security.',
      ru: 'Военизированное формирование, обеспечивающее охрану стратегических государственных объектов, правопорядок и общественную безопасность.'
    },
    icon: 'Crosshair',
    role: {
      uz: 'Jamoat tartibini saqlash, strategik obyektlarni qo\'riqlash',
      en: 'Critical infrastructure protection, public safety coordination',
      ru: 'Охрана ключевых объектов инфраструктуры, поддержание общественной безопасности'
    }
  }
];

export const uzbekistanInstitutions: UzbekistanInstitution[] = [
  {
    id: 'armed_forces_academy',
    name: {
      uz: 'O\'zbekiston Respublikasi Qurolli Kuchlari Akademiyasi',
      en: 'Armed Forces Academy of the Republic of Uzbekistan',
      ru: 'Академия Вооруженных Сил Республики Узбекистан'
    },
    city: { uz: 'Toshkent shahri', en: 'Tashkent', ru: 'г. Ташкент' },
    established: 1995,
    description: {
      uz: 'Markaziy Osiyodagi eng yirik oliy harbiy ta\'lim va ilmiy-tadqiqot muassasasi bo\'lib, ofitser kadrlar va komandirlarni tayyorlaydi.',
      en: 'The premier center for advanced military education, operational command training, and defense research in Central Asia.',
      ru: 'Главное высшее военное учебное и научно-методическое заведение страны, осуществляющее подготовку командных офицерских кадров тактического и оперативно-стратегического звеньев.'
    },
    faculties: {
      uz: ['Umumqo\'shin qo\'mondonligi', 'Harbiy xavfsizlik va mudofaa', 'Taktika va operativ san\'at'],
      en: ['Combined Arms Command', 'Military Strategy and Defense', 'Tactics and Operational Doctrine'],
      ru: ['Общевойсковой командный', 'Военная безопасность и оборона', 'Тактика и оперативное искусство']
    }
  },
  {
    id: 'chirchiq_tank_school',
    name: {
      uz: 'Chirchiq oliy tank qo\'mondonlik-muhandislik bilim yurti',
      en: 'Chirchiq Higher Tank Command-Engineering School',
      ru: 'Чирчикское высшее танковое командно-инженерное училище'
    },
    city: { uz: 'Chirchiq shahri, Toshkent viloyati', en: 'Chirchiq, Tashkent Region', ru: 'г. Чирчик, Ташкентская обл.' },
    established: 1918,
    description: {
      uz: 'Tank, motoo\'qchi, artilleriya va zenit bo\'linmalari uchun yuqori malakali ofitser-muhandislarni yetishtirib beruvchi ko\'p yillik tarixga ega bilim yurti.',
      en: 'Historic institution specializing in tactical command, vehicle engineering, and maintenance for armored, motorized rifle, and artillery brigades.',
      ru: 'Одно из старейших военных училищ, готовящее офицеров для танковых, мотострелковых, артиллерийских и зенитных подразделений.'
    },
    faculties: {
      uz: ['Tank qo\'shinlari taktik qo\'mondonligi', 'Zirhli mashinalarni ishlatish va ta\'mirlash', 'Zenit artilleriyasi'],
      en: ['Tank Tactical Command', 'Armored Vehicle Engineering and Maintenance', 'Air Defense Artillery'],
      ru: ['Командно-танковый', 'Эксплуатация бронетанковой техники', 'Войсковая ПВО']
    }
  },
  {
    id: 'aviation_school',
    name: {
      uz: 'Oliy harbiy aviatsiya bilim yurti',
      en: 'Higher Military Aviation School',
      ru: 'Высшее военное авиационное училище'
    },
    city: { uz: 'Qarshi shahri, Qashqadaryo viloyati (Xonobod)', en: 'Qarshi, Qashqadaryo (Khanabad)', ru: 'г. Карши, Кашкадарьинская обл.' },
    established: 1994,
    description: {
      uz: 'Harbiy uchuvchilar, shturmanlar va aviatsiya muhandis-texnik xodimlarini tayyorlovchi oliy harbiy maskan.',
      en: 'Dedicated academy preparing military jet pilots, rotary-wing aviators, navigators, and aeronautical engineers.',
      ru: 'Военное авиационное училище, выпускающее летчиков фронтовой авиации, пилотов армейских вертолетов и штурманов.'
    },
    faculties: {
      uz: ['Qiruvchi va zarbdor aviatsiya uchuvchilari', 'Vertolyot uchuvchilari', 'Aviatsiya qurollari va radiotexnika'],
      en: ['Fighter and Attack Jet Flight Training', 'Helicopter Aviation', 'Avionics and Aerial Weapons'],
      ru: ['Летная подготовка самолетов', 'Летная подготовка вертолетов', 'Авиационное вооружение и радиоэлектроника']
    }
  },
  {
    id: 'ict_institute',
    name: {
      uz: 'Harbiy axborot-kommunikatsiya texnologiyalari va aloqa instituti',
      en: 'Military Institute of ICT and Communications',
      ru: 'Военный институт ИКТ и связи'
    },
    city: { uz: 'Toshkent shahri', en: 'Tashkent', ru: 'г. Ташкент' },
    established: 2019,
    description: {
      uz: 'Zamonaviy kiberxavfsizlik, raqamli harbiy aloqa, sun\'iy intellekt va avtomatlashtirilgan qo\'mondonlik tizimlari bo\'yicha ofitser-mutaxassislarni tayyorlaydi.',
      en: 'Specialized state academy preparing military cyber defense engineers, tactical digital communicators, and automated command-and-control specialists.',
      ru: 'Институт, специализирующийся на подготовке офицеров в области кибербезопасности, специальной цифровой связи, радиоэлектронной разведки и АСУВ.'
    },
    faculties: {
      uz: ['Kiberxavfsizlik va axborot himoyasi', 'Taktik maxsus aloqa', 'Avtomatlashtirilgan boshqaruv tizimlari (ABT)'],
      en: ['Cyber Security and Info Defense', 'Tactical Secure Telecommunications', 'Automated Command & Control (C4ISR)'],
      ru: ['Кибербезопасность', 'Тактическая засекреченная связь', 'Автоматизированные системы управления']
    }
  }
];

export const nationalDefenseTechList: NationalDefenseTech[] = [
  {
    id: 'arslon-8x8',
    name: '«Arslon» (Lion) 8×8 Infantry Fighting Vehicle',
    type: {
      uz: 'G\'ildirakli piyodalar jangovar mashinasi (PDM)',
      en: 'Wheeled Infantry Fighting Vehicle (IFV)',
      ru: 'Колесная боевая машина пехоты 8×8'
    },
    manufacturer: 'O\'zbekiston Respublikasi Mudofaa sanoati agentligi korxonalari',
    description: {
      uz: 'O\'zbekiston milliy mudofaa sanoati tomonidan STANAG standartlariga muvofiq ishlab chiqilgan zamonaviy g\'ildirakli zirhli jangovar mashina. Masofadan boshqariluvchi 30 mm to\'p bilan jihozlangan.',
      en: 'An indigenous 8×8 armored infantry fighting vehicle developed by Uzbekistan\'s State Defense Industry Agency meeting NATO STANAG ballistic and mine protection standards.',
      ru: 'Современная боевая бронированная машина 8×8 узбекистанской разработки, оснащенная необитаемым боевым модулем с 30-мм автоматической пушкой.'
    },
    specifications: {
      wheelFormula: '8×8 all-wheel drive',
      combatWeight: '32–35 tonnes',
      protection: 'STANAG 4569 Level 4 (ballistic) and Level 4a/4b (mine blast up to 10 kg TNT)',
      armament: 'Remote Weapon Station with 30mm 2A42 autocannon and 7.62mm PKTM machine gun',
      crew: '3 (Commander, Gunner, Driver) + 8 fully equipped soldiers',
      engine: 'High-power turbodiesel (approx. 500–600 hp)',
      maxSpeed: '105 km/h on paved highways',
    },
    imageUrl: 'https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'qalqon-4x4',
    name: '«Qalqon» (Shield) 4×4 Light Tactical Armored Vehicle',
    type: {
      uz: 'Yengil zirhli taktik avtomobil (MRAP)',
      en: 'Light Tactical Protected Patrol Vehicle (MRAP)',
      ru: 'Легкий тактический бронеавтомобиль 4×4'
    },
    manufacturer: 'O\'zbekiston Mudofaa sanoati davlat korxonalari',
    description: {
      uz: 'Tog\'li va cho\'l sharoitlarida patrullash, maxsus kuchlar guruhi va razvedka vazifalarini bajarishga mo\'ljallangan V-simon tubga ega milliy zirhli avtomobil.',
      en: 'A high-mobility tactical patrol and reconnaissance vehicle featuring a V-shaped mine-deflecting monocoque hull engineered for rapid multi-terrain transit.',
      ru: 'Бронеавтомобиль класса MRAP национальной разработки с V-образным бронированным днищем, предназначенный для патрулирования и спецопераций.'
    },
    specifications: {
      wheelFormula: '4×4 with central tire inflation system (CTIS)',
      grossWeight: 'Approx. 8.5 tonnes',
      protection: 'STANAG Level 2 ballistic with mine blast deflection',
      armament: 'Roof ring-mount or remote station for 12.7mm DShKM / NSV machine gun or AGS-17',
      crew: '2 + 6 dismounts',
      range: 'Up to 800 km on road',
    },
    imageUrl: 'https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'lochin-drone',
    name: '«Lochin» (Falcon) Tactical Reconnaissance UAV',
    type: {
      uz: 'Milliy taktik razvedka droni',
      en: 'Indigenous Tactical Surveillance UAV',
      ru: 'Тактический разведывательный БПЛА'
    },
    manufacturer: 'O\'zbekiston BPLA ishlab chiqarish markazi',
    description: {
      uz: 'O\'zbekiston harbiy mutaxassislari tomonidan mahalliylashtirilgan, chegaralarni kecha-kunduz kuzatish va artilleriyani to\'g\'rilash uchun mo\'ljallangan uchuvchisiz apparat.',
      en: 'An indigenous reconnaissance drone system designed by national defense enterprises for continuous border patrol and real-time ISTAR target acquisition.',
      ru: 'Беспилотный комплекс отечественной сборки, созданный для круглосуточного мониторинга границ и тактической разведки.'
    },
    specifications: {
      wingspan: '3.5 m',
      flightTime: 'Up to 8 hours',
      actionRadius: '80–120 km',
      payload: 'High-definition thermal and day optical gyro-stabilized camera pod',
      launch: 'Catapult / Runway take-off',
    },
    imageUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80'
  }
];
