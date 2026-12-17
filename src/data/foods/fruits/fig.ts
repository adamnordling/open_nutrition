import type { SparseFoodProfile } from '../../../types/food.ts';

export const fig: SparseFoodProfile = {
    id: 'fig',
    displayName: 'Figs (Fresh)',
    aliases: ['figs', 'fig', 'fikon'],
    insights: {
        family: 'Ficus carica',
        tags: ['Fiber', 'Potassium', 'Gentle sweetness'],
        superpower: 'Sweet with fiber, potassium and a little calcium.',
        nuance: 'Fresh latex can irritate the skin.',
        prepTip: 'Eat the skin and seeds.'
    },
    general: { Calories: 74, Water: 79 },
    carbohydrates: {
        'Total Carbohydrates': 19.2, 'Soluble Fiber': 1, 'Insoluble Fiber': 1.9, 'Total Sugars': 16.3, Sucrose: 0.4, Glucose: 8,
        Fructose: 7.9
    },
    lipids: {
        'Total Fat': 0.3, 'Saturated Fat': 0.06, 'Monounsaturated Fat': 0.066, 'Polyunsaturated Fat': 0.144, 'Omega-6 Total': 0.144,
        LA: 0.144
    },
    proteins_and_aminos: {
        'Total Protein': 0.75, Tryptophan: 0.006, Threonine: 0.024, Isoleucine: 0.023, Leucine: 0.033, Lysine: 0.03, Methionine: 0.006,
        Cystine: 0.012, Phenylalanine: 0.018, Tyrosine: 0.032, Valine: 0.028, Histidine: 0.011, Alanine: 0.045, Arginine: 0.017,
        'Aspartic Acid': 0.176, 'Glutamic Acid': 0.072, Glycine: 0.025, Proline: 0.049, Serine: 0.037
    },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 7, 'Beta-Carotene': 85, 'Vitamin B1 (Thiamine)': 0.06, 'Vitamin B2 (Riboflavin)': 0.05,
        'Vitamin B3 (Niacin)': 0.4, 'Vitamin B5 (Pantothenic Acid)': 0.3, 'Vitamin B6': 0.113, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 6, 'Vitamin C': 2, 'Vitamin E Total': 0.11, 'Vitamin K1': 4.7, Choline: 4.7,
        'Alpha-Tocopherol': 0.11
    },
    minerals: {
        Calcium: 35, Iron: 0.37, Magnesium: 17, Phosphorus: 14, Potassium: 232, Sodium: 1, Zinc: 0.15, Copper: 0.07, Manganese: 0.128,
        Selenium: 0.2, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 90 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
