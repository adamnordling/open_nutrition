import type { SparseFoodProfile } from '../../../types/food.ts';

export const mint: SparseFoodProfile = {
    id: 'mint',
    displayName: 'Mint (Spearmint, Fresh)',
    aliases: ['mint', 'spearmint', 'fresh mint', 'mynta'],
    insights: {
        family: 'Mentha spicata (Lamiaceae, Herb)',
        tags: ['Iron', 'Manganese', 'Vitamin A', 'Aromatic'],
        superpower: 'Iron- and manganese-rich herb with vitamin A and rosmarinic acid.',
        nuance: 'Menthol can worsen reflux in some people.',
        prepTip: 'Add whole leaves to salads, teas and yoghurt; avoid long cooking.'
    },
    general: {
        Calories: 44,
        Water: 85.5
    },
    carbohydrates: {
        'Total Carbohydrates': 8.4,
        'Soluble Fiber': 1.7,
        'Insoluble Fiber': 5.1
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
        'Total Purines': 30
    },
    vitamins: {
        'Vitamin A Total': 212,
        'Beta-Carotene': 2500,
        'Lutein & Zeaxanthin': 3800,
        'Vitamin B2 (Riboflavin)': 0.2,
        'Vitamin B3 (Niacin)': 1.7,
        'Vitamin B6': 0.1,
        'Vitamin B9 (Folate DFE)': 114,
        'Vitamin C': 13.3,
        'Vitamin E Total': 0.2
    },
    minerals: {
        Calcium: 199,
        Iron: 11.9,
        Magnesium: 63,
        Phosphorus: 73,
        Potassium: 458,
        Sodium: 30,
        Zinc: 1.1,
        Copper: 0.3,
        Manganese: 1.1,
        Sulfur: 30,
        Chloride: 45
    },
    antinutrients: {
        'Phytic Acid': 100,
        'Oxalic Acid': 40,
        Tannins: 10,
        Saponins: 10
    },
    antioxidants: {
        'Total Polyphenols': 900,
        'Total Flavonoids': 100,
        Apigenin: 3
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
