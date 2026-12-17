import type { CategoryKey } from './nutrient.ts';

export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface DietItem {
    id: number;
    foodKey: string;
    amount: number;
    displayName: string;
}

export interface Meal {
    id: string;
    name: string;
    items: DietItem[];
}

export interface DayData {
    unassigned: DietItem[];
    meals: Meal[];
}

export type WeekData = Record<DayOfWeek, DayData>;

export interface CompareSlot {
    parsed: DietItem | null;
    color: string;
    displayName: string;
}

export interface SavedPlan {
    name: string;
    date: string;
    data: WeekData;
}

export type PanelView = CategoryKey | 'overview';

export interface NutrientRef {
    category: CategoryKey;
    name: string;
}

export type SlotIndex = 0 | 1;

export interface AppState {
    currentDay: DayOfWeek;
    weekData: WeekData;
    selectedMealId: string | null;
    selectedFoodId: number | null;
    hoveredMealId: string | null;
    hoveredFood: DietItem | null;
    view: PanelView;
    selectedNutrient: NutrientRef | null;
    mode: 'diet' | 'compare';
    compareSlots: [CompareSlot, CompareSlot];
}
