import type { SparseFoodProfile } from '../../../types/food.ts';

export const coriander: SparseFoodProfile = {
    id: 'coriander_seed',
    displayName: 'Coriander Seed',
    aliases: ['coriander seed', 'coriander', 'ground coriander', 'koriander', 'korianderfrö'],
    insights: {
        family: 'Coriandrum sativum (Apiaceae, Spice)',
        tags: ['Iron', 'Calcium', 'Manganese', 'Fiber'],
        superpower: 'The dried seed is rich in fiber, iron, calcium and magnesium, with a citrusy, warm flavor.',
        nuance: 'Typical serving is under 2 g.',
        prepTip: 'Toast whole seeds before grinding.'
    },
    general: {
        Calories: 298,
        Water: 8.9
    },
    carbohydrates: {
        'Total Carbohydrates': 55,
        'Soluble Fiber': 10.5,
        'Insoluble Fiber': 31.4
    },
    lipids: {
        'Total Fat': 17.8
    },
    proteins_and_aminos: {
        'Total Protein': 12.4,
        Tryptophan: 0.149,
        Threonine: 0.496,
        Isoleucine: 0.496,
        Leucine: 0.868,
        Lysine: 0.781,
        Methionine: 0.223,
        Cystine: 0.223,
        Phenylalanine: 0.496,
        Tyrosine: 0.372,
        Valine: 0.682,
        Histidine: 0.31,
        Alanine: 0.744,
        Arginine: 1.116,
        'Aspartic Acid': 1.116,
        'Glutamic Acid': 2.108,
        Glycine: 0.744,
        Proline: 0.62,
        Serine: 0.62
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.2,
        'Vitamin B2 (Riboflavin)': 0.3,
        'Vitamin B3 (Niacin)': 2.1,
        'Vitamin B6': 0.6,
        'Vitamin C': 21,
        'Vitamin K1': 310
    },
    minerals: {
        Calcium: 709,
        Iron: 16.3,
        Magnesium: 330,
        Phosphorus: 409,
        Potassium: 1267,
        Sodium: 35,
        Zinc: 4.7,
        Copper: 0.9,
        Manganese: 1.9,
        Selenium: 26.2,
        Sulfur: 112,
        Chloride: 52.5
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 50,
        Tannins: 50,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 300,
        'Total Flavonoids': 30
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
