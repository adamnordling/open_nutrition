import type { SparseFoodProfile } from '../../../types/food.ts';

export const papaya: SparseFoodProfile = {
    id: 'papaya',
    displayName: 'Papaya',
    aliases: ['papaya'],
    insights: {
        family: 'Carica papaya',
        tags: ['Vitamin C', 'Papain', 'Lycopene'],
        superpower: 'Lots of vitamin C, lycopene and the digestive enzyme papain.',
        nuance: 'Unripe papaya is unsafe in pregnancy.',
        prepTip: 'A squeeze of lime suits it.'
    },
    general: { Calories: 43, Water: 88 },
    carbohydrates: { 'Total Carbohydrates': 10.8, 'Soluble Fiber': 0.5, 'Insoluble Fiber': 1.2, 'Total Sugars': 7.8, Glucose: 4.1, Fructose: 3.7 },
    lipids: {
        'Total Fat': 0.26, 'Saturated Fat': 0.081, 'Monounsaturated Fat': 0.072, 'Polyunsaturated Fat': 0.058, 'Omega-3 Total': 0.047,
        ALA: 0.047, 'Omega-6 Total': 0.011, LA: 0.011
    },
    proteins_and_aminos: {
        'Total Protein': 0.47, Tryptophan: 0.008, Threonine: 0.011, Isoleucine: 0.008, Leucine: 0.016, Lysine: 0.025,
        Methionine: 0.002, Phenylalanine: 0.009, Tyrosine: 0.005, Valine: 0.01, Histidine: 0.005, Alanine: 0.014, Arginine: 0.01,
        'Aspartic Acid': 0.049, 'Glutamic Acid': 0.033, Glycine: 0.018, Proline: 0.01, Serine: 0.015
    },
    organic_acids: { 'Citric Acid': 100 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 47, 'Beta-Carotene': 274, 'Vitamin B1 (Thiamine)': 0.023, 'Vitamin B2 (Riboflavin)': 0.027,
        'Vitamin B3 (Niacin)': 0.357, 'Vitamin B5 (Pantothenic Acid)': 0.191, 'Vitamin B6': 0.038, 'Vitamin B7 (Biotin)': 0.5,
        'Vitamin B9 (Folate DFE)': 37, 'Vitamin C': 60.9, 'Vitamin E Total': 0.3, 'Vitamin K1': 2.6, Choline: 6.1,
        'Alpha-Tocopherol': 0.3, 'Beta-Cryptoxanthin': 589, Lycopene: 1828, 'Lutein & Zeaxanthin': 89
    },
    minerals: {
        Calcium: 20, Iron: 0.25, Magnesium: 21, Phosphorus: 10, Potassium: 182, Sodium: 8, Zinc: 0.08, Copper: 0.045, Manganese: 0.04,
        Selenium: 0.6, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
