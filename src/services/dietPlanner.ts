// Builds a day of food that comes as close as it can to every target without breaking the user's preferences.
// A deterministic coordinate descent over grams per food; the loss rewards reaching targets, and punishes
// going over limits, upper limits and the calorie budget.
import type { CategoryKey } from '../types/nutrient.ts';
import type { Preferences } from '../types/preferences.ts';
import type { SparseFoodProfile } from '../types/food.ts';
import {
    CATEGORY_ORDER,
    ESSENTIAL_NUTRIENTS,
    LIMIT_CATEGORIES,
    LIMIT_NUTRIENTS,
    SUMMED_NUTRIENTS
} from '../config/categories.ts';
import { NUTRIENT_UNITS } from '../config/nutrients.ts';
import { FOLDER_OVERHEAD, FOLDER_PRICE, FOOD_PRICE } from '../config/prices.ts';
import { FOLDER_CAP, FOLDER_SLOT, FOOD_CAP, FOOD_SLOT, type MealSlot } from '../config/planner.ts';
import { RDA_TARGETS, REFERENCE_TARGETS, UL_TARGETS } from '../config/targets.ts';
import { FOOD_DATABASE } from '../data/foodDatabase.ts';
import { CARB_FOODS } from '../data/foods/carbs/index.ts';
import { DAIRY_FOODS } from '../data/foods/dairy/index.ts';
import { DRINK_FOODS } from '../data/foods/drinks/index.ts';
import { FAT_FOODS } from '../data/foods/fats/index.ts';
import { FERMENT_FOODS } from '../data/foods/ferments/index.ts';
import { FRUIT_FOODS } from '../data/foods/fruits/index.ts';
import { GRAIN_FOODS } from '../data/foods/grains/index.ts';
import { HERB_FOODS } from '../data/foods/herbs/index.ts';
import { LEGUME_FOODS } from '../data/foods/legumes/index.ts';
import { MEAT_FOODS } from '../data/foods/meat/index.ts';
import { MUSHROOM_FOODS } from '../data/foods/mushrooms/index.ts';
import { OFFAL_FOODS } from '../data/foods/offal/index.ts';
import { OIL_FOODS } from '../data/foods/oils/index.ts';
import { PROTEIN_FOODS } from '../data/foods/protein/index.ts';
import { SAUCE_FOODS } from '../data/foods/sauces/index.ts';
import { SEAFOOD_FOODS } from '../data/foods/seafood/index.ts';
import { SEED_FOODS } from '../data/foods/seeds/index.ts';
import { SUPPLEMENT_FOODS } from '../data/foods/supplements/index.ts';
import { SPICE_FOODS } from '../data/foods/spices/index.ts';
import { VEGETABLE_FOODS } from '../data/foods/vegetables/index.ts';
import { ALCOHOL, PLANNER_SKIP, SUPPLEMENT_BASICS } from '../config/foodTags.ts';
import { foodConflictNotes, preferenceFocus, preferenceLimits } from './preferenceNotes.ts';

const FOLDER_SUPPLEMENTS = new Set(SUPPLEMENT_FOODS.map(food => food.id));

const FOLDERS: Record<string, SparseFoodProfile[]> = {
    vegetables: VEGETABLE_FOODS,
    mushrooms: MUSHROOM_FOODS,
    fruits: FRUIT_FOODS,
    dairy: DAIRY_FOODS,
    legumes: LEGUME_FOODS,
    seafood: SEAFOOD_FOODS,
    offal: OFFAL_FOODS,
    meat: MEAT_FOODS,
    protein: PROTEIN_FOODS,
    carbs: CARB_FOODS,
    fats: FAT_FOODS,
    grains: GRAIN_FOODS,
    seeds: SEED_FOODS,
    ferments: FERMENT_FOODS,
    oils: OIL_FOODS,
    herbs: HERB_FOODS,
    spices: SPICE_FOODS,
    sauces: SAUCE_FOODS,
    drinks: DRINK_FOODS,
    supplements: SUPPLEMENT_FOODS
};

type Kind = 'goal' | 'limit' | 'ul' | 'kcal' | 'mass' | 'pills';

interface Tracked {
    category: CategoryKey;
    name: string;
    kind: Kind;
    target: number;
    /** What an overshoot is measured against. */
    scale: number;
    weight: number;
}

interface Candidate {
    key: string;
    cap: number;
    /** Least grams; the daily multivitamin is a fixed one tablet. */
    min: number;
    slot: MealSlot;
    /** Kr per gram, and kr a day for using the food at all. */
    price: number;
    overhead: number;
    /** Loss per gram, so supplements are used only when food cannot close a gap. */
    cost: number;
    /** Indexes into the tracked list, and the amount of each per 100 g. */
    idx: number[];
    val: number[];
}

export interface PlannedItem {
    foodKey: string;
    grams: number;
    slot: MealSlot;
}

export interface PlanResult {
    items: PlannedItem[];
    kcal: number;
    kcalTarget: number;
    goalsMet: number;
    goalsTotal: number;
    /** Targets that could not be reached, worst first. */
    short: { name: string; percent: number }[];
    /** Supplements the preferences rule out that would close some of those gaps. */
    suggested: string[];
    /** What the planned day costs, in kr. */
    costPerDay: number;
}

const MAX_DAY_GRAMS = 5000;
const SPREAD = 0.02;
const SUPPLEMENT_COST = 0.4;
/** Taken every day when supplements are allowed, and planned around. */
const STANDARD_SUPPLEMENT = 'multivitamin';
const REGULAR_DRINK = 'red_wine';
/** Loss per kr, so that of two equally good days the cheaper one wins. */
const COST_TIEBREAK = 0.003;
const DAYS_PER_MONTH = 30;

/** Going over the budget costs more than any single missing nutrient, so the budget is kept almost strictly. */
function budgetPenalty(spent: number, daily: number | null): number {
    if (daily === null) return 0;
    const over = Math.max(0, (spent - daily) / daily);
    return 150 * (over + 3 * over * over);
}

const dayCost = (candidates: Candidate[], grams: number[]): number =>
    candidates.reduce((sum, c, i) => {
        const g = grams[i] ?? 0;
        return g > 0 ? sum + g * c.price + c.overhead : sum;
    }, 0);
/**
 * Goals without an official recommendation count for much less, and by how well established the category is:
 * cellular and antioxidant compounds more than adaptogens, and enzymes, which no one needs, hardly at all.
 */
const REFERENCE_WEIGHT: Partial<Record<CategoryKey, number>> = {
    cellular_bioactives: 0.35,
    antioxidants: 0.25,
    organic_acids: 0.08,
    myconutrients_and_adaptogens: 0.1,
    bioactive_enzymes: 0.05
};
const DEFAULT_REFERENCE_WEIGHT = 0.2;
const NOT_GOALS = new Set(['Total Carbohydrates', 'Total Fat', 'Calories']);
/** Doses of supplements per day before each further one starts to count against the plan. */
const COMFORTABLE_PILLS = 6;
const PILL_BURDEN = 0.25;
const CORE = new Set([...(ESSENTIAL_NUTRIENTS.vitamins ?? []), ...(ESSENTIAL_NUTRIENTS.minerals ?? [])]);
const IMPORTANT = new Set(['EPA', 'DHA', 'Total Protein', 'Soluble Fiber', 'Insoluble Fiber']);

function goalWeight(category: CategoryKey, name: string, official: boolean): number {
    if (!official) return REFERENCE_WEIGHT[category] ?? DEFAULT_REFERENCE_WEIGHT;
    if (name === 'Water') return 1.5;
    if (CORE.has(name)) return 3;
    if (IMPORTANT.has(name)) return 2;
    return category === 'proteins_and_aminos' ? 0.4 : 1;
}

function limitWeight(category: CategoryKey, official: boolean): number {
    if (category === 'antinutrients') return 0.6;
    if (category === 'biogenic_amines') return 0.2;
    return official ? 1.5 : 0.3;
}

function buildTracked(prefs: Preferences): Tracked[] {
    const focus = preferenceFocus(prefs);
    const tracked: Tracked[] = [
        {
            category: 'general',
            name: 'Calories',
            kind: 'kcal',
            target: RDA_TARGETS.general['Calories'] ?? 2000,
            scale: 1,
            weight: 1
        },
        { category: 'general', name: 'Mass', kind: 'mass', target: MAX_DAY_GRAMS, scale: MAX_DAY_GRAMS, weight: 5 },
        { category: 'general', name: 'Pills', kind: 'pills', target: COMFORTABLE_PILLS, scale: 1, weight: PILL_BURDEN }
    ];

    for (const category of CATEGORY_ORDER) {
        for (const [name, meta] of Object.entries(NUTRIENT_UNITS[category])) {
            if (meta.isSubheader || NOT_GOALS.has(name)) continue;
            const official = RDA_TARGETS[category][name];
            const target = official ?? REFERENCE_TARGETS[category][name];

            if (LIMIT_NUTRIENTS.has(name) || LIMIT_CATEGORIES.has(category)) {
                if (target !== undefined && target > 0) {
                    tracked.push({
                        category,
                        name,
                        kind: 'limit',
                        target,
                        scale: target,
                        weight: limitWeight(category, official !== undefined)
                    });
                }
                continue;
            }
            if (target !== undefined && target > 0) {
                const weight = goalWeight(category, name, official !== undefined) * (focus.has(name) ? 2 : 1);
                tracked.push({ category, name, kind: 'goal', target, scale: target, weight });
            }
            const ul = UL_TARGETS[category][name];
            if (ul !== undefined && ul > 0)
                tracked.push({ category, name, kind: 'ul', target: ul, scale: ul, weight: 8 });
        }
    }

    // Limits that come from the user's health and diet choices beat the general ones
    for (const { category, nutrient, max } of preferenceLimits(prefs)) {
        const existing = tracked.find(t => t.kind === 'limit' && t.category === category && t.name === nutrient);
        const scale = Math.max(max, 1);
        if (existing) {
            existing.target = Math.min(existing.target, max);
            existing.scale = Math.max(Math.min(existing.scale, scale), 1);
            existing.weight = Math.max(existing.weight, 6);
        } else {
            tracked.push({ category, name: nutrient, kind: 'limit', target: max, scale, weight: 6 });
        }
    }
    return tracked;
}

function penalty(t: Tracked, intake: number): number {
    switch (t.kind) {
        case 'goal': {
            const short = Math.max(0, 1 - intake / t.target);
            return t.weight * (short + 2 * short * short);
        }
        case 'limit': {
            const over = Math.max(0, (intake - t.target) / t.scale);
            return t.weight * (over + 2 * over * over);
        }
        case 'ul': {
            const over = Math.max(0, (intake - t.target) / t.target);
            return t.weight * (over + 4 * over * over);
        }
        case 'kcal': {
            // Energy is the one target that has to be met: anything outside a 3% band outweighs every nutrient
            const over = Math.max(0, (intake - 1.03 * t.target) / t.target);
            const under = Math.max(0, (0.97 * t.target - intake) / t.target);
            return 60 * (over + 2 * over * over) + 60 * (under + 2 * under * under);
        }
        case 'pills':
            return t.weight * Math.max(0, intake - t.target);
        case 'mass': {
            const over = Math.max(0, (intake - t.target) / t.target);
            return t.weight * over * over;
        }
    }
}

/** How much of the nutrient one gram-hundred of the food supplies, in the terms the target is measured in. */
function perHundred(key: string, t: Tracked): number {
    const food = FOOD_DATABASE[key];
    if (!food) return 0;
    if (t.kind === 'mass') return 100;
    if (t.kind === 'pills') return FOLDER_SUPPLEMENTS.has(key) ? 100 : 0;
    if (t.kind === 'kcal') return food.general['Calories'] ?? 0;

    const parts = SUMMED_NUTRIENTS[t.name] ?? [t.name];
    const raw = parts.reduce((sum, part) => sum + (food[t.category][part] ?? 0), 0);
    if (t.kind !== 'goal') return raw;
    // Goals count what is absorbed, relative to typical absorption, the same way the app's totals do
    const typical = NUTRIENT_UNITS[t.category][t.name]?.defaultAbsorb ?? 1;
    return typical > 0 ? (raw * (food.absorption[t.name] ?? 1)) / typical : raw;
}

function supplementAllowed(prefs: Preferences, key: string): boolean {
    const choice = prefs['supplements'];
    return choice === 'any' || (choice === 'basics' && SUPPLEMENT_BASICS.has(key));
}

/** Regular drinkers get one glass of red wine a day, unless a condition or allergy rules alcohol out. */
function drinkAllowed(prefs: Preferences, key: string): boolean {
    if (prefs['alcohol'] !== 'regular' || key !== REGULAR_DRINK) return false;
    return !preferenceLimits(prefs).some(limit => limit.nutrient === 'Alcohol');
}

/** Foods that are always part of the day: the multivitamin, and the regular drinker's glass of wine. */
function fixedAmount(key: string): number {
    if (key === STANDARD_SUPPLEMENT) return 1;
    return key === REGULAR_DRINK ? (FOOD_CAP[key] ?? 0) : 0;
}

function buildCandidates(prefs: Preferences, tracked: Tracked[]): Candidate[] {
    const candidates: Candidate[] = [];
    for (const [folder, foods] of Object.entries(FOLDERS)) {
        foods.forEach((sparse, index) => {
            const key = sparse.id;
            if (!FOOD_DATABASE[key]) return;
            const stub = { id: 0, foodKey: key, amount: 100, displayName: key };
            if (foodConflictNotes(prefs, [stub]).length > 0) return;
            if (folder === 'supplements' && !supplementAllowed(prefs, key)) return;
            if (PLANNER_SKIP.has(key) || (ALCOHOL.has(key) && !drinkAllowed(prefs, key))) return;

            const folderSlot = FOLDER_SLOT[folder] ?? 'dinner';
            const slot = FOOD_SLOT[key] ?? (folderSlot === 'alt' ? (index % 2 === 0 ? 'lunch' : 'dinner') : folderSlot);
            const idx: number[] = [];
            const val: number[] = [];
            tracked.forEach((t, j) => {
                const amount = perHundred(key, t);
                if (amount !== 0) {
                    idx.push(j);
                    val.push(amount);
                }
            });
            candidates.push({
                key,
                price: (FOOD_PRICE[key] ?? FOLDER_PRICE[folder] ?? 5) / 100,
                overhead: FOLDER_OVERHEAD[folder] ?? 0.5,
                min: fixedAmount(key),
                cost: folder === 'supplements' ? SUPPLEMENT_COST : 0,
                cap: FOOD_CAP[key] ?? FOLDER_CAP[folder] ?? 100,
                slot,
                idx,
                val
            });
        });
    }
    return candidates;
}

function intakeOf(candidates: Candidate[], grams: number[], size: number): number[] {
    const intake = new Array<number>(size).fill(0);
    candidates.forEach((c, i) => {
        const amount = (grams[i] ?? 0) / 100;
        if (amount === 0) return;
        c.idx.forEach((j, k) => {
            intake[j] = (intake[j] ?? 0) + amount * (c.val[k] ?? 0);
        });
    });
    return intake;
}

/** Supplements the user has not allowed that would supply the nutrients still missing. */
function suggestSupplements(prefs: Preferences, missing: Tracked[]): string[] {
    const names = new Set<string>();
    for (const sparse of SUPPLEMENT_FOODS) {
        const food = FOOD_DATABASE[sparse.id];
        if (!food || supplementAllowed(prefs, sparse.id)) continue;
        const stub = { id: 0, foodKey: sparse.id, amount: 100, displayName: sparse.id };
        if (foodConflictNotes(prefs, [stub]).length > 0) continue;
        if (missing.some(t => (food[t.category][t.name] ?? 0) > 0)) names.add(food.displayName);
    }
    return [...names];
}

/** Finds the amounts of each allowed food that best meet the targets. */
export function planDay(prefs: Preferences, monthlyBudget: number | null): PlanResult {
    const dailyBudget = monthlyBudget === null ? null : monthlyBudget / DAYS_PER_MONTH;
    let spent = 0;
    const tracked = buildTracked(prefs);
    const candidates = buildCandidates(prefs, tracked);
    const grams = new Array<number>(candidates.length).fill(0);
    const intake = new Array<number>(tracked.length).fill(0);

    const change = (i: number, delta: number, apply: boolean): number => {
        const c = candidates[i];
        if (!c) return 0;
        const now = grams[i] ?? 0;
        const priceChange =
            delta * c.price +
            (now === 0 && delta > 0 ? c.overhead : 0) -
            (now > 0 && now + delta <= 0 ? c.overhead : 0);
        let loss =
            SPREAD * (((now + delta) / c.cap) ** 2 - (now / c.cap) ** 2) +
            c.cost * delta +
            COST_TIEBREAK * priceChange +
            budgetPenalty(spent + priceChange, dailyBudget) -
            budgetPenalty(spent, dailyBudget);
        c.idx.forEach((j, k) => {
            const t = tracked[j];
            if (!t) return;
            const before = intake[j] ?? 0;
            const after = before + (delta / 100) * (c.val[k] ?? 0);
            loss += penalty(t, after) - penalty(t, before);
            if (apply) intake[j] = after;
        });
        if (apply) {
            grams[i] = now + delta;
            spent += priceChange;
        }
        return loss;
    };

    candidates.forEach((c, i) => {
        if (c.min > 0) change(i, c.min, true);
    });

    for (const fraction of [0.25, 0.1, 0.04]) {
        for (let sweep = 0; sweep < 80; sweep++) {
            let improved = false;
            for (let i = 0; i < candidates.length; i++) {
                const c = candidates[i];
                if (!c) continue;
                for (const sign of [1, -1]) {
                    const now = grams[i] ?? 0;
                    const delta = Math.min(c.cap, Math.max(c.min, now + sign * c.cap * fraction)) - now;
                    if (delta !== 0 && change(i, delta, false) < -1e-9) {
                        change(i, delta, true);
                        improved = true;
                    }
                }
            }
            if (!improved) break;
        }
    }

    // Round to amounts people can measure, and drop what is too small to bother with
    const items: PlannedItem[] = [];
    candidates.forEach((c, i) => {
        const raw = grams[i] ?? 0;
        const amount = c.cap <= 20 ? Math.round(raw) : Math.round(raw / 5) * 5;
        if (amount >= (c.cap <= 20 ? 1 : 10)) items.push({ foodKey: c.key, grams: amount, slot: c.slot });
    });

    const finalGrams = candidates.map(c => items.find(item => item.foodKey === c.key)?.grams ?? 0);
    const final = intakeOf(candidates, finalGrams, tracked.length);
    const goals = tracked
        .map((t, j) => ({ t, percent: (final[j] ?? 0) / t.target }))
        .filter(({ t }) => t.kind === 'goal' && t.weight >= 1);
    const short = goals
        .filter(g => g.percent < 0.95)
        .sort((a, b) => b.t.weight - a.t.weight || a.percent - b.percent)
        .slice(0, 6);
    const suggested = suggestSupplements(
        prefs,
        short.map(g => g.t)
    );

    return {
        items,
        kcal: Math.round(final[0] ?? 0),
        kcalTarget: tracked[0]?.target ?? 0,
        goalsMet: goals.filter(g => g.percent >= 0.95).length,
        goalsTotal: goals.length,
        short: short.map(g => ({ name: g.t.name, percent: Math.round(g.percent * 100) })),
        suggested,
        costPerDay: dayCost(candidates, finalGrams)
    };
}
