import type { CategoryKey } from '../types/nutrient.ts';

/** Order of the tabs and overview tiles. */
export const CATEGORY_ORDER: CategoryKey[] = [
    'general',
    'vitamins',
    'minerals',
    'proteins_and_aminos',
    'lipids',
    'carbohydrates',
    'cellular_bioactives',
    'antioxidants',
    'organic_acids',
    'antinutrients',
    'biogenic_amines',
    'contaminants',
    'myconutrients_and_adaptogens',
    'bioactive_enzymes',
    'nucleic_acids_and_purines'
];

/** Categories where less is better. */
export const LIMIT_CATEGORIES: ReadonlySet<CategoryKey> = new Set<CategoryKey>(['antinutrients', 'biogenic_amines', 'contaminants']);

/** Nutrients whose target is a maximum rather than a goal. */
export const LIMIT_NUTRIENTS: ReadonlySet<string> = new Set([
    'Calories',
    'Alcohol',
    'Caffeine',
    'Retinol',
    'Sodium',
    'Total Sugars',
    'Added Sugars',
    'Saturated Fat',
    'Trans Fat',
    'Histamine',
    'Tyramine',
    'Total Purines',
    'Mercury',
    'Cadmium',
    'Lead',
    'Inorganic Arsenic',
    'Acrylamide',
    'Phenylethylamine',
    'RNA',
    'DNA',
    'Cholesterol',
    'Sucrose',
    'Glucose',
    'Fructose',
    'Total Sugar Alcohols',
    'Erythritol',
    'Xylitol',
    'Sorbitol',
    'Mannitol',
    'Maltitol',
    'Phytic Acid',
    'Oxalic Acid',
    'Lectins',
    'Goitrogens',
    'Tannins',
    'Saponins',
    'Trypsin Inhibitors'
]);

/** Rows that are the sum of other rows, because they share one requirement. */
export const SUMMED_NUTRIENTS: Record<string, string[]> = {
    'Methionine + Cystine': ['Methionine', 'Cystine'],
    'Phenylalanine + Tyrosine': ['Phenylalanine', 'Tyrosine']
};

/** Value at which a "level" nutrient, which has no real unit, reads as high. */
export const LEVEL_REFERENCE: Record<string, number> = { Lectins: 10, Goitrogens: 5, 'Trypsin Inhibitors': 5 };

/** No established human need, shown dimmed. */
export const DIMMED_NUTRIENTS: ReadonlySet<string> = new Set(['Germanium', 'Tin', 'Rubidium', 'Vanadium']);

/** Few foods have measured values for these, so the numbers are rough. */
export const ESTIMATE_CATEGORIES: ReadonlySet<CategoryKey> = new Set<CategoryKey>([
    'organic_acids',
    'cellular_bioactives',
    'antioxidants',
    'antinutrients',
    'biogenic_amines',
    'contaminants',
    'myconutrients_and_adaptogens',
    'bioactive_enzymes',
    'nucleic_acids_and_purines'
]);

export const ESTIMATE_NUTRIENTS: ReadonlySet<string> = new Set([
    'Plasmalogens',
    'Sphingomyelin',
    'Phosphatidylcholine',
    'Phosphatidylethanolamine',
    'Phosphatidylserine',
    'Boron',
    'Silicon',
    'Lithium',
    'Vanadium',
    'Cobalt',
    'Strontium',
    'Nickel',
    'Germanium',
    'Rubidium',
    'Tin'
]);

/** Nutrients with an established intake target, the only ones worth ranking as "low". */
export const ESSENTIAL_NUTRIENTS: Partial<Record<CategoryKey, string[]>> = {
    vitamins: [
        'Vitamin A Total',
        'Vitamin B1 (Thiamine)',
        'Vitamin B2 (Riboflavin)',
        'Vitamin B3 (Niacin)',
        'Vitamin B5 (Pantothenic Acid)',
        'Vitamin B6',
        'Vitamin B7 (Biotin)',
        'Vitamin B9 (Folate DFE)',
        'Vitamin B12',
        'Vitamin C',
        'Vitamin D Total',
        'Vitamin E Total',
        'Vitamin K1',
        'Choline'
    ],
    minerals: [
        'Calcium',
        'Iron',
        'Magnesium',
        'Phosphorus',
        'Potassium',
        'Zinc',
        'Copper',
        'Manganese',
        'Selenium',
        'Iodine'
    ]
};
export const CATEGORY_NAMES: Record<CategoryKey, string> = {
    general: 'General',
    lipids: 'Lipids & Fats',
    proteins_and_aminos: 'Proteins & Amino Acids',
    vitamins: 'Vitamins',
    minerals: 'Minerals',
    carbohydrates: 'Carbohydrates',
    cellular_bioactives: 'Cellular Bioactives',
    antioxidants: 'Antioxidants & Polyphenols',
    antinutrients: 'Antinutrients',
    biogenic_amines: 'Biogenic Amines',
    myconutrients_and_adaptogens: 'Myconutrients & Adaptogens',
    bioactive_enzymes: 'Bioactive Enzymes',
    nucleic_acids_and_purines: 'Nucleic Acids & Purines',
    organic_acids: 'Organic Acids',
    contaminants: 'Contaminants'
};

/** Groups whose sub-rows are always listed. Other sub-rows appear when their parent is opened. */
export const ALWAYS_OPEN_GROUPS: ReadonlySet<string> = new Set([
    'Total Carbohydrates',
    'Total Fat',
    'Total Protein',
    'Omega-3 Total',
    'Omega-6 Total',
    'Methionine + Cystine',
    'Phenylalanine + Tyrosine'
]);

/** Display order, most important first. A judgment call: reorder freely. Unlisted nutrients go last. */
export const IMPORTANCE_ORDER: Partial<Record<CategoryKey, string[]>> = {
    vitamins: [
        'Vitamin D Total',
        'Vitamin B12',
        'Vitamin B9 (Folate DFE)',
        'Vitamin C',
        'Vitamin A Total',
        'Choline',
        'Vitamin B6',
        'Vitamin B1 (Thiamine)',
        'Vitamin B2 (Riboflavin)',
        'Vitamin B3 (Niacin)',
        'Vitamin E Total',
        'Vitamin K1',
        'Vitamin K2 (MK-4)',
        'Vitamin K2 (MK-7)',
        'Vitamin K2 (MK-9)',
        'Vitamin B5 (Pantothenic Acid)',
        'Vitamin B7 (Biotin)',
        'Betaine',
        'Vitamin U (S-Methylmethionine)'
    ],
    minerals: [
        'Magnesium',
        'Potassium',
        'Calcium',
        'Iron',
        'Zinc',
        'Iodine',
        'Selenium',
        'Sodium',
        'Phosphorus',
        'Copper',
        'Manganese',
        'Chloride',
        'Molybdenum',
        'Chromium',
        'Fluoride',
        'Sulfur',
        'Boron',
        'Silicon',
        'Cobalt',
        'Lithium',
        'Nickel',
        'Vanadium',
        'Strontium',
        'Rubidium',
        'Germanium',
        'Tin'
    ]
};
