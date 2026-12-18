import type { SparseFoodProfile } from '../../../types/food.ts';

export const salsa: SparseFoodProfile = {
    id: 'salsa',
    displayName: 'Tomato Salsa',
    aliases: ['salsa', 'tomato salsa', 'salsa sauce', 'salsasås'],
    insights: {
        family: 'Tomato, onion and chilli sauce',
        tags: ['Lycopene', 'Low Calorie', 'Vitamin C'],
        superpower: 'A low-calorie tomato dip with lycopene, vitamin C and some capsaicin.',
        nuance: 'Jarred versions can be high in sodium.',
        prepTip: 'Pair with olive-oil-based dishes or avocado to absorb lycopene.'
    },
    general: {
        Calories: 36,
        Water: 86
    },
    carbohydrates: {
        'Total Carbohydrates': 7,
        'Soluble Fiber': 0.4,
        'Insoluble Fiber': 1.1,
        'Total Sugars': 3.5
    },
    lipids: {
        'Total Fat': 0.2
    },
    proteins_and_aminos: {
        'Total Protein': 1.5,
        Tryptophan: 0.018,
        Threonine: 0.06,
        Isoleucine: 0.06,
        Leucine: 0.105,
        Lysine: 0.095,
        Methionine: 0.027,
        Cystine: 0.027,
        Phenylalanine: 0.06,
        Tyrosine: 0.045,
        Valine: 0.083,
        Histidine: 0.038,
        Alanine: 0.09,
        Arginine: 0.135,
        'Aspartic Acid': 0.135,
        'Glutamic Acid': 0.255,
        Glycine: 0.09,
        Proline: 0.075,
        Serine: 0.075
    },
    nucleic_acids_and_purines: {
        'Total Purines': 8
    },
    vitamins: {
        'Vitamin A Total': 20,
        Lycopene: 2500,
        'Vitamin C': 6,
        'Vitamin K1': 5
    },
    minerals: {
        Calcium: 15,
        Iron: 0.5,
        Magnesium: 15,
        Phosphorus: 28,
        Potassium: 270,
        Sodium: 430,
        Sulfur: 14,
        Chloride: 645
    },
    antioxidants: {
        'Total Polyphenols': 40,
        Capsaicin: 1
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
