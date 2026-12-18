import type { SparseFoodProfile } from '../../../types/food.ts';

export const greenTea: SparseFoodProfile = {
    id: 'green_tea',
    displayName: 'Brewed Green Tea',
    aliases: ['green tea', 'brewed green tea', 'grönt te', 'gront te'],
    insights: {
        family: 'Camellia sinensis (unfermented leaf, brewed)',
        tags: ['EGCG', 'L-Theanine', 'Catechins', 'Caffeine'],
        superpower: 'Rich in EGCG (a catechin) and L-theanine, with about 12 mg caffeine per 100 g.',
        nuance: 'Catechins can reduce non-heme iron absorption; very concentrated extracts have been linked to liver injury (not typical tea).',
        prepTip: 'Steep 2–3 minutes at 70–80 °C to avoid bitterness and keep catechins.'
    },
    general: {
        Calories: 1,
        Water: 99.9,
        Caffeine: 12
    },
    proteins_and_aminos: {
        'Total Protein': 0.2,
        Tryptophan: 0.002,
        Threonine: 0.008,
        Isoleucine: 0.008,
        Leucine: 0.014,
        Lysine: 0.013,
        Methionine: 0.004,
        Cystine: 0.004,
        Phenylalanine: 0.008,
        Tyrosine: 0.006,
        Valine: 0.011,
        Histidine: 0.005,
        Alanine: 0.012,
        Arginine: 0.018,
        'Aspartic Acid': 0.018,
        'Glutamic Acid': 0.034,
        Glycine: 0.012,
        Proline: 0.01,
        Serine: 0.01
    },
    minerals: {
        Magnesium: 1,
        Potassium: 8,
        Sodium: 1,
        Fluoride: 300,
        Sulfur: 2,
        Chloride: 10
    },
    cellular_bioactives: {
        'L-Theanine': 8
    },
    antinutrients: {
        Tannins: 80,
        'Oxalic Acid': 5
    },
    antioxidants: {
        'Total Polyphenols': 120,
        'Total Flavonoids': 80,
        EGCG: 40,
        Quercetin: 1
    },
    absorption: {
        Iron: 0.02
    }
};
