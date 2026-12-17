import type { SparseFoodProfile } from '../../../types/food.ts';

export const cloudberry: SparseFoodProfile = {
    id: 'cloudberry',
    displayName: 'Cloudberries',
    aliases: ['cloudberries', 'cloudberry', 'hjortron'],
    insights: {
        family: 'Rubus chamaemorus',
        tags: ['Vitamin C', 'Ellagitannins', 'Vitamin E'],
        superpower: 'A rare Nordic berry, very high in vitamin C and ellagitannins.',
        nuance: 'Mostly eaten as sweetened jam; these are raw values.',
        prepTip: 'Freezes very well.'
    },
    general: { Calories: 51, Water: 83 },
    carbohydrates: {
        'Total Carbohydrates': 11.4, 'Soluble Fiber': 1, 'Insoluble Fiber': 5.3, 'Total Sugars': 5, Sucrose: 0.3, Glucose: 2.4,
        Fructose: 2.2
    },
    lipids: {
        'Total Fat': 0.9, 'Saturated Fat': 0.08, 'Monounsaturated Fat': 0.12, 'Polyunsaturated Fat': 0.7, 'Omega-3 Total': 0.3,
        ALA: 0.3, 'Omega-6 Total': 0.4, LA: 0.4
    },
    proteins_and_aminos: {
        'Total Protein': 1.4, Tryptophan: 0.015, Threonine: 0.04, Isoleucine: 0.045, Leucine: 0.08, Lysine: 0.055, Methionine: 0.015,
        Cystine: 0.018, Phenylalanine: 0.05, Tyrosine: 0.022, Valine: 0.055, Histidine: 0.022, Alanine: 0.07, Arginine: 0.075,
        'Aspartic Acid': 0.16, 'Glutamic Acid': 0.22, Glycine: 0.055, Proline: 0.048, Serine: 0.055
    },
    organic_acids: { 'Citric Acid': 600, 'Malic Acid': 800 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 22, 'Beta-Carotene': 260, 'Vitamin B1 (Thiamine)': 0.03, 'Vitamin B2 (Riboflavin)': 0.05,
        'Vitamin B3 (Niacin)': 0.8, 'Vitamin B5 (Pantothenic Acid)': 0.2, 'Vitamin B6': 0.05, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 30, 'Vitamin C': 100, 'Vitamin E Total': 3, 'Vitamin K1': 10, Choline: 10, 'Alpha-Tocopherol': 3
    },
    minerals: {
        Calcium: 17, Iron: 0.7, Magnesium: 29, Phosphorus: 35, Potassium: 170, Sodium: 1, Zinc: 0.5, Copper: 0.09, Manganese: 0.6,
        Selenium: 0.2, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 500, Ellagitannins: 300 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
