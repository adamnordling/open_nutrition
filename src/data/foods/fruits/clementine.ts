import type { SparseFoodProfile } from '../../../types/food.ts';

export const clementine: SparseFoodProfile = {
    id: 'clementine',
    displayName: 'Clementine / Mandarin',
    aliases: ['clementine', 'mandarin', 'tangerine', 'klementin', 'satsuma'],
    insights: {
        family: 'Citrus reticulata',
        tags: ['Vitamin C', 'Cryptoxanthin', 'Snack'],
        superpower: 'Easy to peel and rich in vitamin C and beta-cryptoxanthin.',
        nuance: 'Small, so it is easy to eat several.',
        prepTip: 'The white pith holds fiber and flavonoids.'
    },
    general: { Calories: 50, Water: 85.5 },
    carbohydrates: {
        'Total Carbohydrates': 12.6, 'Soluble Fiber': 0.6, 'Insoluble Fiber': 1.1, 'Total Sugars': 10, Sucrose: 5.5, Glucose: 2,
        Fructose: 2.4
    },
    lipids: {
        'Total Fat': 0.23, 'Saturated Fat': 0.03, 'Monounsaturated Fat': 0.055, 'Polyunsaturated Fat': 0.054, 'Omega-3 Total': 0.014,
        ALA: 0.014, 'Omega-6 Total': 0.04, LA: 0.04
    },
    proteins_and_aminos: {
        'Total Protein': 0.83, Tryptophan: 0.002, Threonine: 0.016, Isoleucine: 0.017, Leucine: 0.028, Lysine: 0.032,
        Methionine: 0.002, Cystine: 0.008, Phenylalanine: 0.018, Tyrosine: 0.015, Valine: 0.021, Histidine: 0.017, Alanine: 0.029,
        Arginine: 0.068, 'Aspartic Acid': 0.129, 'Glutamic Acid': 0.061, Glycine: 0.02, Proline: 0.085, Serine: 0.031
    },
    organic_acids: { 'Citric Acid': 850, 'Malic Acid': 180 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 30, 'Beta-Carotene': 155, 'Vitamin B1 (Thiamine)': 0.07, 'Vitamin B2 (Riboflavin)': 0.035,
        'Vitamin B3 (Niacin)': 0.5, 'Vitamin B5 (Pantothenic Acid)': 0.2, 'Vitamin B6': 0.076, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 20, 'Vitamin C': 45, 'Vitamin E Total': 0.2, Choline: 12, 'Alpha-Tocopherol': 0.2,
        'Beta-Cryptoxanthin': 407
    },
    minerals: {
        Calcium: 33, Iron: 0.14, Magnesium: 11, Phosphorus: 20, Potassium: 170, Sodium: 2, Zinc: 0.07, Copper: 0.042, Manganese: 0.035,
        Selenium: 0.1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 190, 'Total Flavonoids': 40 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
