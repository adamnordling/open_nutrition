import type { SparseFoodProfile } from '../../../types/food.ts';

export const parsley: SparseFoodProfile = {
    id: 'parsley',
    displayName: 'Parsley (Fresh)',
    aliases: ['parsley', 'fresh parsley', 'persilja'],
    insights: {
        family: 'Petroselinum crispum (Apiaceae, Herb)',
        tags: ['Vitamin K', 'Apigenin', 'Vitamin C', 'Lutein'],
        superpower:
            'Extraordinary vitamin K1 (about 1640 mcg), vitamin C, folate and lutein, plus apigenin (about 215 mg).',
        nuance: 'Very high in oxalate and vitamin K (interacts with warfarin); eaten in small amounts normally.',
        prepTip: 'Use stems and leaves raw or stirred in at the end to preserve vitamin C.'
    },
    general: {
        Calories: 36,
        Water: 87.7
    },
    carbohydrates: {
        'Total Carbohydrates': 6.3,
        'Soluble Fiber': 0.8,
        'Insoluble Fiber': 2.5,
        'Total Sugars': 0.9
    },
    lipids: {
        'Total Fat': 0.8
    },
    proteins_and_aminos: {
        'Total Protein': 3,
        Tryptophan: 0.036,
        Threonine: 0.12,
        Isoleucine: 0.12,
        Leucine: 0.21,
        Lysine: 0.189,
        Methionine: 0.054,
        Cystine: 0.054,
        Phenylalanine: 0.12,
        Tyrosine: 0.09,
        Valine: 0.165,
        Histidine: 0.075,
        Alanine: 0.18,
        Arginine: 0.27,
        'Aspartic Acid': 0.27,
        'Glutamic Acid': 0.51,
        Glycine: 0.18,
        Proline: 0.15,
        Serine: 0.15
    },
    nucleic_acids_and_purines: {
        'Total Purines': 40
    },
    vitamins: {
        'Vitamin A Total': 421,
        'Beta-Carotene': 5054,
        'Lutein & Zeaxanthin': 5561,
        'Vitamin B1 (Thiamine)': 0.09,
        'Vitamin B2 (Riboflavin)': 0.1,
        'Vitamin B3 (Niacin)': 1.3,
        'Vitamin B5 (Pantothenic Acid)': 0.4,
        'Vitamin B6': 0.09,
        'Vitamin B9 (Folate DFE)': 152,
        'Vitamin C': 133,
        'Vitamin E Total': 0.75,
        'Vitamin K1': 1640
    },
    minerals: {
        Calcium: 138,
        Iron: 6.2,
        Magnesium: 50,
        Phosphorus: 58,
        Potassium: 554,
        Sodium: 56,
        Zinc: 1.1,
        Copper: 0.15,
        Manganese: 0.16,
        Selenium: 0.1,
        Sulfur: 27,
        Chloride: 84
    },
    antinutrients: {
        'Phytic Acid': 100,
        'Oxalic Acid': 1700,
        Tannins: 20,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 300,
        'Total Flavonoids': 200,
        Apigenin: 215,
        Quercetin: 2
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
