import type { SparseFoodProfile } from '../../../types/food.ts';

export const raisins: SparseFoodProfile = {
    id: 'raisins',
    displayName: 'Raisins',
    aliases: ['raisins', 'russin'],
    insights: {
        family: 'Vitis vinifera (dried)',
        tags: ['Quick fuel', 'Potassium', 'Boron'],
        superpower: 'Handy energy with potassium, iron and boron.',
        nuance: 'Sticks to teeth; toxic to dogs.',
        prepTip: 'Pair with nuts to slow the sugar.'
    },
    general: { Calories: 299, Water: 15.4 },
    carbohydrates: {
        'Total Carbohydrates': 79.2, 'Soluble Fiber': 1.5, 'Insoluble Fiber': 2.2, 'Total Sugars': 59.2, Sucrose: 0.5, Glucose: 27.8,
        Fructose: 29.7, Inulin: 0.5, FOS: 0.3
    },
    lipids: {
        'Total Fat': 0.46, 'Saturated Fat': 0.058, 'Monounsaturated Fat': 0.051, 'Polyunsaturated Fat': 0.037, 'Omega-3 Total': 0.007,
        ALA: 0.007, 'Omega-6 Total': 0.03, LA: 0.03
    },
    proteins_and_aminos: {
        'Total Protein': 3.07, Tryptophan: 0.05, Threonine: 0.077, Isoleucine: 0.057, Leucine: 0.096, Lysine: 0.084, Methionine: 0.077,
        Cystine: 0.019, Phenylalanine: 0.065, Tyrosine: 0.012, Valine: 0.083, Histidine: 0.072, Alanine: 0.083, Arginine: 0.413,
        'Aspartic Acid': 0.078, 'Glutamic Acid': 0.13, Glycine: 0.07, Proline: 0.122, Serine: 0.078
    },
    organic_acids: { 'Malic Acid': 1000 },
    nucleic_acids_and_purines: { 'Total Purines': 40 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.106, 'Vitamin B2 (Riboflavin)': 0.125, 'Vitamin B3 (Niacin)': 0.766,
        'Vitamin B5 (Pantothenic Acid)': 0.095, 'Vitamin B6': 0.174, 'Vitamin B7 (Biotin)': 2, 'Vitamin B9 (Folate DFE)': 5,
        'Vitamin C': 2.3, 'Vitamin E Total': 0.12, 'Vitamin K1': 3.5, Choline: 11.1, 'Alpha-Tocopherol': 0.12
    },
    minerals: {
        Calcium: 50, Iron: 1.88, Magnesium: 32, Phosphorus: 101, Potassium: 749, Sodium: 11, Zinc: 0.22, Copper: 0.318,
        Manganese: 0.299, Selenium: 0.6, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 2.5, Silicon: 1, Sulfur: 10,
        Chloride: 5, Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 250, Resveratrol: 0.02 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
