import type { SparseFoodProfile } from '../../../types/food.ts';

export const tomatoPaste: SparseFoodProfile = {
    id: 'tomato_paste',
    displayName: 'Tomato Paste',
    aliases: ['tomato paste', 'tomato puree', 'tomatpuré', 'tomatpure'],
    insights: {
        family: 'Concentrated tomato',
        tags: ['Lycopene', 'Potassium', 'Vitamin C'],
        superpower: 'Among the richest foods in lycopene (about 28 mg per 100 g), plus potassium and vitamin C.',
        nuance: 'Some canned versions contain added salt; lycopene is better absorbed from cooked, oil-containing preparations.',
        prepTip: 'Fry in oil for a minute to deepen flavor and boost lycopene absorption.'
    },
    general: {
        Calories: 82,
        Water: 74
    },
    carbohydrates: {
        'Total Carbohydrates': 18.9,
        'Soluble Fiber': 1,
        'Insoluble Fiber': 3.1,
        'Total Sugars': 12.2
    },
    lipids: {
        'Total Fat': 0.5
    },
    proteins_and_aminos: {
        'Total Protein': 4.3,
        Tryptophan: 0.052,
        Threonine: 0.172,
        Isoleucine: 0.172,
        Leucine: 0.301,
        Lysine: 0.271,
        Methionine: 0.077,
        Cystine: 0.077,
        Phenylalanine: 0.172,
        Tyrosine: 0.129,
        Valine: 0.236,
        Histidine: 0.107,
        Alanine: 0.258,
        Arginine: 0.387,
        'Aspartic Acid': 0.387,
        'Glutamic Acid': 0.731,
        Glycine: 0.258,
        Proline: 0.215,
        Serine: 0.215
    },
    nucleic_acids_and_purines: {
        'Total Purines': 20
    },
    vitamins: {
        'Vitamin A Total': 76,
        'Beta-Carotene': 1200,
        Lycopene: 28764,
        'Vitamin B6': 0.4,
        'Vitamin B9 (Folate DFE)': 27,
        'Vitamin C': 21.9,
        'Vitamin E Total': 4.3,
        'Vitamin K1': 5
    },
    minerals: {
        Calcium: 36,
        Iron: 3,
        Magnesium: 42,
        Phosphorus: 74,
        Potassium: 1014,
        Sodium: 98,
        Sulfur: 39,
        Chloride: 147
    },
    antioxidants: {
        'Total Polyphenols': 120
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
