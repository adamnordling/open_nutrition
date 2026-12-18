import type { SparseFoodProfile } from '../../../types/food.ts';

export const chives: SparseFoodProfile = {
    id: 'chives',
    displayName: 'Chives (Fresh)',
    aliases: ['chives', 'fresh chives', 'gräslök', 'graslok'],
    insights: {
        family: 'Allium schoenoprasum (Amaryllidaceae, Herb)',
        tags: ['Vitamin K', 'Vitamin C', 'Folate', 'Mild Allium'],
        superpower: 'A mild allium with vitamin K1 (about 213 mcg), vitamin C and folate.',
        nuance: 'Contains fructans, but in the small amounts typically eaten it rarely causes problems.',
        prepTip: 'Snip fresh over dishes; heat dulls the flavor.'
    },
    general: {
        Calories: 30,
        Water: 90.7
    },
    carbohydrates: {
        'Total Carbohydrates': 4.4,
        'Soluble Fiber': 0.6,
        'Insoluble Fiber': 1.9
    },
    lipids: {
        'Total Fat': 0.7
    },
    proteins_and_aminos: {
        'Total Protein': 3.3,
        Tryptophan: 0.04,
        Threonine: 0.132,
        Isoleucine: 0.132,
        Leucine: 0.231,
        Lysine: 0.208,
        Methionine: 0.059,
        Cystine: 0.059,
        Phenylalanine: 0.132,
        Tyrosine: 0.099,
        Valine: 0.181,
        Histidine: 0.083,
        Alanine: 0.198,
        Arginine: 0.297,
        'Aspartic Acid': 0.297,
        'Glutamic Acid': 0.561,
        Glycine: 0.198,
        Proline: 0.165,
        Serine: 0.165
    },
    nucleic_acids_and_purines: {
        'Total Purines': 25
    },
    vitamins: {
        'Vitamin A Total': 218,
        'Beta-Carotene': 2612,
        'Lutein & Zeaxanthin': 4833,
        'Vitamin B9 (Folate DFE)': 105,
        'Vitamin C': 58.1,
        'Vitamin E Total': 0.21,
        'Vitamin K1': 212.7
    },
    minerals: {
        Calcium: 92,
        Iron: 1.6,
        Magnesium: 42,
        Phosphorus: 58,
        Potassium: 296,
        Sodium: 3,
        Zinc: 0.6,
        Manganese: 0.4,
        Sulfur: 30,
        Chloride: 10
    },
    antinutrients: {
        'Phytic Acid': 60,
        'Oxalic Acid': 15,
        Tannins: 5,
        Saponins: 5
    },
    antioxidants: {
        'Total Polyphenols': 100,
        'Total Flavonoids': 8,
        Quercetin: 5,
        Kaempferol: 3,
        Allicin: 1
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
