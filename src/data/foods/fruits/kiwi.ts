import type { SparseFoodProfile } from '../../../types/food.ts';

export const kiwi: SparseFoodProfile = {
    id: 'kiwi',
    displayName: 'Kiwi (Green)',
    aliases: ['kiwi', 'kiwifruit'],
    insights: {
        family: 'Actinidia deliciosa',
        tags: ['Vitamin C', 'Vitamin K', 'Digestion'],
        superpower: 'Very high vitamin C and fiber; two a day help regularity.',
        nuance: 'A fairly common allergen.',
        prepTip: 'The skin is edible and adds fiber.'
    },
    general: { Calories: 61, Water: 83 },
    carbohydrates: {
        'Total Carbohydrates': 14.7, 'Soluble Fiber': 0.8, 'Insoluble Fiber': 2.2, 'Total Sugars': 9, Sucrose: 0.15, Glucose: 4.1,
        Fructose: 4.4
    },
    lipids: {
        'Total Fat': 0.52, 'Saturated Fat': 0.029, 'Monounsaturated Fat': 0.047, 'Polyunsaturated Fat': 0.288, 'Omega-3 Total': 0.042,
        ALA: 0.042, 'Omega-6 Total': 0.246, LA: 0.246
    },
    proteins_and_aminos: {
        'Total Protein': 1.14, Tryptophan: 0.015, Threonine: 0.047, Isoleucine: 0.051, Leucine: 0.066, Lysine: 0.061,
        Methionine: 0.024, Cystine: 0.031, Phenylalanine: 0.044, Tyrosine: 0.034, Valine: 0.057, Histidine: 0.027, Alanine: 0.053,
        Arginine: 0.081, 'Aspartic Acid': 0.126, 'Glutamic Acid': 0.184, Glycine: 0.063, Proline: 0.045, Serine: 0.053
    },
    organic_acids: { 'Citric Acid': 1000, 'Malic Acid': 200 },
    biogenic_amines: { Histamine: 0.1 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 4, 'Beta-Carotene': 52, 'Vitamin B1 (Thiamine)': 0.027, 'Vitamin B2 (Riboflavin)': 0.025,
        'Vitamin B3 (Niacin)': 0.341, 'Vitamin B5 (Pantothenic Acid)': 0.183, 'Vitamin B6': 0.063, 'Vitamin B7 (Biotin)': 1.4,
        'Vitamin B9 (Folate DFE)': 25, 'Vitamin C': 92.7, 'Vitamin E Total': 1.46, 'Vitamin K1': 40.3, Choline: 7.8,
        'Alpha-Tocopherol': 1.46, 'Lutein & Zeaxanthin': 122
    },
    minerals: {
        Calcium: 34, Iron: 0.31, Magnesium: 17, Phosphorus: 34, Potassium: 312, Sodium: 3, Zinc: 0.14, Copper: 0.13, Manganese: 0.098,
        Selenium: 0.2, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antinutrients: { 'Oxalic Acid': 25 },
    antioxidants: { 'Total Polyphenols': 180 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
