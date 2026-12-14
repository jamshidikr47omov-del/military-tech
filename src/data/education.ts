import { EducationalLesson, MilitaryTerm } from '@/types';

export const educationalLessons: EducationalLesson[] = [
  {
    id: 'chqbt-fundamentals',
    slug: 'chqbt-fundamentals',
    category: 'chqbt',
    durationMinutes: 25,
    difficulty: 'easy',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    title: {
      uz: 'CHQBT fanining maqsad va vazifalari. Harbiy qasamyod',
      en: 'Foundations of Pre-Conscription Training & The Military Oath',
      ru: 'Основы НВПП и Военная присяга'
    },
    summary: {
      uz: 'Chaqiriqqacha boshlang\'ich tayyorgarlik kursi yoshlarni Vatan himoyasiga ma\'naviy, jismoniy va harbiy jihatdan tayyorlashning asosiy tizimidir.',
      en: 'The Initial Pre-Conscription Training (CHQBT) framework prepares young citizens mentally, physically, and technically for state defense service.',
      ru: 'Курс начальной допризывной подготовки (НВПП) формирует у молодежи морально-психологическую и военно-техническую готовность к службе в рядах ВС.'
    },
    content: {
      uz: `
### 1. CHQBT fanining huquqiy asosi va ahamiyati
O'zbekiston Respublikasining "Umumiy harbiy majburiyat va harbiy xizmat to'g'risida"gi Qonuniga muvofiq, umumiy o'rta, o'rta maxsus va kasb-hunar ta'limi muassasalarida chaqiruvga qadar boshlang'ich tayyorgarlik majburiy fan sifatida o'qitiladi.

Ushbu kursning bosh maqsadi — yoshlarda:
- Vatanga sadoqat va harbiy-vatanparvarlik ruhini shakllantirish;
- Qurolli Kuchlar tarixi, tuzilishi va harbiy nizomlarni o'rganish;
- Xizmat burchini ado etish uchun birlamchi amaliy ko'nikmalar (saf tayyorgarligi, o't ochish tayyorgarligi, fuqaro muhofazasi) hosil qilishdan iborat.

### 2. Harbiy Qasamyod
Harbiy qasamyod — bu har bir askarning o'z Vatani, xalqi va Prezidenti oldidagi muqaddas ontidir. Qasamyod qabul qilish tantanali vaziyatda, Jangovar bayroq ostida amalga oshiriladi. Qasamyod matnida har bir askar O'zbekiston Respublikasi mustaqilligini, hududiy yaxlitligini so'nggi nafasigacha mardona himoya qilishga va'da beradi.

### 3. Askar burchi va harbiy intizom
Harbiy intizom — barcha harbiy xizmatchilar tomonidan qonunlar, harbiy nizomlar va komandirlar buyruqlari bilan belgilangan tartib-qoidalarga so'zsiz rioya qilishdir. Kuchli intizom armiyaning qudratini belgilovchi eng bosh omildir.
      `,
      en: `
### 1. Legal Basis & Core Purpose of CHQBT
In accordance with the Defense Doctrine and Laws of the Republic of Uzbekistan, pre-conscription training is a mandatory nationwide secondary academic discipline.

Key Objectives:
- Cultivating civic responsibility, defense preparedness, and patriotic resilience;
- Familiarizing youth with defense structures, rank hierarchies, and general military statutes;
- Acquiring primary proficiency in drill ceremonies, firearm safety, and civil defense protocols.

### 2. The Sacred Military Oath
The Military Oath represents a recruit's solemn pledge of allegiance to the Constitution, people, and Commander-in-Chief. Administered under the official Combat Colors, it legally binds the serviceman to national defense obligations under all conditions.

### 3. Military Discipline
Strict observance of military regulations and obedience to chain-of-command directives forms the bedrock of operational unit effectiveness.
      `,
      ru: `
### 1. Цели и правовые основы курса НВПП
В соответствии с Законом Республики Узбекистан «О всеобщей воинской обязанности и военной службе», начальная допризывная подготовка является обязательным предметом в образовательных учреждениях.

Основные задачи курса:
- Воспитание патриотизма, верности Отечеству и готовности к выполнению конституционного долга;
- Изучение общевоинских уставов, основ тактики и материальной части вооружения;
- Практическое освоение строевой, огневой и медицинской подготовки.

### 2. Военная присяга
Военная присяга — священная клятва гражданина на верность своей Родине и народу. Принятие присяги происходит перед Боевым знаменем части в торжественной обстановке.

### 3. Воинская дисциплина
Строгое и точное соблюдение порядка и правил, установленных воинскими уставами и приказами командиров, является краеугольным камнем боеспособности войск.
      `
    },
    objectives: {
      uz: [
        'CHQBT fanining maqsad va vazifalarini bilish',
        'Harbiy qasamyodning mazmun-mohiyatini tushunish',
        'Harbiy intizom va askar burchining talablarini o\'rganish'
      ],
      en: [
        'Understand statutory missions and objectives of pre-conscription courses',
        'Analyze the constitutional obligation of the Military Oath',
        'Grasp principles of standard military discipline and hierarchy'
      ],
      ru: [
        'Знать цели и задачи курса начальной допризывной подготовки',
        'Понимать юридическое и моральное значение Военной присяги',
        'Усвоить требования воинской дисциплины и служебных обязанностей'
      ]
    }
  },
  {
    id: 'firearm-safety-ballistics',
    slug: 'firearm-safety-ballistics',
    category: 'safety',
    durationMinutes: 30,
    difficulty: 'medium',
    imageUrl: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=1200&q=80',
    title: {
      uz: 'O\'qotar qurollar bilan muomala qilish xavfsizlik choralari va otish asoslari',
      en: 'Firearm Safety Protocols and Ballistic Fundamentals',
      ru: 'Меры безопасности при обращении с оружием и основы стрельбы'
    },
    summary: {
      uz: 'Qurol bilan ishlashda qat\'iy qoidalarga rioya qilish, ichki va tashqi ballistika asoslari, to\'g\'ri nishonga olish prinsiplari.',
      en: 'Fundamental rules of firearm manipulation, range safety discipline, and principles of interior/exterior ballistics.',
      ru: 'Правила безопасности при обращении со стрелковым оружием, баллистика выстрела и правила прицеливания.'
    },
    content: {
      uz: `
### 1. Qurol bilan ishlashning 4 ta oltin qoidasi
Har qanday o'qotar qurol (avtomat, to'pponcha, sport miltig'i) bilan ishlashda ushbu qoidalar qonundir:
1. **Har qanday qurolga doimo o'qlangan deb munosabatda bo'ling.** Hatto qurol bo'sh ekanligini o'zingiz tekshirgan bo'lsangiz ham.
2. **Qurol stvolini hech qachon odamga yoki otish niyati bo'lmagan tomonga qaratmang.** Qurol stvoli doimo xavfsiz yo'nalishga (yerga yoki o'q tutgichga) qaratilishi shart.
3. **Nishonga aniq qaramaguningizcha barmoqni tepki ilgagiga (kurok) qo'ymang.** Barmoq doimo stvol qutisi bo'ylab yotishi kerak.
4. **O'q uzishdan oldin nishonni va uning orqasidagi hududni to'liq baholang.**

### 2. Otish hodisasi va ballistika
- **Ichki ballistika:** Kapsulaning urilishi, poroxning yonishi va gazlarning yuqori bosimi (3000 atmosferagacha) natijasida o'qning stvoldan harakatlanishi.
- **Tashqi ballistika:** O'q stvol kanalidan chiqqanidan so'ng unga og'irlik kuchi (Yer tortish kuchi) va havo qarshiligi ta'sir qiladi. Shu sababli o'qning uchish trayektoriyasi to'g'ri chiziq emas, balki paraboradir.

### 3. To'g'ri nishonga olish
Nishonga olishda: nishon chizig'i, teshikchali planka (tselik), mushka (oldingi nishon) va nishon nuqtasi bir chiziqda joylashishi zarur. Mushkaning uchi tselik o'yiqchasining markazida va uning qirralari bilan bir xil balandlikda bo'lishi kerak («tekis mushka» qoidasi).
      `,
      en: `
### 1. The Four Universal Rules of Firearm Safety
1. **Treat every weapon as if it is loaded at all times.**
2. **Never point a firearm at anything you do not intend to shoot.** Keep the muzzle oriented in a designated safe direction.
3. **Keep your finger off the trigger until your sights are on target** and the command to fire is issued.
4. **Be sure of your target and what lies beyond it.**

### 2. Ballistics Overview
- **Interior Ballistics:** Combustion of propellant powder, chamber pressure expansion, and rifling engagement driving muzzle velocity.
- **Exterior Ballistics:** Gyroscopic spin stabilization versus gravity drop and aerodynamic drag, forming a curved parabolic trajectory.

### 3. Sight Alignment and Sight Picture
Maintaining equal height and equal light across front post and rear notch aperture while focusing the dominant eye on the front sight post.
      `,
      ru: `
### 1. Четыре золотых правила безопасности
1. **Всегда обращайтесь с оружием как с заряженным.**
2. **Никогда не направляйте ствол туда, куда не собираетесь стрелять.**
3. **Не кладите палец на спусковой крючок**, пока оружие не направлено на цель.
4. **Перед выстрелом всегда проверяйте, что находится перед целью и за ней.**

### 2. Основы баллистики
- **Внутренняя баллистика:** Процессы горения порохового заряда, расширения газов и движения пули по нарезам ствола.
- **Внешняя баллистика:** Движение пули в воздухе под действием силы тяжести и сопротивления воздуха с образованием баллистической траектории.
      `
    },
    objectives: {
      uz: [
        'Qurol xavfsizligining 4 ta qoidasini yoddan bilish',
        'Ichki va tashqi ballistika o\'rtasidagi farqni tushunish',
        '«Tekis mushka» qoidasi bo\'yicha to\'g\'ri nishonga olishni o\'rganish'
      ],
      en: [
        'Master the 4 fundamental safety rules for weapon manipulation',
        'Understand factors affecting bullet trajectory (gravity, air resistance)',
        'Demonstrate correct sight alignment and sight picture mechanics'
      ],
      ru: [
        'Усвоить основные правила безопасности обращения с оружием',
        'Понимать закономерности движения пули в канале ствола и в воздухе',
        'Освоить технику прицеливания («ровная мушка»)'
      ]
    }
  },
  {
    id: 'tactical-terrain-camo',
    slug: 'tactical-terrain-camo',
    category: 'tactics',
    durationMinutes: 30,
    difficulty: 'medium',
    imageUrl: 'https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&w=1200&q=80',
    title: {
      uz: 'Taktik tayyorgarlik: askarning jang maydonida siljishi va niqoblanishi',
      en: 'Tactical Movement, Fieldcraft, and Camouflage',
      ru: 'Тактическая подготовка: передвижение на поле боя и маскировка'
    },
    summary: {
      uz: 'Jang maydonida yashirin harakatlanish usullari (emaklash, sakrab o\'tish), tabiiy to\'siqlardan foydalanish va niqoblanish qoidalari.',
      en: 'Tactical movement techniques under direct and indirect enemy fire, exploitation of terrain contours, and optical camouflage principles.',
      ru: 'Способы скрытного передвижения солдата в бою (перебежки, переползания), использование складок местности и маскировка.'
    },
    content: {
      uz: `
### 1. Jang maydonida harakatlanish usullari
Dushmanning kuzatuvi va o't ochishi ostida askar quyidagi usullarda harakatlanadi:
- **Tez yugurib o'tish (perebejka):** Qisqa masofaga (20-40 qadam) chaqqon yugurib, yangi pana orqasiga yotish. Yugurish vaqti 3-5 soniyadan oshmasligi kerak, chunki dushman nishonga olib o't ochishga ulgurmasligi lozim.
- **Emaklash (plastunskiy usul):** Yer bag'irlab, qurolni qo'lda ushlab, oyoq va tirsaklar yordamida sezdirmasdan siljish.
- **Yarim cho'nqayib yoki egilib yurish:** Butazorlar, devorlar yoki chuqurliklar orqasidan harakatlanishda qo'llaniladi.

### 2. Niqoblanish (Kamuflyaj) san'ati
Niqoblanishning maqsadi — shaxsiy tarkib va texnikani dushman optik, issiqlik (teplovizor) va radar kuzatuvidan yashirishdir.
- **Fosh qiluvchi belgilar:** Yaltirash (shlem, qurol metalining quyoshda yarqirashi), geometrik to'g'ri chiziqlar, harakat va shovqin.
- **Mahalliy buyumlardan foydalanish:** Shlem va kiyimga mahalliy o't-o'lan, buta shoxlarini taqish, yuzni maxsus bo'yoq yoki loy bilan qoraytirish.
      `,
      en: `
### 1. Tactical Locomotion Under Fire
- **Short Rushes (Bounding):** Sprinting from cover to cover in rapid 3-to-5 second intervals ("I'm up, he sees me, I'm down") before enemy gunners acquire firing solutions.
- **Low Crawl (Plastun style):** Staying flat against the earth, advancing by elbows and toes while protecting weapon muzzle integrity.
- **High Crawl:** Moving across micro-terrain depressions granting moderate concealment.

### 2. Principles of Camouflage and Concealment
Disrupting human silhouette, eliminating shine from metallic and glass surfaces, masking infrared heat signatures, and blending with seasonal flora.
      `,
      ru: `
### 1. Способы передвижения на поле боя
- **Перебежки:** Быстрое перемещение от укрытия к укрытию на дистанцию 20–40 шагов за 3–5 секунд.
- **Переползания (по-пластунски, на получетвереньках):** Скрытное движение по открытым участкам местности под огнем противника.
- **Использование складок местности:** Овраги, канавы, насыпи для скрытного выхода во фланг.

### 2. Маскировка
Устранение демаскирующих признаков: блеска оптики и экипировки, шума, прямолинейных силуэтов с использованием местных растительных материалов.
      `
    },
    objectives: {
      uz: [
        'Jang maydonida yugurib o\'tish (perebejka) vaqt mezonlarini o\'rganish',
        'Plastunskiy usulda emaklash ko\'nikmalarini egallash',
        'Fosh qiluvchi belgilarni bartaraf etish va tabiiy niqoblanish'
      ],
      en: [
        'Execute timed 3-5 second bounding rushes between tactical covers',
        'Master low-crawl technique while maintaining muzzle discipline',
        'Identify and neutralize battlefield visual and thermal indicators'
      ],
      ru: [
        'Изучить технику и временные нормативы перебежек',
        'Освоить способы переползания по-пластунски',
        'Знать демаскирующие признаки и правила маскировки'
      ]
    }
  }
];

export const militaryDictionary: MilitaryTerm[] = [
  {
    id: 'term-kalibr',
    letter: 'K',
    category: 'ballistics',
    term: { uz: 'Kalibr', en: 'Caliber', ru: 'Калибр' },
    definition: {
      uz: 'O\'qotar qurol stvoli kanalining ichki diametri (yivlar orasidagi masofa). Millimetrlarda (masalan, 5.45 mm, 7.62 mm, 120 mm) yoki dyuym ulushlarida (masalan, .50 BMG = 12.7 mm) o\'lchanadi.',
      en: 'The internal diameter of a firearm bore measured between opposing rifling lands or grooves, expressed in millimeters (e.g., 5.56mm) or hundredths of an inch (e.g., .50 cal).',
      ru: 'Диаметр канала ствола по полям или нарезам, определяющий размер применяемых боеприпасов.'
    }
  },
  {
    id: 'term-ttx',
    letter: 'T',
    category: 'general',
    term: { uz: 'TTX (Taktik-Texnik Xususiyatlar)', en: 'Tactical & Technical Specifications', ru: 'ТТХ (Тактико-технические характеристики)' },
    definition: {
      uz: 'Harbiy texnika, qurol-yarog\' yoki jihozning jangovar imkoniyatlarini ifodalovchi parametrlar to\'plami (otish masofasi, tezligi, og\'irligi, o\'t ochish sur\'ati, zirh qalinligi va h.k.).',
      en: 'Comprehensive quantitative and qualitative parameters characterizing the combat capabilities, dimensions, mobility, and survivability of a military asset.',
      ru: 'Совокупность качественных и количественных показателей образца вооружения или военной техники, определяющих его боевые и эксплуатационные возможности.'
    }
  },
  {
    id: 'term-aesa',
    letter: 'A',
    category: 'radar',
    term: { uz: 'AFAR / AESA radari', en: 'AESA Radar', ru: 'АФАР (Активная фазированная антенная решетка)' },
    definition: {
      uz: 'Faol fazalashtirilgan antenna panjarasi — radarning har bir nurlatuvchi elementi mustaqil mikro-radiouzatgich va qabul qilgichga ega bo\'lib, bir vaqtning o\'zida o\'nlab nishonlarni kuzatish va skanerlash tezligini yuzlab barobarga oshiradi.',
      en: 'Active Electronically Scanned Array — a phased array radar whose transmitter and receiver functions are composed of numerous small solid-state transmit/receive modules, enabling agile multi-beam electronic steering without mechanical movement.',
      ru: 'Радиолокационная антенна, каждый элемент которой имеет собственный твердотельный приемо-передающий модуль, обеспечивающий высочайшую помехозащищенность и мгновенное сканирование пространства.'
    }
  },
  {
    id: 'term-ballistika',
    letter: 'B',
    category: 'ballistics',
    term: { uz: 'Ballistika', en: 'Ballistics', ru: 'Баллистика' },
    definition: {
      uz: 'Otilgan o\'qlar, snaryadlar va raketalarning harakat qonuniyatlarini o\'rganuvchi harbiy-texnik fan. Ichki, oraliq, tashqi va terminal (zarba) ballistika bo\'limlariga bo\'linadi.',
      en: 'The science of mechanics that deals with the launching, flight behavior, and impact effects of projectiles such as bullets, gravity bombs, and guided missiles.',
      ru: 'Военно-прикладная наука о движении снарядов, мин, пуль и неуправляемых ракет в канале ствола (внутренняя) и в воздухе (внешняя).'
    }
  },
  {
    id: 'term-mrap',
    letter: 'M',
    category: 'armor',
    term: { uz: 'MRAP zirhli mashinasi', en: 'MRAP Vehicle', ru: 'Бронеавтомобиль MRAP' },
    definition: {
      uz: 'Mine-Resistant Ambush Protected — minalardan va pistirmalardan himoyalangan zirhli avtomobil. Uning pastki qismi V-simon shaklda yasalgan bo\'lib, mina portlaganda to\'lqinni ikki yonga yo\'naltirib, ekipaj hayotini saqlab qoladi.',
      en: 'Mine-Resistant Ambush Protected — light tactical vehicles engineered specifically to survive improvised explosive devices (IEDs) and ambushes via elevated V-shaped deflecting blast hulls.',
      ru: 'Класс бронеавтомобилей с повышенной противоминной стойкостью, оснащенных V-образным днищем для рассеивания энергии взрыва фугасов и мин.'
    }
  },
  {
    id: 'term-supercruise',
    letter: 'S',
    category: 'aviation',
    term: { uz: 'Superkruiz (Forsajsiz tovushdan tez uchish)', en: 'Supercruise', ru: 'Бесфорсажный сверхзвуковой полёт' },
    definition: {
      uz: 'Samolyotning yoqilg\'ini haddan tashqari ko\'p sarflaydigan forsaj kamerasini yoqmasdan, maksimal dvigatel rejimida tovush tezligidan yuqori (Mach > 1.0) tezlikda uzoq vaqt parvoz qila olish qobiliyati. 5-avlod qiruvchilarining asosiy belgisi.',
      en: 'The ability of a combat aircraft to sustain supersonic cruise flight without engaging high fuel-consumption afterburners, drastically expanding supersonic operational endurance and stealth thermal reduction.',
      ru: 'Способность боевого самолета совершать длительный крейсерский полёт на сверхзвуковой скорости без включения форсажа, снижая расход топлива и тепловую заметность.'
    }
  }
];
