import type { SparseFoodProfile } from '../../../types/food.ts';

export const mustard: SparseFoodProfile = {
    id: 'mustard',
    displayName: 'Mustard (Prepared, Yellow)',
    aliases: ['mustard', 'yellow mustard', 'dijon mustard', 'prepared mustard', 'senap'],
    insights: {
        family: 'Condiment from mustard seed and vinegar',
        tags: ['Low Calorie', 'Glucosinolates', 'Selenium'],
        superpower:
            'A low-calorie flavoring made from mustard seed, with selenium and glucosinolate-derived compounds.',
        nuance: 'High in sodium (about 1100 mg per 100 g); some versions have added sugar.',
        prepTip: 'Adding mustard to cooked broccoli restores sulforaphane formation.'
    },
    general: {
        Calories: 60,
        Water: 80
    },
    carbohydrates: {
        'Total Carbohydrates': 5.8,
        'Soluble Fiber': 1,
        'Insoluble Fiber': 3,
        'Total Sugars': 1
    },
    lipids: {
        'Total Fat': 3.3
    },
    proteins_and_aminos: {
        'Total Protein': 3.7,
        Tryptophan: 0.044,
        Threonine: 0.148,
        Isoleucine: 0.148,
        Leucine: 0.259,
        Lysine: 0.233,
        Methionine: 0.067,
        Cystine: 0.067,
        Phenylalanine: 0.148,
        Tyrosine: 0.111,
        Valine: 0.204,
        Histidine: 0.093,
        Alanine: 0.222,
        Arginine: 0.333,
        'Aspartic Acid': 0.333,
        'Glutamic Acid': 0.629,
        Glycine: 0.222,
        Proline: 0.185,
        Serine: 0.185
    },
    organic_acids: {
        'Acetic Acid': 500
    },
    nucleic_acids_and_purines: {
        'Total Purines': 20
    },
    vitamins: {
        'Vitamin C': 0.5,
        'Vitamin E Total': 1.2,
        'Vitamin K1': 1.5
    },
    minerals: {
        Calcium: 63,
        Iron: 1.5,
        Magnesium: 48,
        Phosphorus: 108,
        Potassium: 152,
        Sodium: 1135,
        Selenium: 24,
        Sulfur: 33,
        Chloride: 1702.5
    },
    antioxidants: {
        'Total Polyphenols': 100,
        Sulforaphane: 1
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
