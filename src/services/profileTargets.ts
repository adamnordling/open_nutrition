// Personal targets. Vitamin, mineral, water and fiber values follow the US Dietary Reference Intakes,
// energy the Mifflin-St Jeor equation, and amino acids the WHO/FAO figures per kg of body weight.
import type { NutrientRecord } from '../types/nutrient.ts';
import type { Profile } from '../types/profile.ts';
import { RDA_TARGETS, UL_TARGETS } from '../config/targets.ts';

const DEFAULTS = { rda: structuredClone(RDA_TARGETS), ul: structuredClone(UL_TARGETS) };

const ACTIVITY_FACTOR = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, veryActive: 1.9 };
/** Grams of protein per kg of body weight. */
const PROTEIN_PER_KG = { sedentary: 0.8, light: 1, moderate: 1.2, active: 1.4, veryActive: 1.6 };
const GOAL_KCAL = { lose: -500, maintain: 0, gain: 300 };
const EXTRA_KCAL = { none: 0, pregnant1: 0, pregnant2: 340, pregnant3: 452, nursingEarly: 330, nursingLate: 400 };

const round = (value: number, decimals = 0): number => Number(value.toFixed(decimals));

interface Targets {
    general: NutrientRecord;
    carbohydrates: NutrientRecord;
    lipids: NutrientRecord;
    proteins_and_aminos: NutrientRecord;
    vitamins: NutrientRecord;
    minerals: NutrientRecord;
    contaminants: NutrientRecord;
    calciumLimit: number;
}

export function computeTargets(profile: Profile): Targets {
    const { sex, age, weightKg, heightCm, activity, smoker } = profile;
    const male = sex === 'male';
    const status = male ? 'none' : profile.status;
    const pregnant = status.startsWith('pregnant');
    const nursing = status.startsWith('nursing');
    const bySex = (m: number, f: number): number => (male ? m : f);
    /** Picks the pregnancy or breastfeeding value over the usual one. */
    const staged = (usual: number, whilePregnant: number, whileNursing: number): number =>
        pregnant ? whilePregnant : nursing ? whileNursing : usual;

    // Energy. Weight loss is not applied during pregnancy or breastfeeding, and never goes below a floor
    const resting = 10 * weightKg + 6.25 * heightCm - 5 * age + bySex(5, -161);
    const goal = pregnant || nursing ? 'maintain' : profile.goal;
    const calories = Math.max(
        bySex(1500, 1200),
        round(resting * ACTIVITY_FACTOR[activity] + GOAL_KCAL[goal] + EXTRA_KCAL[status])
    );

    let perKg = PROTEIN_PER_KG[activity];
    if (age > 65) perKg = Math.max(perKg, 1);
    if (goal === 'lose') perKg = Math.max(perKg, 1.2);
    perKg = Math.max(perKg, staged(0, 1.1, 1.3));
    const amino = (mgPerKg: number): number => round((mgPerKg * weightKg * (pregnant || nursing ? 1.3 : 1)) / 1000, 2);

    const fiber = staged(male ? (age > 50 ? 30 : 38) : age > 50 ? 21 : 25, 28, 29);
    const periodsStopped = profile.periodsStopped || age > 50;
    const sugarMax = round((calories * 0.1) / 4);
    const magnesium = age > 30 ? bySex(420, 320) : bySex(400, 310);

    return {
        general: {
            Calories: calories,
            Water: staged(bySex(3700, 2700), 3000, 3800),
            Caffeine: pregnant || nursing ? 200 : 400
        },
        carbohydrates: {
            'Total Carbohydrates': Math.max(130, round((calories * 0.5) / 4)),
            // The official figure is total fiber, split here in the app's usual proportion
            'Soluble Fiber': round(fiber * 0.28),
            'Insoluble Fiber': round(fiber * 0.72),
            'Total Sugars': sugarMax,
            'Added Sugars': sugarMax
        },
        lipids: {
            'Total Fat': round((calories * 0.3) / 9),
            'Saturated Fat': round((calories * 0.1) / 9),
            'Trans Fat': round((calories * 0.01) / 9, 1),
            LA: staged(age > 50 ? bySex(14, 11) : bySex(17, 12), 13, 13),
            ALA: staged(bySex(1.6, 1.1), 1.4, 1.3),
            EPA: 0.25,
            DHA: staged(0.25, 0.45, 0.45)
        },
        proteins_and_aminos: {
            'Total Protein': round(perKg * weightKg),
            Histidine: amino(10),
            Isoleucine: amino(20),
            Leucine: amino(39),
            Lysine: amino(30),
            'Methionine + Cystine': amino(15),
            'Phenylalanine + Tyrosine': amino(25),
            Threonine: amino(15),
            Tryptophan: amino(4),
            Valine: amino(26)
        },
        vitamins: {
            'Vitamin A Total': staged(bySex(900, 700), 770, 1300),
            'Vitamin C': staged(bySex(90, 75), 85, 120) + (smoker ? 35 : 0),
            'Vitamin D Total': age > 70 ? 20 : 15,
            'Vitamin E Total': staged(15, 15, 19),
            'Vitamin K1': staged(bySex(120, 90), 90, 90),
            'Vitamin B1 (Thiamine)': staged(bySex(1.2, 1.1), 1.4, 1.4),
            'Vitamin B2 (Riboflavin)': staged(bySex(1.3, 1.1), 1.4, 1.6),
            'Vitamin B3 (Niacin)': staged(bySex(16, 14), 18, 17),
            'Vitamin B5 (Pantothenic Acid)': staged(5, 6, 7),
            'Vitamin B6': staged(age > 50 ? bySex(1.7, 1.5) : 1.3, 1.9, 2),
            'Vitamin B7 (Biotin)': staged(30, 30, 35),
            'Vitamin B9 (Folate DFE)': staged(400, 600, 500),
            'Vitamin B12': staged(2.4, 2.6, 2.8),
            Choline: staged(bySex(550, 425), 450, 550)
        },
        minerals: {
            Calcium: age > 70 || (!male && age > 50) ? 1200 : 1000,
            Iron: staged(male || periodsStopped ? 8 : 18, 27, 9),
            Magnesium: staged(magnesium, age > 30 ? 360 : 350, magnesium),
            Phosphorus: 700,
            Potassium: staged(bySex(3400, 2600), 2900, 2800),
            Zinc: staged(bySex(11, 8), 11, 12),
            Copper: staged(0.9, 1, 1.3),
            Manganese: staged(bySex(2.3, 1.8), 2, 2.6),
            Selenium: staged(55, 60, 70),
            Iodine: staged(150, 220, 290),
            Chromium: staged(age > 50 ? bySex(30, 20) : bySex(35, 25), 30, 45),
            Molybdenum: staged(45, 50, 50),
            Fluoride: bySex(4000, 3000),
            Chloride: age > 70 ? 1800 : age > 50 ? 2000 : 2300
        },
        // Tolerable intakes per kg of body weight
        contaminants: {
            Mercury: round(0.186 * weightKg, 1),
            Cadmium: round(0.357 * weightKg, 1),
            Lead: !male && age < 50 ? 8.8 : 12.5
        },
        calciumLimit: age > 50 ? 2000 : 2500
    };
}

/** Rewrites the shared target tables, so everything that reads them follows. `null` restores the defaults. */
export function applyProfile(profile: Profile | null): void {
    const categories = Object.keys(DEFAULTS.rda) as (keyof typeof DEFAULTS.rda)[];
    for (const category of categories) {
        RDA_TARGETS[category] = { ...DEFAULTS.rda[category] };
        UL_TARGETS[category] = { ...DEFAULTS.ul[category] };
    }
    if (!profile) return;

    const { calciumLimit, ...targets } = computeTargets(profile);
    for (const category of Object.keys(targets) as (keyof typeof targets)[]) {
        Object.assign(RDA_TARGETS[category], targets[category]);
    }
    UL_TARGETS.minerals['Calcium'] = calciumLimit;
    // Keeps the water warning above a large personal target
    UL_TARGETS.general['Water'] = Math.max(5000, (targets.general['Water'] ?? 0) + 1500);
}
