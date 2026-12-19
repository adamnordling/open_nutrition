import type { SparseFoodProfile } from '../../../types/food.ts';

export const cayenne: SparseFoodProfile = {
    id: 'cayenne',
    displayName: 'Cayenne Pepper (Ground)',
    aliases: [
        'cayenne',
        'cayenne pepper',
        'chili powder',
        'chilli powder',
        'ground red pepper',
        'chilipulver',
        'cayennepeppar'
    ],
    insights: {
        family: 'Capsicum annuum (Solanaceae, Spice)',
        tags: ['Capsaicin', 'Vitamin A', 'Vitamin E', 'Vitamin C'],
        superpower:
            'A concentrated source of capsaicin (about 300 mg per 100 g), plus vitamin A, vitamin E and vitamin C.',
        nuance: 'A nightshade; can irritate the stomach and bowel at high doses.',
        prepTip: 'A little goes a long way; handle with gloves and avoid contact with the eyes.'
    },
    general: {
        Calories: 318,
        Water: 8.1
    },
    carbohydrates: {
        'Total Carbohydrates': 56.6,
        'Soluble Fiber': 6.8,
        'Insoluble Fiber': 20.4,
        'Total Sugars': 10.3
    },
    lipids: {
        'Total Fat': 17.3
    },
    proteins_and_aminos: {
        'Total Protein': 12,
        Tryptophan: 0.144,
        Threonine: 0.48,
        Isoleucine: 0.48,
        Leucine: 0.84,
        Lysine: 0.756,
        Methionine: 0.216,
        Cystine: 0.216,
        Phenylalanine: 0.48,
        Tyrosine: 0.36,
        Valine: 0.66,
        Histidine: 0.3,
        Alanine: 0.72,
        Arginine: 1.08,
        'Aspartic Acid': 1.08,
        'Glutamic Acid': 2.04,
        Glycine: 0.72,
        Proline: 0.6,
        Serine: 0.6
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin A Total': 2081,
        'Vitamin B1 (Thiamine)': 0.3,
        'Vitamin B2 (Riboflavin)': 0.9,
        'Vitamin B3 (Niacin)': 8.7,
        'Vitamin B6': 2.5,
        'Vitamin B9 (Folate DFE)': 106,
        'Vitamin C': 76.4,
        'Vitamin E Total': 29.8,
        'Vitamin K1': 80.3
    },
    minerals: {
        Calcium: 148,
        Iron: 7.8,
        Magnesium: 152,
        Phosphorus: 293,
        Potassium: 2014,
        Sodium: 30,
        Zinc: 2.5,
        Copper: 0.4,
        Manganese: 2,
        Selenium: 8.8,
        Sulfur: 108,
        Chloride: 45
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 50,
        Tannins: 20,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 600,
        'Total Flavonoids': 100,
        Capsaicin: 300
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
