// Warnings and tips from the user's preferences, checked against what is logged.
import type { CategoryKey } from '../types/nutrient.ts';
import type { Preferences } from '../types/preferences.ts';
import type { DietItem } from '../types/state.ts';
import {
    ALLERGEN_FOODS,
    ANIMAL,
    AVOID_FOODS,
    BEEF_FOODS,
    DAIRY_FOODS_SET,
    FLESH,
    FODMAP_FOODS,
    GLUTEN_FOODS,
    HIGH_PURINE_FOODS,
    MEAT_AND_POULTRY,
    NOT_PALEO,
    PORK_FOODS,
    REFINED_CARBS,
    SHELLFISH_FOODS,
    IMMUNE_STIMULATING,
    NEUTRAL_DRINKS,
    SUPPLEMENTS
} from '../config/foodTags.ts';
import { PREFERENCE_FIELDS } from '../config/preferences.ts';
import { RDA_TARGETS } from '../config/targets.ts';
import { FOOD_DATABASE } from '../data/foodDatabase.ts';
import { countedAmount, type AggregatedNutrients } from './nutrition.ts';
import { escapeHtml } from '../utils/html.ts';

export interface PreferenceNote {
    kind: 'conflict' | 'warning' | 'tip';
    title: string;
    /** May contain escaped food names, so it is safe to place in innerHTML. */
    text: string;
}

/** Share of the target under which a nutrient counts as low for a condition. */
const LOW = 0.7;

const optionLabel = (fieldId: string, value: string): string =>
    PREFERENCE_FIELDS.find(f => f.id === fieldId)?.options.find(o => o.value === value)?.label ?? value;

const chosen = (prefs: Preferences, field: string): string[] => {
    const value = prefs[field];
    return Array.isArray(value) ? value : [];
};

interface Logged {
    key: string;
    name: string;
}

/** Logged foods by database key. Composite products count as their ingredients. */
function loggedFoods(items: DietItem[]): Logged[] {
    return items.flatMap(item => {
        const parts = FOOD_DATABASE[item.foodKey]?.components?.flatMap(c => (c.foodKey ? [c.foodKey] : []));
        const keys = parts?.length ? parts : [item.foodKey];
        return keys.map(key => ({ key, name: item.displayName }));
    });
}

const namesIn = (foods: Logged[], set: ReadonlySet<string>): string =>
    [...new Set(foods.filter(f => set.has(f.key)).map(f => escapeHtml(f.name)))].join(', ');

const value = (totals: AggregatedNutrients, category: CategoryKey, name: string): number => totals[category][name] ?? 0;

const share = (totals: AggregatedNutrients, category: CategoryKey, name: string): number => {
    const target = RDA_TARGETS[category][name] ?? 0;
    return target > 0 ? countedAmount(totals, category, name) / target : 1;
};

function foodConflicts(prefs: Preferences, foods: Logged[]): PreferenceNote[] {
    const notes: PreferenceNote[] = [];
    const flag = (title: string, set: ReadonlySet<string>, text: string): void => {
        const names = namesIn(foods, set);
        if (names) notes.push({ kind: 'conflict', title, text: `${text} ${names}.` });
    };

    for (const a of chosen(prefs, 'allergies')) {
        flag(`Allergy: ${optionLabel('allergies', a)}`, ALLERGEN_FOODS[a] ?? new Set(), 'Contains it:');
    }

    const diet = prefs['diet'];
    if (diet === 'vegan') flag('Not vegan', ANIMAL, 'Animal products:');
    if (diet === 'vegetarian') flag('Not vegetarian', FLESH, 'Meat or fish:');
    if (diet === 'pescatarian') flag('Not pescatarian', MEAT_AND_POULTRY, 'Meat or poultry:');
    if (diet === 'paleo') flag('Not paleo', NOT_PALEO, 'Grains, legumes, dairy or refined oil:');
    if (diet === 'carnivore') {
        const plants = new Set(
            foods
                .filter(f => !ANIMAL.has(f.key) && !SUPPLEMENTS.has(f.key) && !NEUTRAL_DRINKS.has(f.key))
                .map(f => f.key)
        );
        flag('Not carnivore', plants, 'Plant foods:');
    }

    if (chosen(prefs, 'autoimmune').length > 0) {
        flag('Immune-stimulating supplement', IMMUNE_STIMULATING, 'Can aggravate autoimmune conditions:');
    }

    const religious = chosen(prefs, 'religious');
    if (religious.includes('halal') || religious.includes('noPork') || religious.includes('kosher')) {
        flag('Contains pork', PORK_FOODS, 'Pork:');
    }
    if (religious.includes('noBeef')) flag('Contains beef', BEEF_FOODS, 'Beef:');
    if (religious.includes('kosher')) {
        flag('Not kosher: shellfish', SHELLFISH_FOODS, 'Shellfish or molluscs:');
        if (namesIn(foods, MEAT_AND_POULTRY) && namesIn(foods, DAIRY_FOODS_SET)) {
            notes.push({
                kind: 'conflict',
                title: 'Not kosher: meat with dairy',
                text: `Meat (${namesIn(foods, MEAT_AND_POULTRY)}) and dairy (${namesIn(foods, DAIRY_FOODS_SET)}) are logged on the same day; kosher keeps them in separate meals.`
            });
        }
    }

    for (const a of chosen(prefs, 'avoid')) {
        flag(`You avoid: ${optionLabel('avoid', a)}`, AVOID_FOODS[a] ?? new Set(), 'Logged:');
    }

    const intolerances = chosen(prefs, 'intolerances');
    if (intolerances.includes('gluten') || chosen(prefs, 'autoimmune').includes('celiac')) {
        const celiac = chosen(prefs, 'autoimmune').includes('celiac');
        flag(
            celiac ? 'Contains gluten (celiac disease)' : 'Contains gluten',
            GLUTEN_FOODS,
            celiac ? 'Even traces matter; oats are only safe if certified gluten-free:' : 'Gluten sources:'
        );
    }
    if (intolerances.includes('fodmap') || chosen(prefs, 'conditions').includes('ibs')) {
        flag('High in FODMAPs', FODMAP_FOODS, 'Can trigger gut symptoms:');
    }
    if (intolerances.includes('sulphites'))
        flag('Contains sulphites', ALLERGEN_FOODS['sulphites'] ?? new Set(), 'Dried fruit:');
    if (chosen(prefs, 'conditions').includes('gout')) {
        flag('High-purine foods (gout)', HIGH_PURINE_FOODS, 'Raise uric acid:');
    }
    const diabetes =
        chosen(prefs, 'conditions').includes('type2Diabetes') || chosen(prefs, 'autoimmune').includes('type1Diabetes');
    if (diabetes) flag('Refined carbohydrates (diabetes)', REFINED_CARBS, 'Spike blood sugar fast:');

    return notes;
}

interface NutrientRule {
    when: (prefs: Preferences) => boolean;
    category: CategoryKey;
    nutrient: string;
    kind: 'warning' | 'tip';
    /** Triggers above this amount per day, in the nutrient's unit. */
    over?: number;
    /** Triggers below this share of the target. */
    under?: number;
    title: string;
    text: string;
}

const has =
    (field: string, v: string) =>
    (prefs: Preferences): boolean =>
        chosen(prefs, field).includes(v);
const diet =
    (v: string) =>
    (prefs: Preferences): boolean =>
        prefs['diet'] === v;

const RULES: NutrientRule[] = [
    {
        when: has('conditions', 'gout'),
        category: 'nucleic_acids_and_purines',
        nutrient: 'Total Purines',
        kind: 'warning',
        over: 400,
        title: 'Purines high (gout)',
        text: 'Above about 400 mg a day. Cut organ meat, anchovies, sardines and beer first; dairy and vitamin C help.'
    },
    {
        when: has('conditions', 'highBloodPressure'),
        category: 'minerals',
        nutrient: 'Sodium',
        kind: 'warning',
        over: 1500,
        title: 'Sodium high (blood pressure)',
        text: 'Aim under 1 500 mg. Salt, cured meat, cheese, soy sauce and sauces add most of it.'
    },
    {
        when: has('conditions', 'highBloodPressure'),
        category: 'minerals',
        nutrient: 'Potassium',
        kind: 'tip',
        under: LOW,
        title: 'More potassium helps blood pressure',
        text: 'Beans, spinach, potato, banana and avocado offset sodium.'
    },
    {
        when: has('conditions', 'highCholesterol'),
        category: 'lipids',
        nutrient: 'Saturated Fat',
        kind: 'warning',
        over: 13,
        title: 'Saturated fat high (cholesterol)',
        text: 'Swap butter, fatty meat and cheese for olive oil, nuts and fish.'
    },
    {
        when: has('conditions', 'highCholesterol'),
        category: 'carbohydrates',
        nutrient: 'Soluble Fiber',
        kind: 'tip',
        under: LOW,
        title: 'Soluble fiber lowers LDL',
        text: 'Oats, barley, beans, apples and chia seeds.'
    },
    {
        when: has('conditions', 'type2Diabetes'),
        category: 'carbohydrates',
        nutrient: 'Added Sugars',
        kind: 'warning',
        over: 25,
        title: 'Added sugar high (diabetes)',
        text: 'Keep under 25 g and pair carbohydrates with protein, fat and fiber.'
    },
    {
        when: has('autoimmune', 'type1Diabetes'),
        category: 'carbohydrates',
        nutrient: 'Added Sugars',
        kind: 'warning',
        over: 25,
        title: 'Added sugar high (type 1 diabetes)',
        text: 'Large sugar loads make insulin dosing harder; spread carbohydrates evenly.'
    },
    {
        when: has('conditions', 'kidneyDisease'),
        category: 'minerals',
        nutrient: 'Potassium',
        kind: 'warning',
        over: 2500,
        title: 'Potassium high (kidney disease)',
        text: 'Often restricted; ask your care team for your limit.'
    },
    {
        when: has('conditions', 'kidneyDisease'),
        category: 'minerals',
        nutrient: 'Phosphorus',
        kind: 'warning',
        over: 1000,
        title: 'Phosphorus high (kidney disease)',
        text: 'Dairy, nuts, legumes and cola are the big sources.'
    },
    {
        when: has('conditions', 'kidneyDisease'),
        category: 'minerals',
        nutrient: 'Sodium',
        kind: 'warning',
        over: 1500,
        title: 'Sodium high (kidney disease)',
        text: 'Salt raises blood pressure, which strains the kidneys.'
    },
    {
        when: has('conditions', 'fattyLiver'),
        category: 'carbohydrates',
        nutrient: 'Added Sugars',
        kind: 'warning',
        over: 25,
        title: 'Added sugar high (fatty liver)',
        text: 'Fructose is turned into liver fat; cut sugary drinks first.'
    },
    {
        when: has('conditions', 'fattyLiver'),
        category: 'general',
        nutrient: 'Alcohol',
        kind: 'warning',
        over: 0,
        title: 'Alcohol logged (fatty liver)',
        text: 'Alcohol adds to liver fat; the safest amount is none.'
    },
    {
        when: has('conditions', 'pcos'),
        category: 'carbohydrates',
        nutrient: 'Added Sugars',
        kind: 'warning',
        over: 25,
        title: 'Added sugar high (PCOS)',
        text: 'Blood sugar swings worsen insulin resistance; favour fiber-rich carbohydrates.'
    },
    {
        when: has('conditions', 'anemia'),
        category: 'minerals',
        nutrient: 'Iron',
        kind: 'tip',
        under: LOW,
        title: 'Iron is low (anemia)',
        text: 'Red meat, liver, shellfish, lentils and spinach; eat vitamin C with plant iron.'
    },
    {
        when: has('conditions', 'anemia'),
        category: 'general',
        nutrient: 'Caffeine',
        kind: 'warning',
        over: 0,
        title: 'Coffee and tea block iron',
        text: 'Drink them an hour away from iron-rich meals.'
    },
    {
        when: has('conditions', 'osteoporosis'),
        category: 'minerals',
        nutrient: 'Calcium',
        kind: 'tip',
        under: LOW,
        title: 'Calcium is low (osteoporosis)',
        text: 'Dairy, sardines with bones, kale, tofu set with calcium.'
    },
    {
        when: has('conditions', 'osteoporosis'),
        category: 'vitamins',
        nutrient: 'Vitamin D Total',
        kind: 'tip',
        under: LOW,
        title: 'Vitamin D is low (osteoporosis)',
        text: 'Oily fish, egg yolk and sun; calcium works poorly without it.'
    },
    {
        when: has('conditions', 'osteoporosis'),
        category: 'minerals',
        nutrient: 'Sodium',
        kind: 'warning',
        over: 2300,
        title: 'Sodium high (osteoporosis)',
        text: 'Salt makes you lose calcium in your urine.'
    },
    {
        when: has('autoimmune', 'hashimoto'),
        category: 'minerals',
        nutrient: 'Selenium',
        kind: 'tip',
        under: LOW,
        title: 'Selenium is low (Hashimoto)',
        text: 'Brazil nuts, fish and eggs support thyroid enzymes.'
    },
    {
        when: has('autoimmune', 'hashimoto'),
        category: 'minerals',
        nutrient: 'Iodine',
        kind: 'warning',
        over: 600,
        title: 'Iodine very high (Hashimoto)',
        text: 'Too much iodine can flare thyroid autoimmunity.'
    },
    {
        when: has('autoimmune', 'graves'),
        category: 'minerals',
        nutrient: 'Iodine',
        kind: 'warning',
        over: 300,
        title: 'Iodine high (Graves)',
        text: 'Excess iodine can worsen an overactive thyroid; limit seaweed and iodised supplements.'
    },
    {
        when: has('autoimmune', 'rheumatoid'),
        category: 'lipids',
        nutrient: 'EPA',
        kind: 'tip',
        under: LOW,
        title: 'Omega-3 is low (rheumatoid arthritis)',
        text: 'Oily fish two to three times a week calms joint inflammation.'
    },
    {
        when: has('autoimmune', 'ms'),
        category: 'vitamins',
        nutrient: 'Vitamin D Total',
        kind: 'tip',
        under: LOW,
        title: 'Vitamin D is low (MS)',
        text: 'Low vitamin D is linked to MS activity; oily fish, egg yolk, sun or a supplement.'
    },
    {
        when: has('autoimmune', 'lupus'),
        category: 'vitamins',
        nutrient: 'Vitamin D Total',
        kind: 'tip',
        under: LOW,
        title: 'Vitamin D is low (lupus)',
        text: 'Sun avoidance is common with lupus, so diet or a supplement matters more.'
    },
    {
        when: has('autoimmune', 'psoriasis'),
        category: 'general',
        nutrient: 'Alcohol',
        kind: 'warning',
        over: 0,
        title: 'Alcohol logged (psoriasis)',
        text: 'Alcohol is a known trigger for flares.'
    },
    {
        when: has('autoimmune', 'ibd'),
        category: 'general',
        nutrient: 'Alcohol',
        kind: 'warning',
        over: 0,
        title: 'Alcohol logged (IBD)',
        text: 'Alcohol can irritate the gut during flares.'
    },
    {
        when: has('autoimmune', 'sjogren'),
        category: 'general',
        nutrient: 'Water',
        kind: 'tip',
        under: LOW,
        title: 'Drink more (Sjögren)',
        text: 'Frequent sips help dry mouth; avoid caffeine and alcohol, which dry it more.'
    },
    {
        when: has('intolerances', 'lactose'),
        category: 'carbohydrates',
        nutrient: 'Lactose',
        kind: 'warning',
        over: 5,
        title: 'Lactose high',
        text: 'More than about 5 g at once triggers symptoms for many; hard cheese, butter and ghee have almost none.'
    },
    {
        when: has('intolerances', 'fructose'),
        category: 'carbohydrates',
        nutrient: 'Fructose',
        kind: 'warning',
        over: 25,
        title: 'Fructose high',
        text: 'Fruit juice, dried fruit, honey and apples are the main sources.'
    },
    {
        when: has('intolerances', 'histamine'),
        category: 'biogenic_amines',
        nutrient: 'Histamine',
        kind: 'warning',
        over: 50,
        title: 'Histamine high',
        text: 'Aged cheese, fermented food, cured meat and old fish carry the most; fresh food is safer.'
    },
    {
        when: has('intolerances', 'caffeine'),
        category: 'general',
        nutrient: 'Caffeine',
        kind: 'warning',
        over: 0,
        title: 'Caffeine logged',
        text: 'You flagged caffeine as an intolerance; coffee, tea and chocolate contain it.'
    },
    {
        when: has('avoid', 'caffeine'),
        category: 'general',
        nutrient: 'Caffeine',
        kind: 'warning',
        over: 0,
        title: 'Caffeine logged',
        text: 'You avoid caffeine; coffee, tea and chocolate contain it.'
    },
    {
        when: has('avoid', 'addedSugar'),
        category: 'carbohydrates',
        nutrient: 'Added Sugars',
        kind: 'warning',
        over: 0,
        title: 'Added sugar logged',
        text: 'You avoid added sugar.'
    },
    {
        when: (p: Preferences) => p['alcohol'] === 'never',
        category: 'general',
        nutrient: 'Alcohol',
        kind: 'warning',
        over: 0,
        title: 'Alcohol logged',
        text: 'You said you never drink alcohol.'
    },
    {
        when: (p: Preferences) => p['alcohol'] === 'regular',
        category: 'vitamins',
        nutrient: 'Vitamin B1 (Thiamine)',
        kind: 'tip',
        under: LOW,
        title: 'Thiamine is low (regular alcohol)',
        text: 'Alcohol blocks thiamine absorption and uses it up; pork, legumes and whole grains help.'
    },
    {
        when: (p: Preferences) => p['alcohol'] === 'regular',
        category: 'vitamins',
        nutrient: 'Vitamin B9 (Folate DFE)',
        kind: 'tip',
        under: LOW,
        title: 'Folate is low (regular alcohol)',
        text: 'Alcohol depletes folate; leafy greens, legumes and liver replace it.'
    },
    {
        when: (p: Preferences) => p['alcohol'] === 'regular',
        category: 'minerals',
        nutrient: 'Magnesium',
        kind: 'tip',
        under: LOW,
        title: 'Magnesium is low (regular alcohol)',
        text: 'Alcohol makes you lose magnesium in your urine.'
    },
    {
        when: (p: Preferences) => p['alcohol'] === 'regular',
        category: 'minerals',
        nutrient: 'Zinc',
        kind: 'tip',
        under: LOW,
        title: 'Zinc is low (regular alcohol)',
        text: 'Alcohol raises zinc loss; shellfish, red meat and pumpkin seeds replace it.'
    },
    {
        when: diet('keto'),
        category: 'carbohydrates',
        nutrient: 'Total Carbohydrates',
        kind: 'warning',
        over: 50,
        title: 'Too many carbs for keto',
        text: 'Keto usually means under 50 g total (about 20–30 g net). Fat and protein should fill the gap.'
    },
    {
        when: diet('keto'),
        category: 'minerals',
        nutrient: 'Magnesium',
        kind: 'tip',
        under: LOW,
        title: 'Magnesium is low on keto',
        text: 'Leafy greens, nuts and seeds; low-carb diets also flush minerals out.'
    },
    {
        when: diet('keto'),
        category: 'minerals',
        nutrient: 'Potassium',
        kind: 'tip',
        under: LOW,
        title: 'Potassium is low on keto',
        text: 'Avocado, spinach and salmon; lack of it causes the "keto flu".'
    },
    {
        when: diet('carnivore'),
        category: 'vitamins',
        nutrient: 'Vitamin C',
        kind: 'tip',
        under: 0.3,
        title: 'Vitamin C is low on carnivore',
        text: 'Fresh liver, oysters and fish roe have some; needs are lower without carbohydrates.'
    },
    {
        when: diet('carnivore'),
        category: 'minerals',
        nutrient: 'Magnesium',
        kind: 'tip',
        under: LOW,
        title: 'Magnesium is low on carnivore',
        text: 'Fish, shellfish and bone-in meat help; mineral water adds more.'
    },
    {
        when: diet('mediterranean'),
        category: 'lipids',
        nutrient: 'Saturated Fat',
        kind: 'warning',
        over: 20,
        title: 'Saturated fat high',
        text: 'The Mediterranean pattern leans on olive oil, fish, legumes and vegetables instead of butter and red meat.'
    },
    {
        when: diet('vegan'),
        category: 'vitamins',
        nutrient: 'Vitamin B12',
        kind: 'tip',
        under: LOW,
        title: 'B12 is missing (vegan)',
        text: 'Plants do not supply it reliably. Use fortified food (nutritional yeast, plant milk) or log the Vitamin B12 supplement.'
    },
    {
        when: diet('vegan'),
        category: 'minerals',
        nutrient: 'Iodine',
        kind: 'tip',
        under: LOW,
        title: 'Iodine is low (vegan)',
        text: 'Iodised salt or seaweed in small amounts.'
    },
    {
        when: diet('vegan'),
        category: 'lipids',
        nutrient: 'DHA',
        kind: 'tip',
        under: LOW,
        title: 'DHA is low (vegan)',
        text: 'Algae oil is the only plant source of DHA and EPA.'
    },
    {
        when: diet('vegan'),
        category: 'minerals',
        nutrient: 'Calcium',
        kind: 'tip',
        under: LOW,
        title: 'Calcium is low (vegan)',
        text: 'Fortified plant milk, tofu set with calcium, kale and sesame.'
    },
    {
        when: diet('vegan'),
        category: 'minerals',
        nutrient: 'Zinc',
        kind: 'tip',
        under: LOW,
        title: 'Zinc is low (vegan)',
        text: 'Pumpkin seeds, legumes and whole grains; soaking improves absorption.'
    },
    {
        when: diet('vegetarian'),
        category: 'vitamins',
        nutrient: 'Vitamin B12',
        kind: 'tip',
        under: LOW,
        title: 'B12 is low (vegetarian)',
        text: 'Eggs, dairy and fortified food; check levels yearly.'
    },
    {
        when: diet('pescatarian'),
        category: 'minerals',
        nutrient: 'Iron',
        kind: 'tip',
        under: LOW,
        title: 'Iron is low',
        text: 'Shellfish, sardines and legumes with vitamin C.'
    }
];

function nutrientNotes(prefs: Preferences, totals: AggregatedNutrients): PreferenceNote[] {
    const supplementsOk = prefs['supplements'] !== 'food';
    return RULES.flatMap(rule => {
        if (!rule.when(prefs)) return [];
        const triggered =
            rule.over !== undefined
                ? value(totals, rule.category, rule.nutrient) > rule.over
                : share(totals, rule.category, rule.nutrient) < (rule.under ?? 0);
        if (!triggered) return [];

        let text = rule.text;
        if (rule.kind === 'tip' && !supplementsOk && prefs['diet'] === 'vegan' && rule.nutrient === 'Vitamin B12') {
            text =
                'You chose food only, but vegan food will not reach the B12 target without fortified products. Allow supplements in your preferences to include one.';
        }
        return [{ kind: rule.kind, title: rule.title, text }];
    });
}

/** Everything the preferences say about what is logged today. */
export function preferenceNotes(prefs: Preferences, items: DietItem[], totals: AggregatedNutrients): PreferenceNote[] {
    return [...foodConflicts(prefs, loggedFoods(items)), ...nutrientNotes(prefs, totals)];
}

/** Only the food-level conflicts, for a single food's profile. */
export function foodConflictNotes(prefs: Preferences, items: DietItem[]): PreferenceNote[] {
    return foodConflicts(prefs, loggedFoods(items));
}

/** Daily maximums the preferences impose, for the meal planner. */
export function preferenceLimits(prefs: Preferences): { category: CategoryKey; nutrient: string; max: number }[] {
    return RULES.filter(r => r.over !== undefined && r.when(prefs)).map(r => ({
        category: r.category,
        nutrient: r.nutrient,
        max: r.over ?? 0
    }));
}

/** Nutrients the preferences say matter extra, for the meal planner. */
export function preferenceFocus(prefs: Preferences): Set<string> {
    return new Set(RULES.filter(r => r.under !== undefined && r.when(prefs)).map(r => r.nutrient));
}
