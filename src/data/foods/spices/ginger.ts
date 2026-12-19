import type { SparseFoodProfile } from '../../../types/food.ts';

export const ginger: SparseFoodProfile = {
    id: 'ginger_ground',
    displayName: 'Ginger (Ground)',
    aliases: ['ground ginger', 'ginger powder', 'ginger', 'malen ingefära', 'ingefära'],
    insights: {
        family: 'Zingiber officinale (Zingiberaceae, Spice)',
        tags: ['Manganese', 'Selenium', 'Gingerols', 'Magnesium'],
        superpower:
            'Concentrated manganese (about 33 mg), selenium (about 56 mcg), magnesium and iron, with gingerols.',
        nuance: 'Serving size is typically 1–2 g; high doses can thin blood slightly.',
        prepTip: 'Use in baking and curries; fresh ginger gives a brighter flavor.'
    },
    general: {
        Calories: 335,
        Water: 9.9
    },
    carbohydrates: {
        'Total Carbohydrates': 71.6,
        'Soluble Fiber': 3.5,
        'Insoluble Fiber': 10.6,
        'Total Sugars': 3.4
    },
    lipids: {
        'Total Fat': 4.2
    },
    proteins_and_aminos: {
        'Total Protein': 9,
        Tryptophan: 0.108,
        Threonine: 0.36,
        Isoleucine: 0.36,
        Leucine: 0.63,
        Lysine: 0.567,
        Methionine: 0.162,
        Cystine: 0.162,
        Phenylalanine: 0.36,
        Tyrosine: 0.27,
        Valine: 0.495,
        Histidine: 0.225,
        Alanine: 0.54,
        Arginine: 0.81,
        'Aspartic Acid': 0.81,
        'Glutamic Acid': 1.53,
        Glycine: 0.54,
        Proline: 0.45,
        Serine: 0.45
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B3 (Niacin)': 9.6,
        'Vitamin B6': 0.6,
        'Vitamin B9 (Folate DFE)': 13,
        'Vitamin C': 0.7,
        'Vitamin K1': 0.8
    },
    minerals: {
        Calcium: 114,
        Iron: 19.8,
        Magnesium: 214,
        Phosphorus: 168,
        Potassium: 1320,
        Sodium: 27,
        Zinc: 3.6,
        Copper: 0.5,
        Manganese: 33.3,
        Selenium: 55.8,
        Sulfur: 81,
        Chloride: 40.5
    },
    antinutrients: {
        'Phytic Acid': 100,
        'Oxalic Acid': 50,
        Tannins: 50,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 1500,
        'Total Flavonoids': 50
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
