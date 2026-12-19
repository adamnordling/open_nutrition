import type { SparseFoodProfile } from '../../../types/food.ts';

export const passata: SparseFoodProfile = {
    id: 'passata',
    displayName: 'Tomato Passata (Strained Purée)',
    aliases: ['passata', 'strained tomatoes', 'tomato sauce', 'crushed tomatoes', 'krossade tomater', 'tomatsås'],
    insights: {
        family: 'Cooked, strained tomato',
        tags: ['Lycopene', 'Potassium', 'Vitamin C'],
        superpower:
            'Cooked tomato base with lycopene (about 15 mg per 100 g) and potassium, easily absorbed because of heat processing.',
        nuance: 'Check labels for added salt and sugar.',
        prepTip: 'Simmer with olive oil and garlic as a pasta base.'
    },
    general: {
        Calories: 38,
        Water: 87
    },
    carbohydrates: {
        'Total Carbohydrates': 8.2,
        'Soluble Fiber': 0.5,
        'Insoluble Fiber': 1.4,
        'Total Sugars': 5
    },
    lipids: {
        'Total Fat': 0.2
    },
    proteins_and_aminos: {
        'Total Protein': 1.7,
        Tryptophan: 0.02,
        Threonine: 0.068,
        Isoleucine: 0.068,
        Leucine: 0.119,
        Lysine: 0.107,
        Methionine: 0.031,
        Cystine: 0.031,
        Phenylalanine: 0.068,
        Tyrosine: 0.051,
        Valine: 0.093,
        Histidine: 0.043,
        Alanine: 0.102,
        Arginine: 0.153,
        'Aspartic Acid': 0.153,
        'Glutamic Acid': 0.289,
        Glycine: 0.102,
        Proline: 0.085,
        Serine: 0.085
    },
    nucleic_acids_and_purines: {
        'Total Purines': 12
    },
    vitamins: {
        'Vitamin A Total': 40,
        'Beta-Carotene': 500,
        Lycopene: 15000,
        'Vitamin B9 (Folate DFE)': 20,
        'Vitamin C': 13,
        'Vitamin E Total': 1.5,
        'Vitamin K1': 3
    },
    minerals: {
        Calcium: 18,
        Iron: 1,
        Magnesium: 20,
        Phosphorus: 40,
        Potassium: 439,
        Sodium: 28,
        Sulfur: 15,
        Chloride: 42
    },
    antioxidants: {
        'Total Polyphenols': 60
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
