import type { SparseFoodProfile } from '../../../types/food.ts';

export const fishSauce: SparseFoodProfile = {
    id: 'fish_sauce',
    displayName: 'Fish Sauce',
    aliases: ['fish sauce', 'nam pla', 'nuoc mam', 'fisksås'],
    insights: {
        family: 'Fermented anchovy sauce',
        tags: ['Umami', 'High Sodium', 'Histamine'],
        superpower: 'Fermented fish extract with concentrated umami; contains some B12 and minerals.',
        nuance: 'Extremely high in sodium (about 7850 mg per 100 g) and histamine (about 100 mg).',
        prepTip: 'Use by the teaspoon; balance with lime and sugar in dressings.'
    },
    general: {
        Calories: 35,
        Water: 66
    },
    carbohydrates: {
        'Total Carbohydrates': 3.6
    },
    proteins_and_aminos: {
        'Total Protein': 5.1,
        Tryptophan: 0.061,
        Threonine: 0.204,
        Isoleucine: 0.204,
        Leucine: 0.357,
        Lysine: 0.321,
        Methionine: 0.092,
        Cystine: 0.092,
        Phenylalanine: 0.204,
        Tyrosine: 0.153,
        Valine: 0.28,
        Histidine: 0.128,
        Alanine: 0.306,
        Arginine: 0.459,
        'Aspartic Acid': 0.459,
        'Glutamic Acid': 0.867,
        Glycine: 0.306,
        Proline: 0.255,
        Serine: 0.255
    },
    biogenic_amines: {
        Histamine: 100,
        Tyramine: 10
    },
    nucleic_acids_and_purines: {
        'Total Purines': 50
    },
    vitamins: {
        'Vitamin B3 (Niacin)': 3,
        'Vitamin B12': 0.5
    },
    minerals: {
        Calcium: 43,
        Iron: 0.78,
        Magnesium: 30,
        Phosphorus: 150,
        Potassium: 364,
        Sodium: 7851,
        Sulfur: 46,
        Chloride: 11776.5
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
