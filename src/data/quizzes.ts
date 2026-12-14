import { QuizQuestion } from '@/types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'quiz-q1',
    topic: 'firearms',
    difficulty: 'easy',
    question: {
      uz: 'AK-74M avtomatining asosiy shtat patronining kalibri qanday?',
      en: 'What is the standard service caliber of the AK-74M assault rifle?',
      ru: 'Какой штатный калибр патрона используется в автомате АК-74М?'
    },
    options: {
      uz: ['7.62×39 mm', '5.45×39 mm', '5.56×45 mm NATO', '9×19 mm'],
      en: ['7.62×39 mm', '5.45×39 mm', '5.56×45 mm NATO', '9×19 mm'],
      ru: ['7,62×39 мм', '5,45×39 мм', '5,56×45 мм НАТО', '9×19 мм']
    },
    correctAnswerIndex: 1,
    explanation: {
      uz: 'AK-74M avtomati 1974-yilda qabul qilingan 5.45×39 mm kalibrli kichik impulsli patron bilan o\'q otadi.',
      en: 'The AK-74M chambers the 5.45×39mm intermediate small-caliber high-velocity cartridge introduced in 1974.',
      ru: 'Автомат АК-74М использует малоимпульсный промежуточный патрон калибра 5,45×39 мм.'
    }
  },
  {
    id: 'quiz-q2',
    topic: 'aircraft',
    difficulty: 'medium',
    question: {
      uz: 'Quyidagi xususiyatlardan qaysi biri 5-avlod qiruvchi samolyotlarining ajralmas xususiyati hisoblanadi?',
      en: 'Which of the following attributes is an indispensable hallmark of 5th-generation combat aircraft?',
      ru: 'Какое из следующих качеств является обязательным признаком истребителя 5-го поколения?'
    },
    options: {
      uz: [
        'Faqat bitta dvigatel bilan jihozlangan bo\'lishi',
        'Stels texnologiyasi, ichki qurol bo\'limlari va superkruiz qobiliyati',
        'Ikkita uchuvchi o\'rindig\'iga ega bo\'lishi',
        'Qanotlarining o\'zgaruvchan geometriyaga ega bo\'lishi'
      ],
      en: [
        'Single-engine propulsion architecture',
        'All-aspect stealth, internal weapons carriage, and supercruise capability',
        'Mandatory tandem two-seat crew cabin',
        'Variable-sweep wing geometry'
      ],
      ru: [
        'Исключительно однодвигательная силовая установка',
        'Технология малозаметности (стелс), внутренние отсеки вооружения и бесфорсажный сверхзвук',
        'Обязательное двухместное исполнение кабины',
        'Крыло изменяемой в полете стреловидности'
      ]
    },
    correctAnswerIndex: 1,
    explanation: {
      uz: '5-avlod samolyotlari (F-22, Su-57, F-35) o\'ta past radar ko\'rinuvchanligi (stels), qurollarning ichkarida joylashuvi, superkruiz va ma\'lumotlar integratsiyasiga ega bo\'lishi shart.',
      en: '5th-generation doctrine requires all-aspect low observability, internal weapons stowage, supersonic cruise without afterburner, and networked sensor fusion.',
      ru: 'Истребители 5-го поколения обязаны обладать круговой малозаметностью, внутренним размещением ракет и бомб, сверхзвуковым крейсерским полетом и интеграцией сенсоров.'
    }
  },
  {
    id: 'quiz-q3',
    topic: 'tanks',
    difficulty: 'easy',
    question: {
      uz: 'T-90M «Proriv» tankining ekipaji necha kishidan iborat?',
      en: 'How many crew members operate the T-90M Proryv main battle tank?',
      ru: 'Какова численность экипажа основного боевого танка Т-90М «Прорыв»?'
    },
    options: {
      uz: ['2 kishi', '3 kishi (Komandir, Mo\'ljalchi, Haydovchi-mexanik)', '4 kishi (O\'qlovchi bilan birga)', '5 kishi'],
      en: ['2 crew', '3 crew (Commander, Gunner, Driver)', '4 crew (including manual Loader)', '5 crew'],
      ru: ['2 человека', '3 человека (Командир, Наводчик, Механик-водитель)', '4 человека (включая заряжающего)', '5 человек']
    },
    correctAnswerIndex: 1,
    explanation: {
      uz: 'T-90M tankida avtomat o\'qlagich (AZ) mavjud bo\'lganligi sababli o\'qlovchi askar talab etilmaydi, ekipaj 3 kishidan iborat.',
      en: 'Because Russian tanks like the T-90M utilize an electromechanical carousel autoloader, no human loader is required, setting crew size to 3.',
      ru: 'Т-90М оснащен электромеханическим автоматом заряжания карусельного типа, поэтому экипаж состоит из трех человек (без заряжающего).'
    }
  },
  {
    id: 'quiz-q4',
    topic: 'air-defense',
    difficulty: 'medium',
    question: {
      uz: 'S-400 «Triumf» tizimining 40N6E raketasi bilan nishonni yo\'q qilish maksimal masofasi qanchaga yetadi?',
      en: 'What is the maximum aerodynamic target engagement range of the S-400 utilizing the 40N6E missile?',
      ru: 'Какова максимальная дальность поражения аэродинамических целей ЗРС С-400 ракетой 40Н6Е?'
    },
    options: {
      uz: ['120 km', '250 km', '400 km', '600 km'],
      en: ['120 km', '250 km', '400 km', '600 km'],
      ru: ['120 км', '250 км', '400 км', '600 км']
    },
    correctAnswerIndex: 2,
    explanation: {
      uz: '40N6E og\'ir zenit raketasi S-400 tizimiga nishonlarni 400 km masofagacha va 30 km balandlikkacha urib tushirish imkonini beradi.',
      en: 'The 40N6E ultra-long-range interceptor missile gives the S-400 a maximum reach of up to 400 km against AWACS and standoff aircraft.',
      ru: 'Дальнобойная ракета 40Н6Е обеспечивает перехват загоризонтных воздушных целей на дальностях до 400 км.'
    }
  },
  {
    id: 'quiz-q5',
    topic: 'drones',
    difficulty: 'easy',
    question: {
      uz: 'Bayraktar TB2 droni qaysi davlatda ishlab chiqariladi?',
      en: 'In which nation is the Bayraktar TB2 tactical combat UAV manufactured?',
      ru: 'В какой стране производится разведывательно-ударный БПЛА Bayraktar TB2?'
    },
    options: {
      uz: ['Turkiya', 'Isroil', 'AQSh', 'Germaniya'],
      en: ['Turkey', 'Israel', 'United States', 'Germany'],
      ru: ['Турция', 'Израиль', 'США', 'Германия']
    },
    correctAnswerIndex: 0,
    explanation: {
      uz: 'Bayraktar TB2 Turkiyaning «Baykar Technologies» kompaniyasi tomonidan ishlab chiqariladi.',
      en: 'The Bayraktar TB2 is developed and produced in Turkey by Baykar Technologies.',
      ru: 'Bayraktar TB2 разработан и серийно производится турецкой компанией Baykar Makina.'
    }
  },
  {
    id: 'quiz-q6',
    topic: 'chqbt',
    difficulty: 'hard',
    question: {
      uz: 'O\'qotar qurollarda «Tekis mushka» deganda nima tushuniladi?',
      en: 'What does the military shooting principle of "Equal Height, Equal Light" (Flat Front Post) mean?',
      ru: 'Что означает фундаментальное правило прицеливания «Ровная мушка»?'
    },
    options: {
      uz: [
        'Mushka tselik o\'yiqchasidan yuqorida bo\'lishi kerak',
        'Mushka tselik o\'yiqchasining markazida va uning qirralari bilan bir xil balandlikda bo\'lishi',
        'Mushka nishonning o\'ng burchagiga to\'g\'rilanishi',
        'Optik nishongohni gorizontal ushlash'
      ],
      en: [
        'The front sight post tip extends noticeably above the rear sight aperture',
        'The tip of the front sight post sits dead-center and level with the top edges of the rear sight notch',
        'Aligning the front sight post with the bottom-right corner of the target',
        'Holding the optical ocular lens perpendicular to the horizon'
      ],
      ru: [
        'Вершина мушки находится выше верхних краев прорези прицельной планки',
        'Вершина мушки находится строго посередине прорези целика и вровень с ее верхними краями',
        'Смещение мушки в правый нижний угол мишени для упреждения',
        'Горизонтальное удержание оптической оси прицела'
      ]
    },
    correctAnswerIndex: 1,
    explanation: {
      uz: 'To\'g\'ri nishonga olishda mushka tselik o\'yiqchasining qoq o\'rtasida va uning chetlari bilan bir tekisda turishi shart.',
      en: 'Proper mechanical sight alignment requires the front post to be centered in the rear notch with even light on either side and the tops aligned flush.',
      ru: 'При правильном прицеливании мушка должна находиться строго по центру прорези целика, а её верхний срез — на одном уровне с верхними краями прорези.'
    }
  }
];
