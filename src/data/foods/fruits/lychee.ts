import type { SparseFoodProfile } from '../../../types/food.ts';

export const lychee: SparseFoodProfile = {
    id: 'lychee',
    displayName: 'Lychee',
    aliases: ['lychee', 'litchi'],
    insights: {
        family: 'Litchi chinensis',
        tags: ['Vitamin C', 'Copper', 'Sweet'],
        superpower: 'Fragrant and high in vitamin C.',
        nuance: 'Unripe lychees on an empty stomach can drop blood sugar dangerously.',
        prepTip: 'Peel just before eating.'
    },
    general: { Calories: 66, Water: 81.8 },
    carbohydrates: {
        'Total Carbohydrates': 16.5, 'Soluble Fiber': 0.4, 'Insoluble Fiber': 0.9, 'Total Sugars': 15.2, Sucrose: 6.4, Glucose: 5.2,
        Fructose: 3.2
    },
    lipids: {
        'Total Fat': 0.44, 'Saturated Fat': 0.099, 'Monounsaturated Fat': 0.12, 'Polyunsaturated Fat': 0.132, 'Omega-3 Total': 0.065,
        ALA: 0.065, 'Omega-6 Total': 0.067, LA: 0.067
    },
    proteins_and_aminos: {
        'Total Protein': 0.83, Tryptophan: 0.007, Threonine: 0.025, Isoleucine: 0.025, Leucine: 0.04, Lysine: 0.041, Methionine: 0.009,
        Cystine: 0.01, Phenylalanine: 0.025, Tyrosine: 0.015, Valine: 0.035, Histidine: 0.013, Alanine: 0.08, Arginine: 0.03,
        'Aspartic Acid': 0.07, 'Glutamic Acid': 0.09, Glycine: 0.025, Proline: 0.03, Serine: 0.04
    },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.011, 'Vitamin B2 (Riboflavin)': 0.065, 'Vitamin B3 (Niacin)': 0.603,
        'Vitamin B5 (Pantothenic Acid)': 0.25, 'Vitamin B6': 0.1, 'Vitamin B7 (Biotin)': 0.5, 'Vitamin B9 (Folate DFE)': 14,
        'Vitamin C': 71.5, 'Vitamin E Total': 0.07, 'Vitamin K1': 0.4, Choline: 7.1, 'Alpha-Tocopherol': 0.07
    },
    minerals: {
        Calcium: 5, Iron: 0.31, Magnesium: 10, Phosphorus: 31, Potassium: 171, Sodium: 1, Zinc: 0.07, Copper: 0.148, Manganese: 0.055,
        Selenium: 0.6, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 100 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
