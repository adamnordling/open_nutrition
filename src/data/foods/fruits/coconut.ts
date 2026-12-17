import type { SparseFoodProfile } from '../../../types/food.ts';

export const coconut: SparseFoodProfile = {
    id: 'coconut',
    displayName: 'Coconut (Fresh Flesh)',
    aliases: ['coconut', 'kokosnöt'],
    insights: {
        family: 'Cocos nucifera',
        tags: ['Saturated fat', 'Fiber', 'Manganese'],
        superpower: 'Fiber-rich flesh with manganese and copper.',
        nuance: 'Mostly saturated fat and calorie-dense.',
        prepTip: 'Grate fresh over fruit or porridge.'
    },
    general: { Calories: 354, Water: 47 },
    carbohydrates: {
        'Total Carbohydrates': 15.2, 'Soluble Fiber': 0.6, 'Insoluble Fiber': 8.4, 'Total Sugars': 6.2, Sucrose: 4.3, Glucose: 1,
        Fructose: 0.9
    },
    lipids: {
        'Total Fat': 33.5, 'Saturated Fat': 29.7, 'Monounsaturated Fat': 1.43, 'Polyunsaturated Fat': 0.37, 'Omega-6 Total': 0.37,
        LA: 0.37, 'Caprylic Acid (C8:0)': 2350, 'Capric Acid (C10:0)': 1860, 'Lauric Acid (C12:0)': 14860,
        'Myristic Acid (C14:0)': 5870, 'Palmitic Acid (C16:0)': 2840, 'Stearic Acid (C18:0)': 1730
    },
    proteins_and_aminos: {
        'Total Protein': 3.33, Tryptophan: 0.039, Threonine: 0.121, Isoleucine: 0.131, Leucine: 0.247, Lysine: 0.147,
        Methionine: 0.062, Cystine: 0.066, Phenylalanine: 0.169, Tyrosine: 0.103, Valine: 0.202, Histidine: 0.077, Alanine: 0.17,
        Arginine: 0.546, 'Aspartic Acid': 0.325, 'Glutamic Acid': 0.761, Glycine: 0.158, Proline: 0.138, Serine: 0.172
    },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.066, 'Vitamin B2 (Riboflavin)': 0.02, 'Vitamin B3 (Niacin)': 0.54,
        'Vitamin B5 (Pantothenic Acid)': 0.3, 'Vitamin B6': 0.054, 'Vitamin B7 (Biotin)': 2, 'Vitamin B9 (Folate DFE)': 26,
        'Vitamin C': 3.3, 'Vitamin E Total': 0.24, 'Vitamin K1': 0.2, Choline: 12.1, 'Alpha-Tocopherol': 0.24
    },
    minerals: {
        Calcium: 14, Iron: 2.43, Magnesium: 32, Phosphorus: 113, Potassium: 356, Sodium: 20, Zinc: 1.1, Copper: 0.435, Manganese: 1.5,
        Selenium: 10.1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
