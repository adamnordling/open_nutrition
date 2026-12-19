import type { FoodProfile, SparseFoodProfile } from '../types/food.ts';
import type { CategoryKey } from '../types/nutrient.ts';
import { NUTRIENT_UNITS } from '../config/nutrients.ts';
import { readCustomFoods, writeCustomFoods } from '../services/storage.ts';
import { PROTEIN_FOODS } from './foods/protein/index.ts';
import { CARB_FOODS } from './foods/carbs/index.ts';
import { FAT_FOODS } from './foods/fats/index.ts';
import { FRUIT_FOODS } from './foods/fruits/index.ts';
import { VEGETABLE_FOODS } from './foods/vegetables/index.ts';
import { MUSHROOM_FOODS } from './foods/mushrooms/index.ts';
import { DAIRY_FOODS } from './foods/dairy/index.ts';
import { LEGUME_FOODS } from './foods/legumes/index.ts';
import { SEAFOOD_FOODS } from './foods/seafood/index.ts';
import { OFFAL_FOODS } from './foods/offal/index.ts';
import { GRAIN_FOODS } from './foods/grains/index.ts';
import { SEED_FOODS } from './foods/seeds/index.ts';
import { FERMENT_FOODS } from './foods/ferments/index.ts';
import { OIL_FOODS } from './foods/oils/index.ts';
import { HERB_FOODS } from './foods/herbs/index.ts';
import { SPICE_FOODS } from './foods/spices/index.ts';
import { MEAT_FOODS } from './foods/meat/index.ts';
import { DRINK_FOODS } from './foods/drinks/index.ts';
import { SAUCE_FOODS } from './foods/sauces/index.ts';
import { SUPPLEMENT_FOODS } from './foods/supplements/index.ts';

export function createFood(sparse: SparseFoodProfile): FoodProfile {
    const profile: FoodProfile = {
        id: sparse.id,
        displayName: sparse.displayName,
        aliases: sparse.aliases ?? [sparse.id],
        insights: sparse.insights ?? null,
        absorption: {},
        general: {},
        organic_acids: {},
        carbohydrates: {},
        lipids: {},
        proteins_and_aminos: {},
        biogenic_amines: {},
        nucleic_acids_and_purines: {},
        vitamins: {},
        minerals: {},
        cellular_bioactives: {},
        myconutrients_and_adaptogens: {},
        bioactive_enzymes: {},
        antinutrients: {},
        antioxidants: {},
        contaminants: {}
    };

    const categories = Object.keys(NUTRIENT_UNITS) as CategoryKey[];

    for (const category of categories) {
        const compounds = NUTRIENT_UNITS[category];
        for (const [name, meta] of Object.entries(compounds)) {
            if (meta.isSubheader) continue;

            const categoryData = sparse[category];
            profile[category][name] = categoryData?.[name] ?? 0;

            const customRate = sparse.absorption?.[name];
            profile.absorption[name] = customRate !== undefined ? customRate : (meta.defaultAbsorb ?? 1.0);
        }
    }

    return profile;
}

export const FOOD_DATABASE: Record<string, FoodProfile> = {
    ...Object.fromEntries(
        [
            ...OIL_FOODS,
            ...HERB_FOODS,
            ...SPICE_FOODS,
            ...SAUCE_FOODS,
            ...FERMENT_FOODS,
            ...GRAIN_FOODS,
            ...SEED_FOODS,
            ...OFFAL_FOODS,
            ...SEAFOOD_FOODS,
            ...LEGUME_FOODS,
            ...MEAT_FOODS,
            ...PROTEIN_FOODS,
            ...CARB_FOODS,
            ...FAT_FOODS,
            ...FRUIT_FOODS,
            ...VEGETABLE_FOODS,
            ...MUSHROOM_FOODS,
            ...DAIRY_FOODS,
            ...DRINK_FOODS,
            ...SUPPLEMENT_FOODS
        ].map(food => [food.id, createFood(food)])
    )
};

/** Registers an imported food and stores it, so logged items still resolve after a reload. */
export function addCustomFood(food: FoodProfile): void {
    FOOD_DATABASE[food.id] = food;
    writeCustomFoods({ ...readCustomFoods(), [food.id]: food });
}

/** Fills in nutrients added or renamed since the food was stored. */
function upgradeFood(stored: FoodProfile): FoodProfile {
    const base = createFood({ id: stored.id, displayName: stored.displayName });
    const food: FoodProfile = { ...base, ...stored, absorption: { ...base.absorption, ...stored.absorption } };
    for (const category of Object.keys(NUTRIENT_UNITS) as CategoryKey[]) {
        food[category] = { ...base[category], ...(stored as Partial<FoodProfile>)[category] };
    }

    const inositol = food.cellular_bioactives['Inositol (B8)'];
    if (inositol !== undefined) food.cellular_bioactives['Inositol'] = inositol;
    return food;
}

for (const [key, stored] of Object.entries(readCustomFoods())) {
    FOOD_DATABASE[key] = upgradeFood(stored);
}
