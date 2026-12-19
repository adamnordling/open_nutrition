import type { SparseFoodProfile } from '../../../types/food.ts';

export const mustardSeed: SparseFoodProfile = {
    id: 'mustard_seed',
    displayName: 'Mustard Seed',
    aliases: ['mustard seed', 'mustard seeds', 'senapsfrö', 'senapsfrön'],
    insights: {
        family: 'Brassica / Sinapis spp. (Cruciferae, Spice)',
        tags: ['Selenium', 'Glucosinolates', 'Magnesium', 'Phosphorus'],
        superpower:
            'Remarkably high in selenium (about 208 mcg), magnesium and phosphorus, plus glucosinolates that form pungent isothiocyanates when crushed.',
        nuance: 'Goitrogenic in large amounts; typical serving is a teaspoon.',
        prepTip:
            'Crush and wait a few minutes before heating so the pungent compounds can form; mustard powder rescues sulforaphane formation in cooked broccoli.'
    },
    general: {
        Calories: 508,
        Water: 5.3
    },
    carbohydrates: {
        'Total Carbohydrates': 28.1,
        'Soluble Fiber': 3,
        'Insoluble Fiber': 9.1,
        'Total Sugars': 6.8
    },
    lipids: {
        'Total Fat': 36.2
    },
    proteins_and_aminos: {
        'Total Protein': 26.1,
        Tryptophan: 0.313,
        Threonine: 1.044,
        Isoleucine: 1.044,
        Leucine: 1.827,
        Lysine: 1.644,
        Methionine: 0.47,
        Cystine: 0.47,
        Phenylalanine: 1.044,
        Tyrosine: 0.783,
        Valine: 1.435,
        Histidine: 0.653,
        Alanine: 1.566,
        Arginine: 2.349,
        'Aspartic Acid': 2.349,
        'Glutamic Acid': 4.437,
        Glycine: 1.566,
        Proline: 1.305,
        Serine: 1.305
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.8,
        'Vitamin B3 (Niacin)': 4.7,
        'Vitamin B6': 0.4,
        'Vitamin B9 (Folate DFE)': 162,
        'Vitamin C': 7.1,
        'Vitamin E Total': 5.1
    },
    minerals: {
        Calcium: 266,
        Iron: 9.2,
        Magnesium: 370,
        Phosphorus: 828,
        Potassium: 738,
        Sodium: 13,
        Zinc: 6.1,
        Copper: 0.7,
        Manganese: 2.5,
        Selenium: 208,
        Sulfur: 235,
        Chloride: 19.5
    },
    antinutrients: {
        'Phytic Acid': 500,
        'Oxalic Acid': 50,
        Goitrogens: 2,
        Tannins: 50,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 400,
        Sulforaphane: 5
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
