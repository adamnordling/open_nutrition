import type { SparseFoodProfile } from '../../../types/food.ts';

export const cilantro: SparseFoodProfile = {
    id: 'cilantro',
    displayName: 'Cilantro / Coriander Leaves (Fresh)',
    aliases: ['cilantro', 'coriander leaves', 'fresh coriander', 'koriander', 'färsk koriander'],
    insights: {
        family: 'Coriandrum sativum (Apiaceae, Herb)',
        tags: ['Vitamin K', 'Vitamin A', 'Potassium', 'Aromatic'],
        superpower: 'Good vitamin K1 (about 310 mcg), vitamin A and potassium for very few calories.',
        nuance: 'Some people perceive a soapy taste because of OR6A2 genetics.',
        prepTip: 'Use stems and leaves raw, added at the end of cooking.'
    },
    general: {
        Calories: 23,
        Water: 92.2
    },
    carbohydrates: {
        'Total Carbohydrates': 3.7,
        'Soluble Fiber': 0.7,
        'Insoluble Fiber': 2.1
    },
    lipids: {
        'Total Fat': 0.5
    },
    proteins_and_aminos: {
        'Total Protein': 2.1,
        Tryptophan: 0.025,
        Threonine: 0.084,
        Isoleucine: 0.084,
        Leucine: 0.147,
        Lysine: 0.132,
        Methionine: 0.038,
        Cystine: 0.038,
        Phenylalanine: 0.084,
        Tyrosine: 0.063,
        Valine: 0.116,
        Histidine: 0.053,
        Alanine: 0.126,
        Arginine: 0.189,
        'Aspartic Acid': 0.189,
        'Glutamic Acid': 0.357,
        Glycine: 0.126,
        Proline: 0.105,
        Serine: 0.105
    },
    nucleic_acids_and_purines: {
        'Total Purines': 25
    },
    vitamins: {
        'Vitamin A Total': 337,
        'Beta-Carotene': 3930,
        'Lutein & Zeaxanthin': 865,
        'Vitamin B1 (Thiamine)': 0.07,
        'Vitamin B2 (Riboflavin)': 0.16,
        'Vitamin B3 (Niacin)': 1.1,
        'Vitamin B6': 0.15,
        'Vitamin B9 (Folate DFE)': 62,
        'Vitamin C': 27,
        'Vitamin E Total': 2.5,
        'Vitamin K1': 310
    },
    minerals: {
        Calcium: 67,
        Iron: 1.8,
        Magnesium: 26,
        Phosphorus: 48,
        Potassium: 521,
        Sodium: 46,
        Zinc: 0.5,
        Copper: 0.2,
        Manganese: 0.4,
        Sulfur: 19,
        Chloride: 69
    },
    antinutrients: {
        'Phytic Acid': 70,
        'Oxalic Acid': 20,
        Tannins: 10,
        Saponins: 10
    },
    antioxidants: {
        'Total Polyphenols': 200,
        'Total Flavonoids': 10,
        Quercetin: 5
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
