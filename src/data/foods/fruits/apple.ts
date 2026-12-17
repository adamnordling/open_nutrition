import type { SparseFoodProfile } from '../../../types/food.ts';

export const apple: SparseFoodProfile = {
    id: 'apple',
    displayName: 'Apple (Raw, With Skin)',
    aliases: ['apple', 'äpple'],
    insights: {
        family: 'Malus domestica (pome)',
        tags: ['Pectin', 'Quercetin', 'Filling'],
        superpower: 'Pectin fiber and skin polyphenols feed gut bacteria and keep you full.',
        nuance: 'High in fructose and sorbitol for people with IBS.',
        prepTip: 'Eat the skin.'
    },
    general: { Calories: 52, Water: 85.6 },
    carbohydrates: {
        'Total Carbohydrates': 13.8, 'Soluble Fiber': 1, 'Insoluble Fiber': 1.4, 'Total Sugars': 10.4, Sucrose: 2.1, Glucose: 2.4,
        Fructose: 5.9, Pectin: 0.6, 'Total Sugar Alcohols': 0.5, Sorbitol: 0.5
    },
    lipids: {
        'Total Fat': 0.17, 'Saturated Fat': 0.028, 'Monounsaturated Fat': 0.007, 'Polyunsaturated Fat': 0.052, 'Omega-3 Total': 0.009,
        ALA: 0.009, 'Omega-6 Total': 0.043, LA: 0.043
    },
    proteins_and_aminos: {
        'Total Protein': 0.26, Tryptophan: 0.001, Threonine: 0.006, Isoleucine: 0.006, Leucine: 0.013, Lysine: 0.012,
        Methionine: 0.001, Cystine: 0.001, Phenylalanine: 0.006, Tyrosine: 0.001, Valine: 0.012, Histidine: 0.005, Alanine: 0.011,
        Arginine: 0.006, 'Aspartic Acid': 0.07, 'Glutamic Acid': 0.025, Glycine: 0.009, Proline: 0.006, Serine: 0.01
    },
    organic_acids: { 'Malic Acid': 500, 'Citric Acid': 20 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 2, 'Beta-Carotene': 27, 'Vitamin B1 (Thiamine)': 0.017, 'Vitamin B2 (Riboflavin)': 0.026,
        'Vitamin B3 (Niacin)': 0.091, 'Vitamin B5 (Pantothenic Acid)': 0.061, 'Vitamin B6': 0.041, 'Vitamin B7 (Biotin)': 1.3,
        'Vitamin B9 (Folate DFE)': 3, 'Vitamin C': 4.6, 'Vitamin E Total': 0.18, 'Vitamin K1': 2.2, Choline: 3.4,
        'Alpha-Tocopherol': 0.18
    },
    minerals: {
        Calcium: 6, Iron: 0.12, Magnesium: 5, Phosphorus: 11, Potassium: 107, Sodium: 1, Zinc: 0.04, Copper: 0.027, Manganese: 0.035,
        Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5, Lithium: 0.5,
        Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 200, 'Total Flavonoids': 30, Quercetin: 4.4, Anthocyanins: 2, 'Chlorogenic Acid': 15, 'Ursolic Acid': 50 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
