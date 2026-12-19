import type { SparseFoodProfile } from '../../../types/food.ts';

export const sageDried: SparseFoodProfile = {
    id: 'sage_dried',
    displayName: 'Sage (Dried, Ground)',
    aliases: ['sage', 'dried sage', 'ground sage', 'salvia'],
    insights: {
        family: 'Salvia officinalis (Lamiaceae, Dried herb)',
        tags: ['Vitamin K', 'Calcium', 'Rosmarinic Acid', 'Aromatic'],
        superpower:
            'An extremely concentrated source of vitamin K1 (about 1715 mcg) with calcium, iron and rosmarinic acid.',
        nuance: 'Contains thujone, which is neurotoxic at high doses; avoid large amounts of sage tea or oil.',
        prepTip: 'Fry briefly in butter to crisp and release flavor.'
    },
    general: {
        Calories: 315,
        Water: 7.8
    },
    carbohydrates: {
        'Total Carbohydrates': 60.7,
        'Soluble Fiber': 10.1,
        'Insoluble Fiber': 30.2
    },
    lipids: {
        'Total Fat': 12.8
    },
    proteins_and_aminos: {
        'Total Protein': 10.6,
        Tryptophan: 0.127,
        Threonine: 0.424,
        Isoleucine: 0.424,
        Leucine: 0.742,
        Lysine: 0.668,
        Methionine: 0.191,
        Cystine: 0.191,
        Phenylalanine: 0.424,
        Tyrosine: 0.318,
        Valine: 0.583,
        Histidine: 0.265,
        Alanine: 0.636,
        Arginine: 0.954,
        'Aspartic Acid': 0.954,
        'Glutamic Acid': 1.802,
        Glycine: 0.636,
        Proline: 0.53,
        Serine: 0.53
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin A Total': 295,
        'Vitamin B6': 2.7,
        'Vitamin B9 (Folate DFE)': 274,
        'Vitamin C': 32.4,
        'Vitamin E Total': 7.5,
        'Vitamin K1': 1714.5
    },
    minerals: {
        Calcium: 1652,
        Iron: 28.1,
        Magnesium: 428,
        Phosphorus: 91,
        Potassium: 1070,
        Sodium: 11,
        Zinc: 4.7,
        Copper: 0.8,
        Manganese: 3.1,
        Selenium: 3.7,
        Sulfur: 95,
        Chloride: 16.5
    },
    antinutrients: {
        'Phytic Acid': 500,
        'Oxalic Acid': 100,
        Tannins: 100,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 2000,
        'Total Flavonoids': 300,
        Apigenin: 15,
        'Ursolic Acid': 100
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
