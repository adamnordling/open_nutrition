import type { SparseFoodProfile } from '../../../types/food.ts';

export const honeydew: SparseFoodProfile = {
    id: 'honeydew',
    displayName: 'Honeydew Melon',
    aliases: ['honeydew', 'honungsmelon'],
    insights: {
        family: 'Cucumis melo (gourd)',
        tags: ['Hydrating', 'Vitamin C', 'Mild'],
        superpower: 'Refreshing and gentle, with a fair amount of vitamin C.',
        nuance: 'Modest in other nutrients.',
        prepTip: 'A squeeze of lime lifts the flavour.'
    },
    general: { Calories: 36, Water: 89.8 },
    carbohydrates: {
        'Total Carbohydrates': 9.1, 'Soluble Fiber': 0.3, 'Insoluble Fiber': 0.5, 'Total Sugars': 8.1, Sucrose: 2.5, Glucose: 2.7,
        Fructose: 3
    },
    lipids: {
        'Total Fat': 0.14, 'Saturated Fat': 0.038, 'Monounsaturated Fat': 0.003, 'Polyunsaturated Fat': 0.059, 'Omega-3 Total': 0.033,
        ALA: 0.033, 'Omega-6 Total': 0.026, LA: 0.026
    },
    proteins_and_aminos: {
        'Total Protein': 0.54, Tryptophan: 0.005, Threonine: 0.013, Isoleucine: 0.013, Leucine: 0.016, Lysine: 0.018,
        Methionine: 0.005, Cystine: 0.005, Phenylalanine: 0.015, Tyrosine: 0.009, Valine: 0.018, Histidine: 0.007, Alanine: 0.046,
        Arginine: 0.015, 'Aspartic Acid': 0.086, 'Glutamic Acid': 0.129, Glycine: 0.012, Proline: 0.011, Serine: 0.02
    },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 3, 'Beta-Carotene': 30, 'Vitamin B1 (Thiamine)': 0.038, 'Vitamin B2 (Riboflavin)': 0.012,
        'Vitamin B3 (Niacin)': 0.418, 'Vitamin B5 (Pantothenic Acid)': 0.155, 'Vitamin B6': 0.088, 'Vitamin B7 (Biotin)': 0.5,
        'Vitamin B9 (Folate DFE)': 19, 'Vitamin C': 18, 'Vitamin E Total': 0.02, 'Vitamin K1': 2.9, Choline: 7.6,
        'Alpha-Tocopherol': 0.02
    },
    minerals: {
        Calcium: 6, Iron: 0.17, Magnesium: 10, Phosphorus: 11, Potassium: 228, Sodium: 18, Zinc: 0.09, Copper: 0.024, Manganese: 0.027,
        Selenium: 0.7, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
