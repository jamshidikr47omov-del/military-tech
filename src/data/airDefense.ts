import { Equipment } from '@/types';

export const airDefenseData: Equipment[] = [
  {
    id: 's-400-triumf',
    slug: 's-400-triumf',
    category: 'air-defense',
    subcategory: 'long_range_sam',
    officialName: 'S-400 "Triumf" (SA-21 Growler) Air Defense System',
    manufacturer: 'Almaz-Antey Air and Space Defence Corporation',
    countryCode: 'RU',
    yearIntroduced: 2007,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'S-400 missile system',
    galleryImages: [],
    has3DModel: true,
    model3DId: 's400',
    specifications: {
      role: 'Long-Range Surface-to-Air Missile (SAM) and Anti-Ballistic Missile System',
      engagementRange: 'Up to 400 km (with 40N6E missile) / 250 km (48N6DM)',
      engagementAltitude: '5 m to 30,000 m (near space)',
      targetSpeedMax: 'Up to 4,800 m/s (Mach 14)',
      simultaneousTargets: 'Up to 80 aerodynamic or ballistic targets per division (160 guided missiles)',
      deploymentTime: '5 minutes from march to combat readiness',
      radars: '91N6E Big Bird panoramic radar (600 km), 92N6E Grave Stone multi-function engagement radar',
    },
    translations: {
      uz: {
        name: 'S-400 «Triumf» zenit-raketa kompleksi',
        description: 'S-400 «Triumf» — zamonaviy aerodinamik va ballistik nishonlar, shu jumladan stels samolyotlar va gipertovushli raketalarni 400 km masofagacha yo\'q qilishga mo\'ljallangan uzoq masofali HHM tizimi.',
        history: 'Almaz-Antey korporatsiyasi tomonidan S-300PMU2 asosida ishlab chiqilgan va 2007-yilda Rossiya Qurolli Kuchlari safiga qabul qilingan. Xalqaro miqyosda Xitoy, Turkiya va Hindistonga yetkazib berilgan.',
        technicalOverview: 'Turli masofadagi raketalar oilasi (40N6E - 400 km, 48N6DM - 250 km, 9M96E2 - 120 km) bilan bir vaqtda ishlaydi. 91N6E erta ogohlantirish radari 600 km masofadagi nishonlarni kuzatadi.'
      },
      en: {
        name: 'S-400 Triumf Air Defense System',
        description: 'The S-400 Triumf is an advanced mobile long-range surface-to-air missile and anti-ballistic missile system capable of intercepting aircraft, cruise missiles, and ballistic warheads.',
        history: 'Engineered by the Almaz-Antey design bureau as an evolution of S-300 architecture. Commissioned in 2007, representing a key strategic asset in integrated air defense networks.',
        technicalOverview: 'Fires a multi-tiered array of interceptors including the 40N6E (400 km active radar homing), 48N6DM (250 km semi-active), and 9M96E2 (120 km active radar hit-to-kill). Features the 91N6E surveillance and 92N6E phased array tracking radars.'
      },
      ru: {
        name: 'Зенитный ракетный комплекс С-400 «Триумф»',
        description: 'С-400 «Триумф» — российская зенитная ракетная система большой и средней дальности, предназначенная для уничтожения всех современных и перспективных средств воздушно-космического нападения.',
        history: 'Принята на вооружение ВС РФ в апреле 2007 года. Экспортирована в Турцию, Индию и КНР.',
        technicalOverview: 'Модульный принцип применения ракет (40Н6Е, 48Н6ДМ, 9М96Е2) с дальностью поражения от 2 до 400 км и высотой от 5 м до 30 км. РЛС 91Н6Е способна обнаруживать баллистические цели с ЭПР 0,4 м² на дальности до 340 км.'
      }
    }
  },
  {
    id: 'patriot-pac-3',
    slug: 'patriot-pac-3',
    category: 'air-defense',
    subcategory: 'long_range_sam',
    officialName: 'MIM-104 Patriot (PAC-3 MSE)',
    manufacturer: 'Raytheon Technologies / Lockheed Martin',
    countryCode: 'US',
    yearIntroduced: 2015,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'MIM-104 Patriot',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      role: 'Theater Air and Ballistic Missile Defense System',
      engagementRange: 'Ballistic: 35–60 km / Aerodynamic: up to 160 km',
      engagementAltitude: 'Up to 36,000 m (hit-to-kill intercept)',
      guidance: 'Ka-band active millimeter-wave radar seeker + attitude control thrusters (ACM)',
      radar: 'AN/MPQ-65 / LTAMDS 360-degree GhostEye AESA radar',
      launcherCapacity: 'Up to 16 × PAC-3 MSE missiles per M903 launcher station',
    },
    translations: {
      uz: {
        name: 'MIM-104 Patriot (PAC-3 MSE) HHM tizimi',
        description: 'Patriot PAC-3 MSE — AQSh va NATO armiyalarining taktik ballistik raketalar va qiruvchilarni bevosita kinetik zarba (Hit-to-Kill) bilan urib tushiruvchi zenit majmuasi.',
        history: 'Lockheed Martin tomonidan ishlab chiqilgan MSE (Missile Segment Enhancement) varianti 2015-yilda xizmatga kiritildi va yangi kuchli qattiq yoqilg\'ili dvigatelga ega bo\'ldi.',
        technicalOverview: 'Hit-to-Kill texnologiyasi raketaning nishon bilan to\'g\'ridan-to\'g\'ri jismoniy to\'qnashuvi orqali uni havoda to\'liq parchalab tashlaydi. AN/MPQ-65 ko\'p funksiyali fazalashtirilgan radari bilan boshqariladi.'
      },
      en: {
        name: 'MIM-104 Patriot PAC-3 MSE System',
        description: 'The MIM-104 Patriot with PAC-3 MSE interceptors is the premier mobile theater air and missile defense platform deployed across NATO and global allies.',
        history: 'Continuous iterative modernization since the Gulf War, culminating in the PAC-3 MSE fielded in 2015 with dual-pulse rocket motors and greater lethality against maneuvering ballistic threats.',
        technicalOverview: 'Employs kinetic Hit-to-Kill interception guided by an onboard Ka-band millimeter wave seeker and Attitude Control Motors (ACM). Operated in battery units tied to the AN/MPQ-65 phased array radar.'
      },
      ru: {
        name: 'Зенитный ракетный комплекс MIM-104 Patriot PAC-3',
        description: 'Patriot PAC-3 MSE — американский зенитно-ракетный комплекс тактической ПРО и ПВО, поражающий баллистические цели прямым кинетическим ударом.',
        history: 'Модификация MSE поступила на вооружение в 2015 году. Состоит на вооружении США, Германии, Японии, Южной Кореи, Украины и других союзников по НАТО.',
        technicalOverview: 'Кинетический перехват Hit-to-Kill (прямое попадание боевой части), активная миллиметровая ГСН, двухрежимный твердотопливный двигатель и многофункциональная РЛС AN/MPQ-65.'
      }
    }
  },
  {
    id: 'pantsir-s1',
    slug: 'pantsir-s1',
    category: 'air-defense',
    subcategory: 'short_range_sam',
    officialName: 'Pantsir-S1 (SA-22 Greyhound)',
    manufacturer: 'KBP Instrument Design Bureau',
    countryCode: 'RU',
    yearIntroduced: 2012,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'Pantsir missile system',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      role: 'Self-Propelled Anti-Aircraft Gun-Missile (SPAAGM) System',
      missileRange: '1.2 km to 20 km (57E6 missiles)',
      gunRange: 'Up to 4 km (twin 30mm 2A38M autocannons)',
      rateOfFireGuns: '5,000 rounds/min (combined)',
      altitudeMax: '15,000 m (missile) / 3,000 m (guns)',
      chassis: 'KamAZ-6560 8×8 all-terrain truck or GM-352 tracked chassis',
      reactionTime: '4–6 seconds',
    },
    translations: {
      uz: {
        name: 'Pantsir-S1 zenit raketa-to\'p majmuasi',
        description: 'Pantsir-S1 — harakatda va to\'xtab turgan holatda harbiy obyektlar va qo\'shinlarni qanotli raketalar, dronlar va yuqori aniqlikdagi qurollardan himoya qiluvchi yaqin masofali tizim.',
        history: 'Tula KBP byurosi tomonidan yaratilgan va 2012-yilda Rossiya armiyasiga qabul qilingan.',
        technicalOverview: '12 ta 57E6 raketalari va ikkita 30 mm 2A38M avtomatik to\'pi bir vaqtda bitta shassiga o\'rnatilgan. Nishonni aniqlash va kuzatish radarlari hamda optik-elektron boshqaruv tizimiga ega.'
      },
      en: {
        name: 'Pantsir-S1 Gun-Missile Air Defense System',
        description: 'The Pantsir-S1 is a self-propelled, combined surface-to-air missile and anti-aircraft artillery system designed for point defense against cruise missiles, precision bombs, and UAVs.',
        history: 'Developed by KBP Instrument Design Bureau in Tula, officially operational since 2012 and widely deployed for protecting high-value S-400 radar sites and infrastructure.',
        technicalOverview: 'Features 12 ready-to-launch 57E6 radio-command guided missiles and twin dual-barrel 30mm 2A38M autocannons generating 5,000 rpm. Operates autonomously on an 8×8 wheeled all-terrain vehicle.'
      },
      ru: {
        name: 'Зенитный ракетно-пушечный комплекс Панцирь-С1',
        description: 'Панцирь-С1 — самоходный зенитный ракетно-пушечный комплекс ближнего действия, предназначенный для прикрытия гражданских и военных объектов от воздушного нападения.',
        history: 'Разработан тульским КБП им. Шипунова. Принят на вооружение ВС РФ в ноябре 2012 года.',
        technicalOverview: '12 зенитных управляемых ракет 57Э6 и два спаренных 30-мм автомата 2А38М со скорострельностью до 5000 выстр/мин. Радиолокационная станция сопровождения 1РС2-1Э и тепловизионный оптический канал.'
      }
    }
  }
];
