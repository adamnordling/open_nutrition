import type { SparseFoodProfile } from '../../../types/food.ts';

export const redcurrant: SparseFoodProfile = {
    id: 'redcurrant',
    displayName: 'Redcurrants',
    aliases: ['redcurrants', 'redcurrant', 'röda vinbär'],
    insights: {
        family: 'Ribes rubrum',
        tags: ['Fiber', 'Vitamin C', 'Tart'],
        superpower: 'Fiber and vitamin C for few calories.',
        nuance: 'Sour, so often eaten with sugar.',
        prepTip: 'Strip off the stalks with a fork.'
    },
    general: { Calories: 56, Water: 84 },
    carbohydrates: {
        'Total Carbohydrates': 13.8, 'Soluble Fiber': 1.2, 'Insoluble Fiber': 3.1, 'Total Sugars': 7.4, Sucrose: 0.6, Glucose: 3.2,
        Fructose: 3.5
    },
    lipids: {
        'Total Fat': 0.2, 'Saturated Fat': 0.017, 'Monounsaturated Fat': 0.028, 'Polyunsaturated Fat': 0.088, 'Omega-3 Total': 0.035,
        ALA: 0.035, 'Omega-6 Total': 0.053, LA: 0.053
    },
    proteins_and_aminos: {
        'Total Protein': 1.4, Tryptophan: 0.018, Threonine: 0.05, Isoleucine: 0.05, Leucine: 0.09, Lysine: 0.06, Methionine: 0.02,
        Cystine: 0.02, Phenylalanine: 0.05, Tyrosine: 0.03, Valine: 0.06, Histidine: 0.03, Alanine: 0.07, Arginine: 0.09,
        'Aspartic Acid': 0.18, 'Glutamic Acid': 0.25, Glycine: 0.06, Proline: 0.06, Serine: 0.06
    },
    organic_acids: { 'Citric Acid': 2000, 'Malic Acid': 300 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 2, 'Beta-Carotene': 25, 'Vitamin B1 (Thiamine)': 0.04, 'Vitamin B2 (Riboflavin)': 0.05,
        'Vitamin B3 (Niacin)': 0.1, 'Vitamin B5 (Pantothenic Acid)': 0.064, 'Vitamin B6': 0.07, 'Vitamin B7 (Biotin)': 2.6,
        'Vitamin B9 (Folate DFE)': 8, 'Vitamin C': 41, 'Vitamin E Total': 0.1, 'Vitamin K1': 11, Choline: 7.6, 'Alpha-Tocopherol': 0.1
    },
    minerals: {
        Calcium: 33, Iron: 1, Magnesium: 13, Phosphorus: 44, Potassium: 275, Sodium: 1, Zinc: 0.23, Copper: 0.107, Manganese: 0.186,
        Selenium: 0.6, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 200, Anthocyanins: 18 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
