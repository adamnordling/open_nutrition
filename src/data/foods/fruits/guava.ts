import type { SparseFoodProfile } from '../../../types/food.ts';

export const guava: SparseFoodProfile = {
    id: 'guava',
    displayName: 'Guava',
    aliases: ['guava'],
    insights: {
        family: 'Psidium guajava',
        tags: ['Extreme vitamin C', 'Fiber', 'Lycopene'],
        superpower: 'Over 200 mg vitamin C per 100 g, plus lots of fiber.',
        nuance: 'Hard seeds.',
        prepTip: 'Eat the whole fruit, skin included.'
    },
    general: { Calories: 68, Water: 80.8 },
    carbohydrates: {
        'Total Carbohydrates': 14.3, 'Soluble Fiber': 1.1, 'Insoluble Fiber': 4.3, 'Total Sugars': 8.9, Sucrose: 1, Glucose: 2.2,
        Fructose: 1.9
    },
    lipids: {
        'Total Fat': 0.95, 'Saturated Fat': 0.27, 'Monounsaturated Fat': 0.087, 'Polyunsaturated Fat': 0.4, 'Omega-3 Total': 0.112,
        ALA: 0.112, 'Omega-6 Total': 0.288, LA: 0.288
    },
    proteins_and_aminos: {
        'Total Protein': 2.55, Tryptophan: 0.022, Threonine: 0.096, Isoleucine: 0.093, Leucine: 0.171, Lysine: 0.072,
        Methionine: 0.016, Cystine: 0.02, Phenylalanine: 0.006, Tyrosine: 0.031, Valine: 0.087, Histidine: 0.022, Alanine: 0.128,
        Arginine: 0.065, 'Aspartic Acid': 0.162, 'Glutamic Acid': 0.333, Glycine: 0.128, Proline: 0.078, Serine: 0.075
    },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 31, 'Beta-Carotene': 374, 'Vitamin B1 (Thiamine)': 0.067, 'Vitamin B2 (Riboflavin)': 0.04,
        'Vitamin B3 (Niacin)': 1.084, 'Vitamin B5 (Pantothenic Acid)': 0.451, 'Vitamin B6': 0.11, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 49, 'Vitamin C': 228, 'Vitamin E Total': 0.73, 'Vitamin K1': 2.6, Choline: 7.6,
        'Alpha-Tocopherol': 0.73, Lycopene: 5204
    },
    minerals: {
        Calcium: 18, Iron: 0.26, Magnesium: 22, Phosphorus: 40, Potassium: 417, Sodium: 2, Zinc: 0.23, Copper: 0.23, Manganese: 0.15,
        Selenium: 0.6, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 200 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
