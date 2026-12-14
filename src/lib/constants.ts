import { CategoryInfo, CategoryType } from '@/types';

export const SITE_NAME = 'MILITARY TECHNOLOGY';

export const LOCALES = ['uz', 'en', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'uz';

export const LOCALE_NAMES: Record<Locale, string> = {
  uz: "O'zbekcha",
  en: 'English',
  ru: 'Русский',
};

export const LOCALE_FLAGS: Record<Locale, string> = {
  uz: '🇺🇿',
  en: '🇬🇧',
  ru: '🇷🇺',
};

export const CATEGORIES: CategoryInfo[] = [
  { id: 'firearms', slug: 'firearms', icon: 'Crosshair', color: '#C6A66B', targetCount: '200+' },
  { id: 'aircraft', slug: 'aircraft', icon: 'Plane', color: '#38BDF8', targetCount: '60+' },
  { id: 'tanks', slug: 'tanks', icon: 'Shield', color: '#22C55E', targetCount: '80+' },
  { id: 'helicopters', slug: 'helicopters', icon: 'Fan', color: '#A855F7', targetCount: '30+' },
  { id: 'radar', slug: 'radar', icon: 'Radio', color: '#F59E0B', targetCount: '30+' },
  { id: 'air-defense', slug: 'air-defense', icon: 'Target', color: '#EF4444', targetCount: '30+' },
  { id: 'drones', slug: 'drones', icon: 'Cpu', color: '#14B8A6', targetCount: '30+' },
];

export const COUNTRIES: Record<string, { uz: string; en: string; ru: string; flag: string }> = {
  UZ: { uz: "O'zbekiston", en: 'Uzbekistan', ru: 'Узбекистан', flag: '🇺🇿' },
  US: { uz: 'AQSh', en: 'United States', ru: 'США', flag: '🇺🇸' },
  RU: { uz: 'Rossiya', en: 'Russia', ru: 'Россия', flag: '🇷🇺' },
  CN: { uz: 'Xitoy', en: 'China', ru: 'Китай', flag: '🇨🇳' },
  TR: { uz: 'Turkiya', en: 'Turkey', ru: 'Турция', flag: '🇹🇷' },
  DE: { uz: 'Germaniya', en: 'Germany', ru: 'Германия', flag: '🇩🇪' },
  FR: { uz: 'Fransiya', en: 'France', ru: 'Франция', flag: '🇫🇷' },
  GB: { uz: 'Buyuk Britaniya', en: 'United Kingdom', ru: 'Великобритания', flag: '🇬🇧' },
  IL: { uz: 'Isroil', en: 'Israel', ru: 'Израиль', flag: '🇮🇱' },
  SE: { uz: 'Shvetsiya', en: 'Sweden', ru: 'Швеция', flag: '🇸🇪' },
  IT: { uz: 'Italiya', en: 'Italy', ru: 'Италия', flag: '🇮🇹' },
  KR: { uz: 'Janubiy Koreya', en: 'South Korea', ru: 'Южная Корея', flag: '🇰🇷' },
  AT: { uz: 'Avstriya', en: 'Austria', ru: 'Австрия', flag: '🇦🇹' },
  BE: { uz: 'Belgiya', en: 'Belgium', ru: 'Бельгия', flag: '🇧🇪' },
  CZ: { uz: 'Chexiya', en: 'Czech Republic', ru: 'Чехия', flag: '🇨🇿' },
  CH: { uz: 'Shveytsariya', en: 'Switzerland', ru: 'Швейцария', flag: '🇨🇭' },
  UA: { uz: 'Ukraina', en: 'Ukraine', ru: 'Украина', flag: '🇺🇦' },
  IR: { uz: 'Eron', en: 'Iran', ru: 'Иран', flag: '🇮🇷' },
  ZA: { uz: 'Janubiy Afrika', en: 'South Africa', ru: 'ЮАР', flag: '🇿🇦' },
  BR: { uz: 'Braziliya', en: 'Brazil', ru: 'Бразилия', flag: '🇧🇷' },
  IN: { uz: 'Hindiston', en: 'India', ru: 'Индия', flag: '🇮🇳' },
  JP: { uz: 'Yaponiya', en: 'Japan', ru: 'Япония', flag: '🇯🇵' },
};
