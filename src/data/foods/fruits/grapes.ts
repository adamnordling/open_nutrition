import type { SparseFoodProfile } from '../../../types/food.ts';

export const grapes: SparseFoodProfile = {
    id: 'grapes',
    displayName: 'Grapes (Red or Green)',
    aliases: ['grapes', 'vindruvor', 'druvor'],
    insights: {
        family: 'Vitis vinifera',
        tags: ['Resveratrol', 'Hydrating', 'Sugary'],
        superpower: 'Red grapes carry resveratrol and anthocyanins in the skin.',
        nuance: 'Easy to eat a lot of sugar. Toxic to dogs.',
        prepTip: 'Freeze them for a cold snack.'
    },
    general: { Calories: 69, Water: 80.5 },
    carbohydrates: {
        'Total Carbohydrates': 18.1, 'Soluble Fiber': 0.3, 'Insoluble Fiber': 0.6, 'Total Sugars': 15.5, Sucrose: 0.15, Glucose: 7.2,
        Fructose: 8.1
    },
    lipids: {
        'Total Fat': 0.16, 'Saturated Fat': 0.054, 'Monounsaturated Fat': 0.007, 'Polyunsaturated Fat': 0.048, 'Omega-3 Total': 0.011,
        ALA: 0.011, 'Omega-6 Total': 0.037, LA: 0.037
    },
    proteins_and_aminos: {
        'Total Protein': 0.72, Tryptophan: 0.011, Threonine: 0.017, Isoleucine: 0.011, Leucine: 0.013, Lysine: 0.014,
        Methionine: 0.021, Cystine: 0.01, Phenylalanine: 0.013, Tyrosine: 0.011, Valine: 0.017, Histidine: 0.023, Alanine: 0.026,
        Arginine: 0.13, 'Aspartic Acid': 0.026, 'Glutamic Acid': 0.092, Glycine: 0.009, Proline: 0.021, Serine: 0.03
    },
    organic_acids: { 'Malic Acid': 250, 'Citric Acid': 30 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 3, 'Beta-Carotene': 39, 'Vitamin B1 (Thiamine)': 0.069, 'Vitamin B2 (Riboflavin)': 0.07,
        'Vitamin B3 (Niacin)': 0.188, 'Vitamin B5 (Pantothenic Acid)': 0.05, 'Vitamin B6': 0.086, 'Vitamin B7 (Biotin)': 1.5,
        'Vitamin B9 (Folate DFE)': 2, 'Vitamin C': 3.2, 'Vitamin E Total': 0.19, 'Vitamin K1': 14.6, Choline: 5.6,
        'Alpha-Tocopherol': 0.19
    },
    minerals: {
        Calcium: 10, Iron: 0.36, Magnesium: 7, Phosphorus: 20, Potassium: 191, Sodium: 2, Zinc: 0.07, Copper: 0.127, Manganese: 0.071,
        Selenium: 0.1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.5, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 190, Resveratrol: 0.2, Anthocyanins: 25, 'Total Flavonoids': 30, Melatonin: 0.001 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
