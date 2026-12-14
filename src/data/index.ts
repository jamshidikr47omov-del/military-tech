import { Equipment, CategoryType } from '@/types';
import { firearmsData } from './firearms';
import { aircraftData } from './aircraft';
import { tanksData } from './tanks';
import { helicoptersData } from './helicopters';
import { radarData } from './radar';
import { airDefenseData } from './airDefense';
import { dronesData } from './drones';

export * from './firearms';
export * from './aircraft';
export * from './tanks';
export * from './helicopters';
export * from './radar';
export * from './airDefense';
export * from './drones';
export * from './uzbekistan';
export * from './education';
export * from './quizzes';

export const allEquipment: Equipment[] = [
  ...firearmsData,
  ...aircraftData,
  ...tanksData,
  ...helicoptersData,
  ...radarData,
  ...airDefenseData,
  ...dronesData,
];

export function getEquipmentByCategory(category: CategoryType): Equipment[] {
  return allEquipment.filter((item) => item.category === category);
}

export function getEquipmentBySlug(slug: string): Equipment | undefined {
  return allEquipment.find((item) => item.slug === slug || item.id === slug);
}

export function getRelatedEquipment(current: Equipment, limit = 4): Equipment[] {
  return allEquipment
    .filter((item) => item.id !== current.id && item.category === current.category)
    .slice(0, limit);
}
