import type { SparseFoodProfile } from '../../../types/food.ts';

export const sauerkraut: SparseFoodProfile = {
    id: 'sauerkraut',
    displayName: 'Sauerkraut (Canned)',
    aliases: ['sauerkraut', 'surkål', 'surkal', 'fermented cabbage'],
    insights: {
        family: 'Lacto-fermented Brassica oleracea (cabbage)',
        tags: ['Fermented', 'Vitamin K', 'Vitamin C', 'Lactic Acid'],
        superpower:
            'Lacto-fermented cabbage that retains vitamin C and K1 and adds lactic acid and bacterial vitamin K2 (MK-7).',
        nuance: 'High in sodium (about 660 mg); canned or pasteurized versions have no live bacteria; contains histamine.',
        prepTip: 'Buy refrigerated, unpasteurized sauerkraut for live cultures; add it after cooking.'
    },
    general: {
        Calories: 19,
        Water: 92
    },
    carbohydrates: {
        'Total Carbohydrates': 4.3,
        'Soluble Fiber': 0.7,
        'Insoluble Fiber': 2.2,
        'Total Sugars': 1.8
    },
    lipids: {
        'Total Fat': 0.1,
        'Saturated Fat': 0.02,
        'Monounsaturated Fat': 0.01,
        'Oleic Acid (C18:1)': 0.009,
        'Polyunsaturated Fat': 0.04,
        'Omega-3 Total': 0.01,
        ALA: 0.01,
        'Omega-6 Total': 0.03,
        LA: 0.03
    },
    proteins_and_aminos: {
        'Total Protein': 0.9,
        Tryptophan: 0.011,
        Threonine: 0.031,
        Isoleucine: 0.038,
        Leucine: 0.072,
        Lysine: 0.027,
        Methionine: 0.018,
        Cystine: 0.018,
        Phenylalanine: 0.05,
        Tyrosine: 0.032,
        Valine: 0.05,
        Histidine: 0.02,
        Alanine: 0.036,
        Arginine: 0.045,
        'Aspartic Acid': 0.054,
        'Glutamic Acid': 0.27,
        Glycine: 0.036,
        Proline: 0.09,
        Serine: 0.045
    },
    organic_acids: {
        'Lactic Acid': 1500,
        'Acetic Acid': 150,
        'Citric Acid': 100
    },
    biogenic_amines: {
        Histamine: 5,
        Tyramine: 3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 20
    },
    vitamins: {
        'Vitamin B6': 0.13,
        'Vitamin B9 (Folate DFE)': 24,
        'Vitamin C': 14.7,
        'Vitamin K1': 13,
        'Vitamin K2 (MK-7)': 0.4,
        'Vitamin U (S-Methylmethionine)': 4,
        Choline: 10.4
    },
    minerals: {
        Calcium: 30,
        Iron: 1.5,
        Magnesium: 13,
        Phosphorus: 20,
        Potassium: 170,
        Sodium: 661,
        Zinc: 0.2,
        Sulfur: 8,
        Chloride: 991.5
    },
    antinutrients: {
        'Phytic Acid': 20,
        'Oxalic Acid': 10,
        Goitrogens: 1,
        Tannins: 5,
        Saponins: 5
    },
    antioxidants: {
        'Total Polyphenols': 80,
        Quercetin: 0.5,
        Kaempferol: 0.3
    },
    absorption: {
        'Total Protein': 0.75,
        Iron: 0.1
    }
};
