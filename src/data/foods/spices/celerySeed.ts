import type { SparseFoodProfile } from '../../../types/food.ts';

export const celerySeed: SparseFoodProfile = {
    id: 'celery_seed',
    displayName: 'Celery Seed',
    aliases: ['celery seed', 'selleriefrö', 'sellerifro'],
    insights: {
        family: 'Apium graveolens (Apiaceae, Spice)',
        tags: ['Calcium', 'Iron', 'Apigenin', 'Manganese'],
        superpower: 'Very dense in calcium (about 1770 mg), iron and manganese, plus apigenin.',
        nuance: 'A common allergen; typical serving is under 1 g.',
        prepTip: 'Use whole seeds in pickles, dressings and spice blends.'
    },
    general: {
        Calories: 392,
        Water: 6.2
    },
    carbohydrates: {
        'Total Carbohydrates': 41.4,
        'Soluble Fiber': 3,
        'Insoluble Fiber': 8.9
    },
    lipids: {
        'Total Fat': 25.3
    },
    proteins_and_aminos: {
        'Total Protein': 18.1,
        Tryptophan: 0.217,
        Threonine: 0.724,
        Isoleucine: 0.724,
        Leucine: 1.267,
        Lysine: 1.14,
        Methionine: 0.326,
        Cystine: 0.326,
        Phenylalanine: 0.724,
        Tyrosine: 0.543,
        Valine: 0.996,
        Histidine: 0.453,
        Alanine: 1.086,
        Arginine: 1.629,
        'Aspartic Acid': 1.629,
        'Glutamic Acid': 3.077,
        Glycine: 1.086,
        Proline: 0.905,
        Serine: 0.905
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin C': 17.1
    },
    minerals: {
        Calcium: 1767,
        Iron: 44.9,
        Magnesium: 440,
        Phosphorus: 547,
        Potassium: 1400,
        Sodium: 160,
        Zinc: 6.9,
        Copper: 1,
        Manganese: 7.5,
        Sulfur: 163,
        Chloride: 240
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 50,
        Tannins: 50,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 300,
        Apigenin: 80
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
