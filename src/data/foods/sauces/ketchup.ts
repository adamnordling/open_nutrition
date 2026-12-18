import type { SparseFoodProfile } from '../../../types/food.ts';

export const ketchup: SparseFoodProfile = {
    id: 'ketchup',
    displayName: 'Tomato Ketchup',
    aliases: ['ketchup', 'tomato ketchup', 'catsup'],
    insights: {
        family: 'Tomato-based condiment',
        tags: ['Lycopene', 'High Sugar', 'High Sodium'],
        superpower: 'Concentrated tomato supplies lycopene (about 10 mg per 100 g), though portions are small.',
        nuance: 'Contains about 21 g sugar and 900 mg sodium per 100 g; a tablespoon adds roughly 4 g sugar.',
        prepTip: 'Use sparingly or choose reduced-sugar versions.'
    },
    general: {
        Calories: 101,
        Water: 68.5
    },
    carbohydrates: {
        'Total Carbohydrates': 27.4,
        'Soluble Fiber': 0.1,
        'Insoluble Fiber': 0.2,
        'Total Sugars': 21.3
    },
    lipids: {
        'Total Fat': 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 1,
        Tryptophan: 0.012,
        Threonine: 0.04,
        Isoleucine: 0.04,
        Leucine: 0.07,
        Lysine: 0.063,
        Methionine: 0.018,
        Cystine: 0.018,
        Phenylalanine: 0.04,
        Tyrosine: 0.03,
        Valine: 0.055,
        Histidine: 0.025,
        Alanine: 0.06,
        Arginine: 0.09,
        'Aspartic Acid': 0.09,
        'Glutamic Acid': 0.17,
        Glycine: 0.06,
        Proline: 0.05,
        Serine: 0.05
    },
    organic_acids: {
        'Acetic Acid': 400
    },
    nucleic_acids_and_purines: {
        'Total Purines': 8
    },
    vitamins: {
        'Vitamin A Total': 14,
        'Beta-Carotene': 400,
        Lycopene: 10000,
        'Vitamin C': 4.1,
        'Vitamin E Total': 1.5,
        'Vitamin K1': 3
    },
    minerals: {
        Calcium: 15,
        Iron: 0.4,
        Magnesium: 15,
        Phosphorus: 26,
        Potassium: 379,
        Sodium: 907,
        Sulfur: 9,
        Chloride: 1360.5
    },
    cellular_bioactives: {
        'Dietary Nitrate': 5
    },
    antioxidants: {
        'Total Polyphenols': 30
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
