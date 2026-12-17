import type { SparseFoodProfile } from '../../../types/food.ts';

export const orange: SparseFoodProfile = {
    id: 'orange',
    displayName: 'Orange',
    aliases: ['orange', 'apelsin'],
    insights: {
        family: 'Citrus × sinensis',
        tags: ['Vitamin C', 'Folate', 'Hesperidin'],
        superpower: 'A day’s worth of vitamin C is close with one or two, plus folate and hesperidin.',
        nuance: 'Juice drops most of the fiber.',
        prepTip: 'Eat whole rather than juiced.'
    },
    general: { Calories: 47, Water: 86.8 },
    carbohydrates: {
        'Total Carbohydrates': 11.8, 'Soluble Fiber': 1.4, 'Insoluble Fiber': 1, 'Total Sugars': 9.4, Sucrose: 4.3, Glucose: 2,
        Fructose: 2.3
    },
    lipids: {
        'Total Fat': 0.12, 'Saturated Fat': 0.015, 'Monounsaturated Fat': 0.023, 'Polyunsaturated Fat': 0.025, 'Omega-3 Total': 0.007,
        ALA: 0.007, 'Omega-6 Total': 0.018, LA: 0.018
    },
    proteins_and_aminos: {
        'Total Protein': 0.94, Tryptophan: 0.009, Threonine: 0.015, Isoleucine: 0.025, Leucine: 0.023, Lysine: 0.047, Methionine: 0.02,
        Cystine: 0.01, Phenylalanine: 0.031, Tyrosine: 0.016, Valine: 0.04, Histidine: 0.018, Alanine: 0.05, Arginine: 0.065,
        'Aspartic Acid': 0.114, 'Glutamic Acid': 0.094, Glycine: 0.094, Proline: 0.046, Serine: 0.032
    },
    organic_acids: { 'Citric Acid': 900, 'Malic Acid': 180 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 11, 'Beta-Carotene': 71, 'Vitamin B1 (Thiamine)': 0.087, 'Vitamin B2 (Riboflavin)': 0.04,
        'Vitamin B3 (Niacin)': 0.282, 'Vitamin B5 (Pantothenic Acid)': 0.25, 'Vitamin B6': 0.06, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 30, 'Vitamin C': 53.2, 'Vitamin E Total': 0.18, Choline: 8.4, 'Alpha-Tocopherol': 0.18,
        'Beta-Cryptoxanthin': 116, 'Lutein & Zeaxanthin': 129
    },
    minerals: {
        Calcium: 40, Iron: 0.1, Magnesium: 10, Phosphorus: 14, Potassium: 181, Zinc: 0.07, Copper: 0.045, Manganese: 0.025,
        Selenium: 0.5, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 250 },
    antioxidants: { 'Total Polyphenols': 280, 'Total Flavonoids': 50 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
