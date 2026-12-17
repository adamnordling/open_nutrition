import type { SparseFoodProfile } from '../../../types/food.ts';

export const peach: SparseFoodProfile = {
    id: 'peach',
    displayName: 'Peach',
    aliases: ['peach', 'persika'],
    insights: {
        family: 'Prunus persica',
        tags: ['Vitamin C', 'Hydrating', 'Carotenoids'],
        superpower: 'Juicy and low in calories with some vitamin C and carotenoids.',
        nuance: 'Canned in syrup adds much sugar.',
        prepTip: 'Ripen on the counter.'
    },
    general: { Calories: 39, Water: 88.9 },
    carbohydrates: {
        'Total Carbohydrates': 9.5, 'Soluble Fiber': 0.7, 'Insoluble Fiber': 0.8, 'Total Sugars': 8.4, Sucrose: 4.8, Glucose: 2,
        Fructose: 1.5
    },
    lipids: {
        'Total Fat': 0.25, 'Saturated Fat': 0.019, 'Monounsaturated Fat': 0.067, 'Polyunsaturated Fat': 0.086, 'Omega-3 Total': 0.002,
        ALA: 0.002, 'Omega-6 Total': 0.084, LA: 0.084
    },
    proteins_and_aminos: {
        'Total Protein': 0.91, Tryptophan: 0.01, Threonine: 0.016, Isoleucine: 0.017, Leucine: 0.027, Lysine: 0.03, Methionine: 0.01,
        Cystine: 0.012, Phenylalanine: 0.019, Tyrosine: 0.014, Valine: 0.022, Histidine: 0.013, Alanine: 0.028, Arginine: 0.018,
        'Aspartic Acid': 0.418, 'Glutamic Acid': 0.056, Glycine: 0.021, Proline: 0.018, Serine: 0.032
    },
    organic_acids: { 'Malic Acid': 400, 'Citric Acid': 200 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 16, 'Beta-Carotene': 162, 'Vitamin B1 (Thiamine)': 0.024, 'Vitamin B2 (Riboflavin)': 0.031,
        'Vitamin B3 (Niacin)': 0.806, 'Vitamin B5 (Pantothenic Acid)': 0.153, 'Vitamin B6': 0.025, 'Vitamin B7 (Biotin)': 0.2,
        'Vitamin B9 (Folate DFE)': 4, 'Vitamin C': 6.6, 'Vitamin E Total': 0.73, 'Vitamin K1': 2.6, Choline: 6.1,
        'Alpha-Tocopherol': 0.73, 'Beta-Cryptoxanthin': 67, 'Lutein & Zeaxanthin': 91
    },
    minerals: {
        Calcium: 6, Iron: 0.25, Magnesium: 9, Phosphorus: 20, Potassium: 190, Zinc: 0.17, Copper: 0.068, Manganese: 0.061,
        Selenium: 0.1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 100, 'Chlorogenic Acid': 20 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
