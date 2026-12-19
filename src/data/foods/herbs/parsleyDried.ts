import type { SparseFoodProfile } from '../../../types/food.ts';

export const parsleyDried: SparseFoodProfile = {
    id: 'parsley_dried',
    displayName: 'Parsley (Dried)',
    aliases: ['dried parsley', 'parsley dried', 'torkad persilja'],
    insights: {
        family: 'Petroselinum crispum (dried herb)',
        tags: ['Apigenin', 'Vitamin K', 'Iron', 'Concentrated'],
        superpower:
            'Dehydration concentrates apigenin to about 4500 mg per 100 g, plus vitamin K1, iron, calcium and potassium.',
        nuance: 'Typical serving is under 1 g, so absolute intake is small; high in oxalate.',
        prepTip: 'Add to cooked dishes; keep sealed away from light.'
    },
    general: {
        Calories: 292,
        Water: 9
    },
    carbohydrates: {
        'Total Carbohydrates': 50.6,
        'Soluble Fiber': 6.7,
        'Insoluble Fiber': 20
    },
    lipids: {
        'Total Fat': 5.5
    },
    proteins_and_aminos: {
        'Total Protein': 26.6,
        Tryptophan: 0.319,
        Threonine: 1.064,
        Isoleucine: 1.064,
        Leucine: 1.862,
        Lysine: 1.676,
        Methionine: 0.479,
        Cystine: 0.479,
        Phenylalanine: 1.064,
        Tyrosine: 0.798,
        Valine: 1.463,
        Histidine: 0.665,
        Alanine: 1.596,
        Arginine: 2.394,
        'Aspartic Acid': 2.394,
        'Glutamic Acid': 4.522,
        Glycine: 1.596,
        Proline: 1.33,
        Serine: 1.33
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin C': 125,
        'Vitamin K1': 1360
    },
    minerals: {
        Calcium: 1140,
        Iron: 22.2,
        Magnesium: 400,
        Phosphorus: 436,
        Potassium: 2683,
        Sodium: 452,
        Zinc: 5.4,
        Sulfur: 239,
        Chloride: 678
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 4000,
        Tannins: 50,
        Saponins: 50
    },
    antioxidants: {
        'Total Polyphenols': 1500,
        'Total Flavonoids': 1000,
        Apigenin: 4500
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
