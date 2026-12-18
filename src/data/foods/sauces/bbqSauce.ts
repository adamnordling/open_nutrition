import type { SparseFoodProfile } from '../../../types/food.ts';

export const bbqSauce: SparseFoodProfile = {
    id: 'bbq_sauce',
    displayName: 'Barbecue Sauce',
    aliases: ['bbq sauce', 'barbecue sauce', 'grillsås'],
    insights: {
        family: 'Sweet tomato-based condiment',
        tags: ['High Sugar', 'High Sodium', 'Lycopene'],
        superpower: 'Tomato base provides some lycopene, but it is mostly a sugar and salt delivery vehicle.',
        nuance: 'About 33 g sugar and 1000 mg sodium per 100 g.',
        prepTip: 'Use as a glaze at the end of cooking to limit burning and acrylamide-like compounds.'
    },
    general: {
        Calories: 172,
        Water: 61
    },
    carbohydrates: {
        'Total Carbohydrates': 40.8,
        'Soluble Fiber': 0.2,
        'Insoluble Fiber': 0.7,
        'Total Sugars': 33
    },
    lipids: {
        'Total Fat': 0.6
    },
    proteins_and_aminos: {
        'Total Protein': 0.8,
        Tryptophan: 0.01,
        Threonine: 0.032,
        Isoleucine: 0.032,
        Leucine: 0.056,
        Lysine: 0.05,
        Methionine: 0.014,
        Cystine: 0.014,
        Phenylalanine: 0.032,
        Tyrosine: 0.024,
        Valine: 0.044,
        Histidine: 0.02,
        Alanine: 0.048,
        Arginine: 0.072,
        'Aspartic Acid': 0.072,
        'Glutamic Acid': 0.136,
        Glycine: 0.048,
        Proline: 0.04,
        Serine: 0.04
    },
    nucleic_acids_and_purines: {
        'Total Purines': 8
    },
    vitamins: {
        Lycopene: 3000,
        'Vitamin C': 1,
        'Vitamin K1': 3
    },
    minerals: {
        Calcium: 30,
        Iron: 1,
        Magnesium: 15,
        Phosphorus: 25,
        Potassium: 213,
        Sodium: 1027,
        Sulfur: 7,
        Chloride: 1540.5
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
