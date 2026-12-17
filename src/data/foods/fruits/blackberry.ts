import type { SparseFoodProfile } from '../../../types/food.ts';

export const blackberry: SparseFoodProfile = {
    id: 'blackberry',
    displayName: 'Blackberries',
    aliases: ['blackberries', 'blackberry', 'björnbär'],
    insights: {
        family: 'Rubus fruticosus',
        tags: ['Fiber', 'Vitamin K', 'Anthocyanins'],
        superpower: 'Lots of fiber, vitamin K, manganese and dark pigments.',
        nuance: 'The seeds bother some people.',
        prepTip: 'Pick fully black ones.'
    },
    general: { Calories: 43, Water: 88 },
    carbohydrates: {
        'Total Carbohydrates': 9.6, 'Soluble Fiber': 1, 'Insoluble Fiber': 3.7, 'Total Sugars': 4.9, Sucrose: 0.1, Glucose: 2.3,
        Fructose: 2.4
    },
    lipids: {
        'Total Fat': 0.49, 'Saturated Fat': 0.014, 'Monounsaturated Fat': 0.047, 'Polyunsaturated Fat': 0.28, 'Omega-3 Total': 0.094,
        ALA: 0.094, 'Omega-6 Total': 0.186, LA: 0.186
    },
    proteins_and_aminos: {
        'Total Protein': 1.39, Tryptophan: 0.02, Threonine: 0.04, Isoleucine: 0.05, Leucine: 0.09, Lysine: 0.06, Methionine: 0.02,
        Cystine: 0.02, Phenylalanine: 0.05, Tyrosine: 0.03, Valine: 0.06, Histidine: 0.03, Alanine: 0.09, Arginine: 0.08,
        'Aspartic Acid': 0.2, 'Glutamic Acid': 0.26, Glycine: 0.07, Proline: 0.06, Serine: 0.07
    },
    organic_acids: { 'Malic Acid': 200, 'Citric Acid': 50 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 11, 'Beta-Carotene': 128, 'Vitamin B1 (Thiamine)': 0.02, 'Vitamin B2 (Riboflavin)': 0.026,
        'Vitamin B3 (Niacin)': 0.646, 'Vitamin B5 (Pantothenic Acid)': 0.276, 'Vitamin B6': 0.03, 'Vitamin B7 (Biotin)': 0.4,
        'Vitamin B9 (Folate DFE)': 25, 'Vitamin C': 21, 'Vitamin E Total': 1.17, 'Vitamin K1': 19.8, Choline: 8.5,
        'Alpha-Tocopherol': 1.17, 'Lutein & Zeaxanthin': 118
    },
    minerals: {
        Calcium: 29, Iron: 0.62, Magnesium: 20, Phosphorus: 22, Potassium: 162, Sodium: 1, Zinc: 0.53, Copper: 0.165, Manganese: 0.65,
        Selenium: 0.4, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 500, Anthocyanins: 140, Ellagitannins: 150, Quercetin: 3.6 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
