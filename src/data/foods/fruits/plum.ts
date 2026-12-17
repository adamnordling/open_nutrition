import type { SparseFoodProfile } from '../../../types/food.ts';

export const plum: SparseFoodProfile = {
    id: 'plum',
    displayName: 'Plum',
    aliases: ['plum', 'plums', 'plommon'],
    insights: {
        family: 'Prunus domestica',
        tags: ['Sorbitol', 'Polyphenols', 'Gentle on bowels'],
        superpower: 'Polyphenols and sorbitol that keep digestion moving.',
        nuance: 'Can cause bloating in larger amounts.',
        prepTip: 'Ripe ones give slightly to pressure.'
    },
    general: { Calories: 46, Water: 87 },
    carbohydrates: {
        'Total Carbohydrates': 11.4, 'Soluble Fiber': 0.7, 'Insoluble Fiber': 0.7, 'Total Sugars': 9.9, Sucrose: 1.6, Glucose: 5.1,
        Fructose: 3.1, 'Total Sugar Alcohols': 1, Sorbitol: 1
    },
    lipids: {
        'Total Fat': 0.28, 'Saturated Fat': 0.017, 'Monounsaturated Fat': 0.134, 'Polyunsaturated Fat': 0.044, 'Omega-6 Total': 0.044,
        LA: 0.044
    },
    proteins_and_aminos: {
        'Total Protein': 0.7, Tryptophan: 0.009, Threonine: 0.01, Isoleucine: 0.014, Leucine: 0.015, Lysine: 0.016, Methionine: 0.008,
        Cystine: 0.002, Phenylalanine: 0.014, Tyrosine: 0.008, Valine: 0.016, Histidine: 0.009, Alanine: 0.028, Arginine: 0.009,
        'Aspartic Acid': 0.352, 'Glutamic Acid': 0.035, Glycine: 0.009, Proline: 0.027, Serine: 0.023
    },
    organic_acids: { 'Malic Acid': 1100 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 16, 'Beta-Carotene': 190, 'Vitamin B1 (Thiamine)': 0.028, 'Vitamin B2 (Riboflavin)': 0.026,
        'Vitamin B3 (Niacin)': 0.417, 'Vitamin B5 (Pantothenic Acid)': 0.135, 'Vitamin B6': 0.029, 'Vitamin B7 (Biotin)': 0.4,
        'Vitamin B9 (Folate DFE)': 5, 'Vitamin C': 9.5, 'Vitamin E Total': 0.26, 'Vitamin K1': 6.4, Choline: 1.9,
        'Alpha-Tocopherol': 0.26, 'Lutein & Zeaxanthin': 73
    },
    minerals: {
        Calcium: 6, Iron: 0.17, Magnesium: 7, Phosphorus: 16, Potassium: 157, Zinc: 0.1, Copper: 0.057, Manganese: 0.052, Iodine: 1,
        Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5, Lithium: 0.5, Vanadium: 0.1,
        Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 250, Anthocyanins: 20, 'Chlorogenic Acid': 40 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
