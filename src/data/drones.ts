import { Equipment } from '@/types';

export const dronesData: Equipment[] = [
  {
    id: 'bayraktar-tb2',
    slug: 'bayraktar-tb2',
    category: 'drones',
    subcategory: 'ucav_strike',
    officialName: 'Bayraktar TB2 Tactical Armed UAV',
    manufacturer: 'Baykar Technologies',
    countryCode: 'TR',
    yearIntroduced: 2014,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'Baykar Bayraktar TB2',
    galleryImages: [],
    has3DModel: true,
    model3DId: 'tb2',
    specifications: {
      role: 'Medium Altitude Long Endurance (MALE) Strike and ISR UAV',
      length: '6.5 m',
      wingspan: '12 m',
      maxTakeoffWeight: '700 kg (Payload: 150 kg)',
      endurance: 'Up to 27 hours',
      serviceCeiling: '7,600 m (25,000 ft)',
      cruiseSpeed: '130 km/h (Max: 220 km/h)',
      communicationRange: 'Line-of-sight: 300 km (TB2S satellite-guided variant: unlimited)',
      armament: '4 hardpoints carrying Roketsan MAM-L (laser-guided micro munition) and MAM-C',
      optics: 'WESCAM MX-15D or Aselsan CATS EO/IR/LD reconnaissance turret',
    },
    translations: {
      uz: {
        name: 'Bayraktar TB2 zarbdor droni',
        description: 'Bayraktar TB2 — Turkiyaning o\'rta balandlikda uzoq vaqt ucha oladigan (MALE) taktik zarbdor va razvedka uchuvchisiz uchish apparati.',
        history: 'Selçuk Bayraktar boshchiligida Baykar kompaniyasi tomonidan yaratilgan va 2014-yilda Turkiya qurolli kuchlariga topshirilgan. O\'zbekiston Qurolli Kuchlari safida ham xizmat qiladi.',
        technicalOverview: 'Monokok kompozit korpus, teskari V-shaklidagi dum parraklari, 100 ot kuchiga ega Rotax 912 dvigateli hamda lazer orqali nishonga yo\'naltiriluvchi MAM-L yuqori aniqlikdagi mikrobombalar bilan qurollangan.'
      },
      en: {
        name: 'Bayraktar TB2 Strike UAV',
        description: 'The Bayraktar TB2 is a medium-altitude long-endurance unmanned combat aerial vehicle capable of remotely controlled or autonomous flight operations.',
        history: 'Designed by Baykar Technologies and operational with Turkish armed forces since 2014. Deployed by over 30 countries globally, including the Armed Forces of Uzbekistan.',
        technicalOverview: 'Constructed from carbon-fiber composites with an inverted V-tail design and Rotax 912 internal combustion engine. Fitted with a high-definition gyro-stabilized multi-spectral sensor turret and MAM-L precision guided munitions.'
      },
      ru: {
        name: 'Ударный беспилотник Bayraktar TB2',
        description: 'Bayraktar TB2 — турецкий ударный оперативно-тактический средневысотный БПЛА с большой продолжительностью полета (MALE).',
        history: 'Разработан компанией Baykar Makina под руководством Сельчука Байрактара. Принят на вооружение ВС Турции в 2014 году. Состоит на вооружении десятков стран мира, включая Узбекистан.',
        technicalOverview: 'Композитный планер с перевернутым V-образным оперением, двигатель Rotax 912, оптико-электронная станция Aselsan CATS и высокоточные корректируемые авиабомбы Roketsan MAM-L и MAM-C.'
      }
    }
  },
  {
    id: 'mq-9-reaper',
    slug: 'mq-9-reaper',
    category: 'drones',
    subcategory: 'ucav_strike',
    officialName: 'General Atomics MQ-9 Reaper (Predator B)',
    manufacturer: 'General Atomics Aeronautical Systems',
    countryCode: 'US',
    yearIntroduced: 2007,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'General Atomics MQ-9 Reaper',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      role: 'Heavy Armed Multi-Mission Reconnaissance UAV',
      length: '11 m',
      wingspan: '20 m',
      maxTakeoffWeight: '4,760 kg (Payload: 1,700 kg)',
      endurance: 'Up to 27 hours (operational: 14–20 hours fully armed)',
      serviceCeiling: '15,240 m (50,000 ft)',
      cruiseSpeed: '313 km/h',
      powerplant: 'Honeywell TPE331-10 turboprop engine (900 hp)',
      armament: 'Up to 8 × AGM-114 Hellfire missiles or GBU-12 Paveway II laser-guided bombs, GBU-38 JDAM',
      sensors: 'AN/DAS-1 MTS-B Multi-Spectral Targeting System, Lynx synthetic aperture radar (SAR)',
    },
    translations: {
      uz: {
        name: 'MQ-9 Reaper og\'ir zarbdor droni',
        description: 'MQ-9 Reaper — AQShning turbovintli dvigatel bilan jihozlangan, 1.7 tonnagacha qurol ko\'tara oladigan eng mashhur og\'ir zarbdor va strategik razvedka droni.',
        history: 'General Atomics tomonidan MQ-1 Predator o\'rniga ishlab chiqilgan va 2007-yilda AQSh Harbiy-havo kuchlariga qabul qilingan.',
        technicalOverview: '900 ot kuchiga ega turbovintli dvigatel, sun\'iy yo\'ldosh orqali dunyoning istalgan nuqtasidan boshqarilish imkoniyati, Hellfire raketalari va JDAM boshqariluvchi aviabombalari bilan qurollanish.'
      },
      en: {
        name: 'General Atomics MQ-9 Reaper',
        description: 'The MQ-9 Reaper is an armed, multi-mission, medium-to-high altitude, long-endurance remotely piloted aircraft employed primarily against dynamic execution targets.',
        history: 'Developed by General Atomics as a larger and vastly more powerful successor to the MQ-1 Predator. Deployed since 2007 across global theater operations.',
        technicalOverview: 'Powered by a 900 hp Honeywell turboprop engine, enabling higher operating altitudes and speeds. Features satellite data-link connectivity, Lynx SAR ground-mapping radar, and carriage of up to 8 AGM-114 Hellfire missiles.'
      },
      ru: {
        name: 'Разведывательно-ударный БПЛА MQ-9 Reaper',
        description: 'MQ-9 Reaper — американский разведывательно-ударный БПЛА с турбовинтовым двигателем, способный нести высокоточные ракеты и корректируемые бомбы.',
        history: 'Разработан компанией General Atomics Aeronautical Systems на базе MQ-1 Predator. Состоит на вооружении ВВС США с мая 2007 года.',
        technicalOverview: 'Турбовинтовой двигатель Honeywell TPE331-10 мощностью 900 л.с., многорежимная РЛС Lynx с синтезированной апертурой, мультиспектральная оптическая система MTS-B и ракеты AGM-114 Hellfire.'
      }
    }
  },
  {
    id: 'orlan-10',
    slug: 'orlan-10',
    category: 'drones',
    subcategory: 'recon_drone',
    officialName: 'Orlan-10 Reconnaissance and Artillery Spotting Drone',
    manufacturer: 'Special Technology Center (STC), Saint Petersburg',
    countryCode: 'RU',
    yearIntroduced: 2010,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'Orlan-10',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      role: 'Tactical Reconnaissance, Surveillance, Target Acquisition (ISTAR) and EW Drone',
      wingspan: '3.1 m',
      takeoffWeight: '16.5 kg (Payload: up to 5 kg)',
      launchMethod: 'Collapsible catapult launcher',
      recoveryMethod: 'Parachute recovery with emergency landing airbag cushion',
      speed: '90–150 km/h',
      endurance: 'Up to 16 hours',
      radiusOfControl: '120 km (autonomous flight: up to 600 km)',
      payloadOptions: 'Daylight/thermal gyro-stabilized cameras, Lear-3 GSM cellular jamming payload',
    },
    translations: {
      uz: {
        name: 'Orlan-10 taktik razvedka droni',
        description: 'Orlan-10 — artilleriya o\'t ochishini nishonga to\'g\'rilash va radioelektron kurash (REB) vazifalarini bajaruvchi Rossiyaning eng ko\'p sonli taktik droni.',
        history: 'Sankt-Peterburgdagi Maxsus texnologik markaz tomonidan yaratilgan va 2010-yildan seriyali ravishda qo\'shinlarga yetkazib berilmoqda.',
        technicalOverview: 'Pnevmatik katapultadan uchiriladi, parashyut yordamida qo\'nadi. Benzinli ichki yonuv dvigateli 16 soatgacha havoda turish imkonini beradi. Artilleriyaning avtomatlashtirilgan o\'t ochish tizimiga to\'g\'ridan-to\'g\'ri bog\'lanadi.'
      },
      en: {
        name: 'Orlan-10 Reconnaissance Drone',
        description: 'The Orlan-10 is a medium-range tactical reconnaissance and artillery fire-correction unmanned aerial vehicle utilized for real-time target observation and electronic warfare.',
        history: 'Designed by the Special Technology Center in Saint Petersburg and accepted into service in 2010 as the tactical backbone of division-level reconnaissance.',
        technicalOverview: 'Catapult-launched with parachute-assisted recovery and pneumatic deceleration cushion. Equipped with gasoline engine granting up to 16-hour mission loitering and automated artillery digital fire-direction link.'
      },
      ru: {
        name: 'Комплекс БПЛА «Орлан-10»',
        description: '«Орлан-10» — российский многоцелевой беспилотный авиационный комплекс тактического звена, применяемый для ведения воздушной разведки и корректировки артиллерийского огня.',
        history: 'Разработан ООО «Специальный технологический центр» в Санкт-Петербурге. Поступает в ВС РФ с 2010 года.',
        technicalOverview: 'Старт с разборной катапульты, посадка на парашюте с надувной подушкой. Бензиновый двигатель обеспечивает до 16 часов непрерывного полета. Может нести полезную нагрузку РЭБ («Леер-3»).'
      }
    }
  }
];
