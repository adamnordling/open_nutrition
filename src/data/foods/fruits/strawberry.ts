import type { SparseFoodProfile } from '../../../types/food.ts';

export const strawberry: SparseFoodProfile = {
    id: 'strawberry',
    displayName: 'Strawberries',
    aliases: ['strawberries', 'strawberry', 'jordgubbar', 'jordgubbe'],
    insights: {
        family: 'Fragaria × ananassa',
        tags: ['Vitamin C', 'Low sugar', 'Ellagitannins'],
        superpower: 'More vitamin C than oranges by weight, with few calories.',
        nuance: 'A common carrier of pesticide residue; rinse well.',
        prepTip: 'Rinse before removing the stems.'
    },
    general: { Calories: 32, Water: 91 },
    carbohydrates: {
        'Total Carbohydrates': 7.7, 'Soluble Fiber': 0.7, 'Insoluble Fiber': 1.3, 'Total Sugars': 4.9, Sucrose: 0.5, Glucose: 2,
        Fructose: 2.4
    },
    lipids: {
        'Total Fat': 0.3, 'Saturated Fat': 0.015, 'Monounsaturated Fat': 0.043, 'Polyunsaturated Fat': 0.155, 'Omega-3 Total': 0.065,
        ALA: 0.065, 'Omega-6 Total': 0.09, LA: 0.09
    },
    proteins_and_aminos: {
        'Total Protein': 0.67, Tryptophan: 0.008, Threonine: 0.02, Isoleucine: 0.016, Leucine: 0.034, Lysine: 0.026, Methionine: 0.002,
        Cystine: 0.006, Phenylalanine: 0.019, Tyrosine: 0.022, Valine: 0.019, Histidine: 0.012, Alanine: 0.033, Arginine: 0.028,
        'Aspartic Acid': 0.149, 'Glutamic Acid': 0.098, Glycine: 0.026, Proline: 0.02, Serine: 0.025
    },
    organic_acids: { 'Citric Acid': 700, 'Malic Acid': 200, 'Salicylic Acid': 1.4 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 1, 'Beta-Carotene': 7, 'Vitamin B1 (Thiamine)': 0.024, 'Vitamin B2 (Riboflavin)': 0.022,
        'Vitamin B3 (Niacin)': 0.386, 'Vitamin B5 (Pantothenic Acid)': 0.125, 'Vitamin B6': 0.047, 'Vitamin B7 (Biotin)': 1.1,
        'Vitamin B9 (Folate DFE)': 24, 'Vitamin C': 58.8, 'Vitamin E Total': 0.29, 'Vitamin K1': 2.2, Choline: 5.7,
        'Alpha-Tocopherol': 0.29
    },
    minerals: {
        Calcium: 16, Iron: 0.41, Magnesium: 13, Phosphorus: 24, Potassium: 153, Sodium: 1, Zinc: 0.14, Copper: 0.048, Manganese: 0.39,
        Selenium: 0.4, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    cellular_bioactives: { 'Dietary Nitrate': 15 },
    antinutrients: { 'Oxalic Acid': 15 },
    antioxidants: { 'Total Polyphenols': 250, Ellagitannins: 75, Anthocyanins: 35, Fisetin: 16, Quercetin: 1.1 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
