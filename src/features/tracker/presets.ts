import type { DietItem, Meal } from '../../types/state.ts';
import type { Preferences } from '../../types/preferences.ts';
import type { MealSlot } from '../../config/planner.ts';
import { FOOD_DATABASE } from '../../data/foodDatabase.ts';
import { planDay, type PlannedItem } from '../../services/dietPlanner.ts';
import { loadPreferences } from '../../services/preferences.ts';
import { readPresetBudget, writePresetBudget } from '../../services/storage.ts';
import { BUDGET_OPTIONS } from '../../config/prices.ts';
import { clearSelection, getCurrentDayData, persistActiveWeek } from '../../state/store.ts';
import { renderAll } from '../../app/render.ts';
import { showToast } from '../../ui/toast.ts';
import { byId, onClick } from '../../utils/dom.ts';

/** Water is drunk through the day, not at one meal. */
const SPREAD_ACROSS_MEALS = new Set(['tap_water', 'mineral_water']);

const SLOT_NAMES: Record<MealSlot, string> = {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    snack: 'Snack',
    dinner: 'Dinner'
};

/** The meals of a day: how many the user eats, trimmed when they fast. */
function mealSlots(prefs: Preferences): MealSlot[][] {
    const count = 4;
    const fasting = prefs['fasting'];
    const meals =
        fasting === 'omad'
            ? 1
            : fasting === '18_6'
              ? Math.min(count, 2)
              : fasting === '16_8'
                ? Math.min(count, 3)
                : count;
    const layouts: MealSlot[][][] = [
        [['breakfast', 'lunch', 'snack', 'dinner']],
        [
            ['breakfast', 'lunch'],
            ['snack', 'dinner']
        ],
        [['breakfast'], ['lunch'], ['snack', 'dinner']],
        [['breakfast'], ['lunch'], ['snack'], ['dinner']],
        [['breakfast'], ['snack'], ['lunch'], ['snack'], ['dinner']]
    ];
    return layouts[Math.min(Math.max(meals, 1), 5) - 1] ?? [];
}

function toMeals(items: PlannedItem[], layout: MealSlot[][]): Meal[] {
    const stamp = Date.now();
    const meals: Meal[] = layout.map((slots, i) => ({
        id: `meal_${stamp}_${i}`,
        name: slots.length === 1 && slots[0] ? SLOT_NAMES[slots[0]] : `Meal ${i + 1}`,
        items: []
    }));
    // Five meals have two snacks, which share the snack foods in turn
    let snackTurn = 0;

    for (const item of items) {
        const food = FOOD_DATABASE[item.foodKey];
        if (!food) continue;
        if (SPREAD_ACROSS_MEALS.has(item.foodKey)) {
            const share = Math.max(5, Math.round(item.grams / meals.length / 5) * 5);
            meals.forEach(meal => {
                meal.items.push({
                    id: Date.now() + Math.random(),
                    foodKey: item.foodKey,
                    amount: share,
                    displayName: food.displayName
                });
            });
            continue;
        }
        const homes = layout.flatMap((slots, i) => (slots.includes(item.slot) ? [i] : []));
        const home = item.slot === 'snack' && homes.length > 1 ? homes[snackTurn++ % homes.length] : homes[0];
        const target = meals[home ?? meals.length - 1];
        const entry: DietItem = {
            id: Date.now() + Math.random(),
            foodKey: item.foodKey,
            amount: item.grams,
            displayName: food.displayName
        };
        target?.items.push(entry);
    }
    return meals.filter(meal => meal.items.length > 0);
}

function buildBestDay(): void {
    const day = getCurrentDayData();
    const filled = day.unassigned.length > 0 || day.meals.length > 0;
    if (filled && !confirm('Replace what is logged for this day with the preset?')) return;

    const { preferences } = loadPreferences();
    const plan = planDay(preferences, readPresetBudget());
    if (plan.items.length === 0) {
        showToast('No foods fit your preferences.');
        return;
    }

    day.unassigned = [];
    day.meals = toMeals(plan.items, mealSlots(preferences));
    clearSelection();
    persistActiveWeek();
    renderAll();

    const short = plan.short.map(s => `${s.name} ${s.percent}%`).join(', ');
    const cost = Math.round(plan.costPerDay);
    showToast(
        `Built ${plan.kcal} of ${plan.kcalTarget} kcal for about ${cost} kr a day (${Math.round(cost * 30).toLocaleString('sv-SE')} kr a month). ` +
            `${plan.goalsMet} of ${plan.goalsTotal} key targets met.` +
            (short ? ` Short: ${short}.` : '') +
            (plan.suggested.length > 0
                ? ` Supplements that could help (allowed in Preferences): ${plan.suggested.join(', ')}.`
                : ''),
        9000
    );
}

export function initPresets(): void {
    const select = byId('preset-budget-select');
    if (select instanceof HTMLSelectElement) {
        select.innerHTML = BUDGET_OPTIONS.map(([value, label]) => `<option value="${value}">${label}</option>`).join(
            ''
        );
        select.value = String(readPresetBudget() ?? 'none');
        select.addEventListener('change', () => {
            writePresetBudget(Number(select.value) || null);
        });
    }
    onClick('preset-best-day-btn', buildBestDay);
}
