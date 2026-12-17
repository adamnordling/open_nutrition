import type { SparseFoodProfile } from '../../../types/food.ts';

export const mango: SparseFoodProfile = {
    id: 'mango',
    displayName: 'Mango',
    aliases: ['mango'],
    insights: {
        family: 'Mangifera indica',
        tags: ['Vitamin C', 'Folate', 'Carotenoids'],
        superpower: 'Rich in vitamin C, folate and carotenoids.',
        nuance: 'Sweet, and high in excess fructose for IBS.',
        prepTip: 'Slice along the flat stone and score the cheeks.'
    },
    general: { Calories: 60, Water: 83.5 },
    carbohydrates: {
        'Total Carbohydrates': 15, 'Soluble Fiber': 0.7, 'Insoluble Fiber': 0.9, 'Total Sugars': 13.7, Sucrose: 7, Glucose: 2,
        Fructose: 4.7
    },
    lipids: {
        'Total Fat': 0.38, 'Saturated Fat': 0.092, 'Monounsaturated Fat': 0.14, 'Polyunsaturated Fat': 0.07, 'Omega-3 Total': 0.051,
        ALA: 0.051, 'Omega-6 Total': 0.019, LA: 0.019
    },
    proteins_and_aminos: {
        'Total Protein': 0.82, Tryptophan: 0.013, Threonine: 0.031, Isoleucine: 0.029, Leucine: 0.05, Lysine: 0.066, Methionine: 0.008,
        Cystine: 0.006, Phenylalanine: 0.027, Tyrosine: 0.016, Valine: 0.042, Histidine: 0.019, Alanine: 0.082, Arginine: 0.031,
        'Aspartic Acid': 0.069, 'Glutamic Acid': 0.096, Glycine: 0.034, Proline: 0.029, Serine: 0.035
    },
    organic_acids: { 'Citric Acid': 300, 'Malic Acid': 100 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 54, 'Beta-Carotene': 640, 'Vitamin B1 (Thiamine)': 0.028, 'Vitamin B2 (Riboflavin)': 0.038,
        'Vitamin B3 (Niacin)': 0.669, 'Vitamin B5 (Pantothenic Acid)': 0.197, 'Vitamin B6': 0.119, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 43, 'Vitamin C': 36.4, 'Vitamin E Total': 0.9, 'Vitamin K1': 4.2, Choline: 7.6,
        'Alpha-Tocopherol': 0.9, 'Beta-Cryptoxanthin': 10
    },
    minerals: {
        Calcium: 11, Iron: 0.16, Magnesium: 10, Phosphorus: 14, Potassium: 168, Sodium: 1, Zinc: 0.09, Copper: 0.111, Manganese: 0.063,
        Selenium: 0.6, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 100 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
