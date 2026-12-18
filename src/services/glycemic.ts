import type { DietItem } from '../types/state.ts';
import { DEFAULT_GLYCEMIC_INDEX, GLYCEMIC_INDEX } from '../config/glycemic.ts';
import { FOOD_DATABASE } from '../data/foodDatabase.ts';

/** Glycemic load of what was eaten: each food's index times its digestible carbohydrate, divided by 100. */
export function glycemicLoad(items: DietItem[]): number {
    return items.reduce((total, item) => {
        const food = FOOD_DATABASE[item.foodKey];
        if (!food) return total;
        const fiber = (food.carbohydrates['Soluble Fiber'] ?? 0) + (food.carbohydrates['Insoluble Fiber'] ?? 0);
        const available = Math.max(0, (food.carbohydrates['Total Carbohydrates'] ?? 0) - fiber);
        const index = GLYCEMIC_INDEX[item.foodKey] ?? DEFAULT_GLYCEMIC_INDEX;
        return total + (index * available * (item.amount / 100)) / 100;
    }, 0);
}
