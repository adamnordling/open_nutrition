import type { CategoryKey } from '../types/nutrient.ts';
import type { DietItem } from '../types/state.ts';
import { NUTRIENT_UNITS } from '../config/nutrients.ts';
import { RDA_TARGETS, REFERENCE_TARGETS } from '../config/targets.ts';
import { LIMIT_CATEGORIES, LIMIT_NUTRIENTS, SUMMED_NUTRIENTS } from '../config/categories.ts';
import { FOOD_DATABASE } from '../data/foodDatabase.ts';

/** Totals per category. Each nutrient also has a `<name>_absorbed` entry. */
export type AggregatedNutrients = Record<CategoryKey, Record<string, number>>;

export function getNutrientValue(item: DietItem, category: CategoryKey, nutrient: string): number {
    const values = FOOD_DATABASE[item.foodKey]?.[category];
    const parts = SUMMED_NUTRIENTS[nutrient] ?? [nutrient];
    const baseValue = parts.reduce((sum, part) => sum + (values?.[part] ?? 0), 0);
    return baseValue * (item.amount / 100);
}

export function sumCalories(items: DietItem[]): number {
    return Math.round(items.reduce((total, item) => total + getNutrientValue(item, 'general', 'Calories'), 0));
}

export function calculateAggregate(items: DietItem[]): AggregatedNutrients {
    const totals = {} as AggregatedNutrients;

    for (const category of Object.keys(NUTRIENT_UNITS) as CategoryKey[]) {
        const bucket: Record<string, number> = {};

        for (const compound of Object.keys(NUTRIENT_UNITS[category])) {
            let gross = 0;
            let absorbed = 0;
            for (const item of items) {
                const value = getNutrientValue(item, category, compound);
                gross += value;
                absorbed += value * (FOOD_DATABASE[item.foodKey]?.absorption[compound] ?? 1.0);
            }
            bucket[compound] = gross;
            bucket[`${compound}_absorbed`] = absorbed;
        }

        totals[category] = bucket;
    }

    return totals;
}

/**
 * The amount that counts towards a target. Targets are amounts to eat that already assume typical absorption,
 * so what was absorbed is measured against that: poorly absorbed foods count for less than what was eaten.
 */
export function countedAmount(totals: AggregatedNutrients, category: CategoryKey, name: string): number {
    const typical = NUTRIENT_UNITS[category][name]?.defaultAbsorb ?? 1;
    // Fiber and the like are never absorbed, so eating them is what counts
    if (typical <= 0) return totals[category][name] ?? 0;
    return (totals[category][`${name}_absorbed`] ?? 0) / typical;
}

export function getCategoryProgress(category: CategoryKey, totals: AggregatedNutrients): number | null {
    const average = (targets: Record<string, number>): number | null => {
        let targeted = 0;
        let percentageSum = 0;

        for (const [name, meta] of Object.entries(NUTRIENT_UNITS[category])) {
            const target = targets[name] ?? 0;
            // Limit categories measure against maximums, the others only against goals
            if (meta.isSubheader || target <= 0 || LIMIT_NUTRIENTS.has(name) !== LIMIT_CATEGORIES.has(category))
                continue;

            const value = LIMIT_NUTRIENTS.has(name)
                ? (totals[category][name] ?? 0)
                : countedAmount(totals, category, name);
            percentageSum += Math.min(100, (value / target) * 100);
            targeted++;
        }

        return targeted === 0 ? null : Math.round(percentageSum / targeted);
    };

    return average(RDA_TARGETS[category]) ?? average(REFERENCE_TARGETS[category]);
}
