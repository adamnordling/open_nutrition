import type { SparseFoodProfile } from '../../../types/food.ts';

export const rosemary: SparseFoodProfile = {
    id: 'rosemary',
    displayName: 'Rosemary (Fresh)',
    aliases: ['rosemary', 'fresh rosemary', 'rosmarin'],
    insights: {
        family: 'Salvia rosmarinus (Lamiaceae, Herb)',
        tags: ['Carnosic Acid', 'Ursolic Acid', 'Vitamin A', 'Calcium'],
        superpower:
            'A rich source of carnosic acid, rosmarinic acid and ursolic acid, with vitamin A, calcium and iron.',
        nuance: 'Used in small amounts; the essential oil is not for internal use.',
        prepTip: 'Add early to roasts; its antioxidants also slow fat oxidation in meat.'
    },
    general: {
        Calories: 131,
        Water: 67.8
    },
    carbohydrates: {
        'Total Carbohydrates': 20.7,
        'Soluble Fiber': 3.5,
        'Insoluble Fiber': 10.6
    },
    lipids: {
        'Total Fat': 5.9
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
        'Total Purines': 50
    },
    vitamins: {
        'Vitamin A Total': 146,
        'Beta-Carotene': 1750,
        'Vitamin B6': 0.34,
        'Vitamin B9 (Folate DFE)': 109,
        'Vitamin C': 21.8
    },
    minerals: {
        Calcium: 317,
        Iron: 6.7,
        Magnesium: 91,
        Phosphorus: 66,
        Potassium: 668,
        Sodium: 26,
        Zinc: 0.93,
        Copper: 0.3,
        Manganese: 0.96,
        Sulfur: 30,
        Chloride: 39
    },
    antinutrients: {
        'Phytic Acid': 200,
        'Oxalic Acid': 30,
        Tannins: 50,
        Saponins: 10
    },
    antioxidants: {
        'Total Polyphenols': 2500,
        'Total Flavonoids': 200,
        'Ursolic Acid': 150,
        Apigenin: 5
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
