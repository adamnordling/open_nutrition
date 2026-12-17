import type { SparseFoodProfile } from '../../../types/food.ts';

export const dates: SparseFoodProfile = {
    id: 'dates',
    displayName: 'Dates (Medjool)',
    aliases: ['dates', 'dadlar', 'medjool'],
    insights: {
        family: 'Phoenix dactylifera',
        tags: ['Quick energy', 'Potassium', 'Fiber'],
        superpower: 'Dense natural energy with potassium, copper and fiber.',
        nuance: 'About two thirds sugar.',
        prepTip: 'Stuff with nut butter.'
    },
    general: { Calories: 277, Water: 21 },
    carbohydrates: {
        'Total Carbohydrates': 75, 'Soluble Fiber': 2, 'Insoluble Fiber': 4.7, 'Total Sugars': 66.5, Sucrose: 0.5, Glucose: 33.7,
        Fructose: 32
    },
    lipids: { 'Total Fat': 0.15, 'Saturated Fat': 0.014, 'Monounsaturated Fat': 0.036 },
    proteins_and_aminos: {
        'Total Protein': 1.81, Tryptophan: 0.01, Threonine: 0.04, Isoleucine: 0.045, Leucine: 0.08, Lysine: 0.06, Methionine: 0.02,
        Cystine: 0.045, Phenylalanine: 0.048, Tyrosine: 0.015, Valine: 0.065, Histidine: 0.025, Alanine: 0.09, Arginine: 0.06,
        'Aspartic Acid': 0.2, 'Glutamic Acid': 0.27, Glycine: 0.09, Proline: 0.11, Serine: 0.06
    },
    nucleic_acids_and_purines: { 'Total Purines': 40 },
    vitamins: {
        'Vitamin A Total': 7, 'Beta-Carotene': 89, 'Vitamin B1 (Thiamine)': 0.05, 'Vitamin B2 (Riboflavin)': 0.06,
        'Vitamin B3 (Niacin)': 1.61, 'Vitamin B5 (Pantothenic Acid)': 0.805, 'Vitamin B6': 0.249, 'Vitamin B7 (Biotin)': 1.5,
        'Vitamin B9 (Folate DFE)': 15, 'Vitamin E Total': 0.05, 'Vitamin K1': 2.7, Choline: 9.9, 'Alpha-Tocopherol': 0.05
    },
    minerals: {
        Calcium: 64, Iron: 0.9, Magnesium: 54, Phosphorus: 62, Potassium: 696, Sodium: 1, Zinc: 0.44, Copper: 0.362, Manganese: 0.296,
        Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 1, Silicon: 1, Sulfur: 10, Chloride: 5, Lithium: 0.5,
        Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antinutrients: { Tannins: 50 },
    antioxidants: { 'Total Polyphenols': 250 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
