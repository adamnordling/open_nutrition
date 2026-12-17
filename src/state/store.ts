import type { CategoryKey } from '../types/nutrient.ts';
import type { AppState, DayData, DayOfWeek, DietItem, WeekData } from '../types/state.ts';
import { leftColumnLayout, rightColumnLayout } from '../config/categories.ts';
import { readActiveWeek, writeActiveWeek } from '../services/storage.ts';

export const DAYS: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const ALL_CATEGORIES: CategoryKey[] = [...leftColumnLayout, ...rightColumnLayout];
export const QUICK_LOG_ID = 'quick_log';

const emptyDay = (): DayData => ({ unassigned: [], meals: [] });

export const emptyWeek = (): WeekData => ({
    Mon: emptyDay(),
    Tue: emptyDay(),
    Wed: emptyDay(),
    Thu: emptyDay(),
    Fri: emptyDay(),
    Sat: emptyDay(),
    Sun: emptyDay()
});

export const state: AppState = {
    currentDay: 'Mon',
    weekData: readActiveWeek() ?? emptyWeek(),
    selectedMealId: null,
    selectedFoodId: null,
    hoveredMealId: null,
    hoveredFood: null,
    allCollapsed: true,
    collapsedCategories: Object.fromEntries(ALL_CATEGORIES.map(c => [c, true])) as Record<CategoryKey, boolean>,
    detailedCategories: {},
    expandedNutrient: null,
    mode: 'diet',
    compareSlots: [
        { parsed: null, color: '#0072b2', displayName: 'Item A' },
        { parsed: null, color: '#e69f00', displayName: 'Item B' }
    ]
};

export function persistActiveWeek(): void {
    writeActiveWeek(state.weekData);
}

export function clearSelection(): void {
    state.selectedMealId = null;
    state.selectedFoodId = null;
}

export function getCurrentDayData(): DayData {
    return state.weekData[state.currentDay];
}

function getAllCurrentDayItems(): DietItem[] {
    const day = getCurrentDayData();
    return [...day.unassigned, ...day.meals.flatMap(m => m.items)];
}

/** What the nutrition panel should show: hover beats lock, lock beats the whole day. */
export function getActiveContext(): { items: DietItem[]; label: string } {
    const day = getCurrentDayData();
    const allItems = getAllCurrentDayItems();

    if (state.hoveredFood) {
        return { items: [state.hoveredFood], label: `Preview: ${state.hoveredFood.displayName}` };
    }

    const lockedFood = allItems.find(i => i.id === state.selectedFoodId);
    if (lockedFood) return { items: [lockedFood], label: `Locked: ${lockedFood.displayName}` };

    const hoveredMeal = day.meals.find(m => m.id === state.hoveredMealId);
    if (hoveredMeal) return { items: hoveredMeal.items, label: `Preview: ${hoveredMeal.name}` };

    if (state.selectedMealId === QUICK_LOG_ID) return { items: day.unassigned, label: 'Locked: Quick Log' };

    const lockedMeal = day.meals.find(m => m.id === state.selectedMealId);
    if (lockedMeal) return { items: lockedMeal.items, label: `Locked: ${lockedMeal.name}` };

    return { items: allItems, label: `${state.currentDay} Summary (${allItems.length} foods)` };
}
