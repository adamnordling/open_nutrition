import type { SparseFoodProfile } from '../../../types/food.ts';

export const blackPepper: SparseFoodProfile = {
    id: 'black_pepper',
    displayName: 'Black Pepper (Ground)',
    aliases: ['black pepper', 'ground pepper', 'svartpeppar'],
    insights: {
        family: 'Piper nigrum (Piperaceae, Spice)',
        tags: ['Piperine', 'Manganese', 'Bioavailability Enhancer'],
        superpower:
            'Piperine boosts absorption of curcumin (by about 2000%) and some other nutrients; also rich in manganese.',
        nuance: 'Typical serving is about 1 g; piperine can interact with some medications by slowing drug metabolism.',
        prepTip: 'Grind fresh and pair with turmeric and fat.'
    },
    general: {
        Calories: 251,
        Water: 12.5
    },
    carbohydrates: {
        'Total Carbohydrates': 64,
        'Soluble Fiber': 6.3,
        'Insoluble Fiber': 19,
        'Total Sugars': 0.6
    },
    lipids: {
        'Total Fat': 3.3
    },
    proteins_and_aminos: {
        'Total Protein': 10.4,
        Tryptophan: 0.125,
        Threonine: 0.416,
        Isoleucine: 0.416,
        Leucine: 0.728,
        Lysine: 0.655,
        Methionine: 0.187,
        Cystine: 0.187,
        Phenylalanine: 0.416,
        Tyrosine: 0.312,
        Valine: 0.572,
        Histidine: 0.26,
        Alanine: 0.624,
        Arginine: 0.936,
        'Aspartic Acid': 0.936,
        'Glutamic Acid': 1.768,
        Glycine: 0.624,
        Proline: 0.52,
        Serine: 0.52
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin A Total': 27,
        'Beta-Carotene': 178,
        'Vitamin B2 (Riboflavin)': 0.2,
        'Vitamin B3 (Niacin)': 1.1,
        'Vitamin B6': 0.3,
        'Vitamin B9 (Folate DFE)': 10,
        'Vitamin C': 21,
        'Vitamin E Total': 1,
        'Vitamin K1': 163.7
    },
    minerals: {
        Calcium: 443,
        Iron: 9.7,
        Magnesium: 171,
        Phosphorus: 158,
        Potassium: 1329,
        Sodium: 20,
        Zinc: 1.2,
        Copper: 1.3,
        Manganese: 12.8,
        Selenium: 4.2,
        Sulfur: 94,
        Chloride: 30
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 40,
        Tannins: 50,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 400,
        'Total Flavonoids': 10
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
