import { CARBOHYDRATES } from './carbohydrates.ts';
import { LIPIDS } from './lipids.ts';
import { MINERALS } from './minerals.ts';
import { OTHER } from './other.ts';
import { PLANT_COMPOUNDS } from './plantCompounds.ts';
import { PROTEINS } from './proteins.ts';
import type { GuideMap } from './types.ts';
import { VITAMINS } from './vitamins.ts';

/** One guide per tracked nutrient, by name. */
export const NUTRIENT_GUIDES: GuideMap = {
    ...VITAMINS,
    ...MINERALS,
    ...LIPIDS,
    ...CARBOHYDRATES,
    ...PROTEINS,
    ...OTHER,
    ...PLANT_COMPOUNDS
};

export interface FoodSource {
    food: string;
    /** Per 100 g, in the nutrient's unit. Absent where no reliable figure exists. */
    amount: string | undefined;
}

export function parseSources(list = ''): FoodSource[] {
    return list
        .split(';')
        .map(entry => entry.trim())
        .filter(Boolean)
        .map(entry => {
            const [, food, amount] = /^(.*?)(?: ([\d.]+))?$/.exec(entry) ?? [];
            return { food: food ?? entry, amount };
        });
}
