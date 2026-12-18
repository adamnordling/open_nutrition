import type { SparseFoodProfile } from '../../../types/food.ts';

export const cumin: SparseFoodProfile = {
    id: 'cumin',
    displayName: 'Cumin Seed',
    aliases: ['cumin', 'cumin seed', 'ground cumin', 'spiskummin'],
    insights: {
        family: 'Cuminum cyminum (Apiaceae, Spice)',
        tags: ['Iron', 'Calcium', 'Magnesium', 'Cuminaldehyde'],
        superpower: 'Dense in iron (about 66 mg), calcium, magnesium and manganese.',
        nuance: 'Typical serving is under 2 g.',
        prepTip: 'Toast whole seeds in a dry pan before grinding.'
    },
    general: {
        Calories: 375,
        Water: 8.1
    },
    carbohydrates: {
        'Total Carbohydrates': 44.2,
        'Soluble Fiber': 2.6,
        'Insoluble Fiber': 7.9,
        'Total Sugars': 2.3
    },
    lipids: {
        'Total Fat': 22.3
    },
    proteins_and_aminos: {
        'Total Protein': 17.8,
        Tryptophan: 0.214,
        Threonine: 0.712,
        Isoleucine: 0.712,
        Leucine: 1.246,
        Lysine: 1.121,
        Methionine: 0.32,
        Cystine: 0.32,
        Phenylalanine: 0.712,
        Tyrosine: 0.534,
        Valine: 0.979,
        Histidine: 0.445,
        Alanine: 1.068,
        Arginine: 1.602,
        'Aspartic Acid': 1.602,
        'Glutamic Acid': 3.026,
        Glycine: 1.068,
        Proline: 0.89,
        Serine: 0.89
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin A Total': 64,
        'Vitamin B1 (Thiamine)': 0.6,
        'Vitamin B3 (Niacin)': 4.6,
        'Vitamin B6': 0.4,
        'Vitamin B9 (Folate DFE)': 10,
        'Vitamin C': 7.7,
        'Vitamin E Total': 3.3,
        'Vitamin K1': 5.4
    },
    minerals: {
        Calcium: 931,
        Iron: 66.4,
        Magnesium: 366,
        Phosphorus: 499,
        Potassium: 1788,
        Sodium: 168,
        Zinc: 4.8,
        Copper: 0.9,
        Manganese: 3.3,
        Selenium: 5.2,
        Sulfur: 160,
        Chloride: 252
    },
    antinutrients: {
        'Phytic Acid': 500,
        'Oxalic Acid': 100,
        Tannins: 50,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 300,
        'Total Flavonoids': 40
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
