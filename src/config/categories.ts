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
export const LIMIT_CATEGORIES: ReadonlySet<CategoryKey> = new Set<CategoryKey>(['biogenic_amines', 'contaminants']);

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
    'Lead'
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

export const CATEGORY_ICONS: Record<CategoryKey, string> = {
    general: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
    lipids: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    proteins_and_aminos: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.5 8.5l7 7"/></svg>`,
    vitamins: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>`,
    minerals: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 3 18 3 21 9 12 22 3 9 6 3"/></svg>`,
    carbohydrates: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    cellular_bioactives: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`,
    antioxidants: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    antinutrients: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    biogenic_amines: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2v6a2 2 0 0 0 2 2h6"/><path d="M4 12V4a2 2 0 0 1 2-2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4"/></svg>`,
    myconutrients_and_adaptogens: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 0 0-9 9h18a9 9 0 0 0-9-9z"/><path d="M10 12v7a2 2 0 0 0 4 0v-7"/></svg>`,
    bioactive_enzymes: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
    nucleic_acids_and_purines: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12h20M7 7l5 5-5 5M17 7l-5 5 5 5"/></svg>`,
    contaminants: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="5" y1="5" x2="19" y2="19"/></svg>`,
    organic_acids: `<svg class="cat-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`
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
