// ===== Category and Equipment Types =====

export type CategoryType =
  | 'firearms'
  | 'aircraft'
  | 'tanks'
  | 'helicopters'
  | 'radar'
  | 'air-defense'
  | 'drones';

export type SubcategoryType =
  | 'assault_rifle'
  | 'sniper_rifle'
  | 'pistol'
  | 'submachine_gun'
  | 'machine_gun'
  | 'shotgun'
  | 'grenade_launcher'
  | 'mbt'
  | 'ifv'
  | 'apc'
  | 'armored_car'
  | 'fighter_4gen'
  | 'fighter_5gen'
  | 'interceptor'
  | 'attack_helicopter'
  | 'transport_helicopter'
  | 'recon_helicopter'
  | 'early_warning_radar'
  | 'tactical_radar'
  | 'ew_system'
  | 'long_range_sam'
  | 'medium_range_sam'
  | 'short_range_sam'
  | 'ucav_strike'
  | 'recon_drone'
  | 'kamikaze_drone';

export interface Equipment {
  id: string;
  slug: string;
  category: CategoryType;
  subcategory: SubcategoryType;
  officialName: string;
  manufacturer: string;
  countryCode: string; // ISO 2-letter: US, RU, UZ, CN, TR, DE, FR, etc.
  yearIntroduced: number;
  status: 'active' | 'retired' | 'prototype';
  generation?: string; // e.g., "5th Generation", "Gen 4++"
  imageUrl: string; // leave empty to load the lead photo of `wikiTitle`
  wikiTitle?: string; // English Wikipedia article title used to find the photo
  galleryImages: string[];
  has3DModel: boolean;
  model3DId?: string;
  specifications: Record<string, string | number>;
  translations: {
    uz: EquipmentTranslation;
    en: EquipmentTranslation;
    ru: EquipmentTranslation;
  };
  components?: EquipmentComponent[];
  relatedEquipmentIds?: string[];
  sources?: string[];
}

export interface EquipmentTranslation {
  name: string;
  description: string;
  history: string;
  technicalOverview: string;
}

export interface EquipmentComponent {
  id: string;
  name: {
    uz: string;
    en: string;
    ru: string;
  };
  description: {
    uz: string;
    en: string;
    ru: string;
  };
  position3D?: [number, number, number];
}

export interface CategoryInfo {
  id: CategoryType;
  slug: string;
  icon: string;
  color: string;
  targetCount: string;
}

// ===== 3D Model & Assembly Types =====

export interface Annotation3D {
  id: string;
  title: { uz: string; en: string; ru: string };
  description: { uz: string; en: string; ru: string };
  position: [number, number, number];
}

export interface SafeAssemblyPart {
  id: string;
  name: { uz: string; en: string; ru: string };
  orderIndex: number;
  targetPosition: [number, number, number];
  currentPosition?: [number, number, number];
  isAttached: boolean;
  color: string;
  shapeType: 'cylinder' | 'box' | 'tube' | 'cone' | 'bracket';
  size: [number, number, number];
}

// ===== Education Center Types =====

export interface EducationalLesson {
  id: string;
  slug: string;
  category: 'chqbt' | 'tactics' | 'ballistics' | 'engineering' | 'safety';
  durationMinutes: number;
  difficulty: 'easy' | 'medium' | 'hard';
  imageUrl: string;
  title: { uz: string; en: string; ru: string };
  summary: { uz: string; en: string; ru: string };
  content: { uz: string; en: string; ru: string };
  objectives: { uz: string[]; en: string[]; ru: string[] };
}

export interface MilitaryTerm {
  id: string;
  letter: string;
  term: { uz: string; en: string; ru: string };
  definition: { uz: string; en: string; ru: string };
  category: string;
}

// ===== Quiz Center Types =====

export interface QuizQuestion {
  id: string;
  topic: CategoryType | 'chqbt' | 'general';
  difficulty: 'easy' | 'medium' | 'hard';
  imageUrl?: string;
  question: { uz: string; en: string; ru: string };
  options: {
    uz: string[];
    en: string[];
    ru: string[];
  };
  correctAnswerIndex: number;
  explanation: { uz: string; en: string; ru: string };
}
