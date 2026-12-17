import type { SparseFoodProfile } from '../../../types/food.ts';

export const gooseberry: SparseFoodProfile = {
    id: 'gooseberry',
    displayName: 'Gooseberries',
    aliases: ['gooseberries', 'gooseberry', 'krusbär'],
    insights: {
        family: 'Ribes uva-crispa',
        tags: ['Fiber', 'Vitamin C', 'Tart'],
        superpower: 'Good fiber and vitamin C.',
        nuance: 'Unripe ones are very sour.',
        prepTip: 'Stew for compote.'
    },
    general: { Calories: 44, Water: 88 },
    carbohydrates: {
        'Total Carbohydrates': 10.2, 'Soluble Fiber': 1, 'Insoluble Fiber': 3.3, 'Total Sugars': 5.5, Sucrose: 0.6, Glucose: 2.5,
        Fructose: 2.4
    },
    lipids: {
        'Total Fat': 0.58, 'Saturated Fat': 0.038, 'Monounsaturated Fat': 0.051, 'Polyunsaturated Fat': 0.317, 'Omega-3 Total': 0.046,
        ALA: 0.046, 'Omega-6 Total': 0.271, LA: 0.271
    },
    proteins_and_aminos: {
        'Total Protein': 0.88, Tryptophan: 0.008, Threonine: 0.03, Isoleucine: 0.03, Leucine: 0.05, Lysine: 0.04, Methionine: 0.01,
        Cystine: 0.01, Phenylalanine: 0.03, Tyrosine: 0.015, Valine: 0.04, Histidine: 0.015, Alanine: 0.045, Arginine: 0.05,
        'Aspartic Acid': 0.1, 'Glutamic Acid': 0.14, Glycine: 0.035, Proline: 0.035, Serine: 0.035
    },
    organic_acids: { 'Malic Acid': 700, 'Citric Acid': 1000 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 15, 'Beta-Carotene': 174, 'Vitamin B1 (Thiamine)': 0.04, 'Vitamin B2 (Riboflavin)': 0.03,
        'Vitamin B3 (Niacin)': 0.3, 'Vitamin B5 (Pantothenic Acid)': 0.286, 'Vitamin B6': 0.08, 'Vitamin B7 (Biotin)': 0.5,
        'Vitamin B9 (Folate DFE)': 6, 'Vitamin C': 27.7, 'Vitamin E Total': 0.37, 'Vitamin K1': 7, Choline: 8,
        'Alpha-Tocopherol': 0.37
    },
    minerals: {
        Calcium: 25, Iron: 0.31, Magnesium: 10, Phosphorus: 27, Potassium: 198, Sodium: 1, Zinc: 0.12, Copper: 0.07, Manganese: 0.144,
        Selenium: 0.6, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antinutrients: { 'Oxalic Acid': 20 },
    antioxidants: { 'Total Polyphenols': 200 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
