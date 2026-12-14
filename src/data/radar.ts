import { Equipment } from '@/types';

export const radarData: Equipment[] = [
  {
    id: 'nebo-m',
    slug: 'nebo-m',
    category: 'radar',
    subcategory: 'early_warning_radar',
    officialName: '55Zh6M "Nebo-M" Multi-Band Mobile Radar Complex',
    manufacturer: 'Nizhny Novgorod Research Institute of Radio Engineering (NNIIRT) / Almaz-Antey',
    countryCode: 'RU',
    yearIntroduced: 2017,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'Nebo-M',
    galleryImages: [],
    has3DModel: true,
    model3DId: 'nebom',
    specifications: {
      role: 'Multi-Band Integrated Anti-Stealth Surveillance Radar Complex',
      radarBands: 'VHF (RLM-M metric), UHF (RLM-D decimetric), and X-band (RLM-S centimetric)',
      detectionRangeMax: 'Up to 600 km for aerodynamic targets / up to 1,800 km for ballistic targets',
      detectionAltitudeMax: 'Up to 600 km (low Earth orbit)',
      targetCapacity: 'Simultaneous tracking of up to 200 aerodynamic/hypersonic targets',
      antiStealthCapability: 'Metric VHF band defeats low-observable radar-absorbent materials (RAM) of stealth aircraft',
      chassis: '4 × BAZ-6909-015 8×8 heavy off-road vehicles',
      deploymentTime: '15 minutes',
    },
    translations: {
      uz: {
        name: '55J6M «Nebo-M» ko\'p diapazonli radar majmuasi',
        description: '«Nebo-M» — stels samolyotlar va gipertovushli nishonlarni aniqlash uchun uch xil to\'lqin diapazoni (metrli, detsimetrli, santimetrli) bilan bir vaqtda ishlaydigan mobil radiolokatsiya stansiyasi.',
        history: 'Nijniy Novgorod radiotexnika ilmiy-tadqiqot instituti tomonidan ishlab chiqilgan va 2017-yilda qurollanishga qabul qilingan.',
        technicalOverview: 'Uchta mustaqil fazalashtirilgan antenna (RLM-M metrli, RLM-D detsimetrli va RLM-S santimetrli) va bitta markaziy hisoblash kabinasidan (KU RLK) iborat. Metrli to\'lqinlar stels texnologiyasi qoplamasini bekor qiladi.'
      },
      en: {
        name: '55Zh6M Nebo-M Mobile Multi-Band Radar System',
        description: 'The 55Zh6M Nebo-M is a mobile 3D radar system integrating metric (VHF), decimetric (UHF), and centimetric (X-band) active electronically scanned arrays specifically engineered to detect stealth aircraft and hypersonic munitions.',
        history: 'Designed by NNIIRT under Almaz-Antey and delivered to air defense armies starting in 2017.',
        technicalOverview: 'Features three separate truck-mounted AESA radar modules linked to a centralized automated data-fusion shelter. Metric band wavelengths approximate target fuselage sizes, triggering resonant scattering that negates radar-absorbent coatings.'
      },
      ru: {
        name: 'Мобильный радиолокационный комплекс 55Ж6М «Небо-М»',
        description: '«Небо-М» — межвидовой мобильный трехдиапазонный радиолокационный комплекс средних и больших высот с фазированными антенными решетками, способный эффективно обнаруживать малозаметные цели (Stealth).',
        history: 'Разработан Нижегородским НИИ радиотехники. Поступает в радиотехнические войска ВКС РФ с 2017 года.',
        technicalOverview: 'Состоит из модуля метрового диапазона РЛМ-М, дециметрового РЛМ-Д, сантиметрового РЛМ-С и кабины управления КУ РЛК на шасси БАЗ-6909. Обрабатывает траектории до 200 целей на высоте до 600 км.'
      }
    }
  },
  {
    id: 'krasukha-4',
    slug: 'krasukha-4',
    category: 'radar',
    subcategory: 'ew_system',
    officialName: '1RL257 "Krasukha-4" Broadband Electronic Warfare System',
    manufacturer: 'KRET (Radio-Electronic Technologies Concern) / Bryansk Electromechanical Plant',
    countryCode: 'RU',
    yearIntroduced: 2013,
    status: 'active',
    imageUrl: '',
    wikiTitle: 'Krasukha',
    galleryImages: [],
    has3DModel: false,
    specifications: {
      role: 'Ground-Based Mobile Broadband Jamming Station',
      jammingTargetTypes: 'AWACS radars (E-3 Sentry), airborne synthetic aperture radars (SAR), spy satellites (Lacrosse), and drone data links',
      operationalRadius: '150–300 km effective suppression bubble',
      frequencyRange: 'X and Ku-band microwave frequencies',
      chassis: '2 × KamAZ-6350 8×8 four-axle all-terrain trucks (antenna vehicle and command post vehicle)',
      deploymentTime: '20 minutes',
    },
    translations: {
      uz: {
        name: '«Krasuxa-4» radioelektron kurash (REB) majmuasi',
        description: 'Krasuxa-4 — dushmanning uzoq masofali radiolokatsion aniqlash samolyotlari (AWACS), razvedka sun\'iy yo\'ldoshlari va dronlarining radarlarini «ko\'r qiluvchi» kuchli REB tizimi.',
        history: 'KRET konserni tomonidan yaratilgan va 2013-yilda Rossiya Qurolli Kuchlari safida xizmatga topshirilgan.',
        technicalOverview: 'Ikki dona to\'rt o\'qli KamAZ-6350 mashinasiga o\'rnatilgan. Parabolik buriluvchi antennasi orqali 300 km radiusdagi har qanday radar va aloqa signallarini kuchli xalaqitlar bilan butunlay to\'sib qo\'yadi.'
      },
      en: {
        name: '1RL257 Krasukha-4 Electronic Warfare System',
        description: 'The Krasukha-4 is a broadband multifunctional mobile electronic warfare station designed to jam airborne radars, spy satellites, and radio-guided weapon systems.',
        history: 'Developed by the KRET concern in Bryansk and fielded into frontline operational service in November 2013.',
        technicalOverview: 'Mounted across two KamAZ-6350 8×8 trucks. Employs a motorized parabolic reflector antenna outputting high-power directional microwave radiation to suppress AWACS platforms (E-3 Sentry, Sentinel) and UAV datalinks across a 300 km radius.'
      },
      ru: {
        name: 'Комплекс радиоэлектронной борьбы «Красуха-4»',
        description: '«Красуха-4» — мобильный комплекс радиоэлектронного подавления, предназначенный для нейтрализации радиолокационных станций самолетов ДРЛО, разведывательной авиации и спутников-шпионов.',
        history: 'Создан Концерном «Радиоэлектронные технологии» (КРЭТ). Поставляется в войска РЭБ с 2013 года.',
        technicalOverview: 'Размещается на двух четырехосных шасси КамАЗ-6350. Параболическая антенна генерирует мощные направленные помехи в диапазонах X и Ku, ослепляя радары самолетов E-3 AWACS и БПЛА на дистанциях до 300 км.'
      }
    }
  }
];
