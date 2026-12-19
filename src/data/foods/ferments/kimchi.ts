import type { SparseFoodProfile } from '../../../types/food.ts';

export const kimchi: SparseFoodProfile = {
    id: 'kimchi',
    displayName: 'Kimchi',
    aliases: ['kimchi', 'kimchee', 'napa cabbage kimchi'],
    insights: {
        family: 'Lacto-fermented Brassica rapa (napa cabbage)',
        tags: ['Fermented', 'Vitamin K', 'Capsaicin', 'Lactic Acid'],
        superpower: 'Spicy lacto-fermented cabbage with vitamin K1, vitamin C, lactic acid and capsaicin from chilli.',
        nuance: 'High in sodium (about 500 mg) and contains histamine; commonly contains fish sauce or shrimp.',
        prepTip:
            'Refrigerate and use raw to keep live cultures; very sour kimchi is best cooked into stews or fried rice.'
    },
    general: {
        Calories: 15,
        Water: 88
    },
    carbohydrates: {
        'Total Carbohydrates': 2.4,
        'Soluble Fiber': 0.4,
        'Insoluble Fiber': 1.2,
        'Total Sugars': 1
    },
    lipids: {
        'Total Fat': 0.5,
        'Saturated Fat': 0.1,
        'Monounsaturated Fat': 0.1,
        'Oleic Acid (C18:1)': 0.09,
        'Polyunsaturated Fat': 0.2,
        'Omega-3 Total': 0.1,
        ALA: 0.1,
        'Omega-6 Total': 0.1,
        LA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 1.1,
        Tryptophan: 0.014,
        Threonine: 0.037,
        Isoleucine: 0.046,
        Leucine: 0.088,
        Lysine: 0.033,
        Methionine: 0.022,
        Cystine: 0.022,
        Phenylalanine: 0.061,
        Tyrosine: 0.039,
        Valine: 0.061,
        Histidine: 0.024,
        Alanine: 0.044,
        Arginine: 0.055,
        'Aspartic Acid': 0.066,
        'Glutamic Acid': 0.33,
        Glycine: 0.044,
        Proline: 0.11,
        Serine: 0.055
    },
    organic_acids: {
        'Lactic Acid': 1000,
        'Acetic Acid': 100
    },
    biogenic_amines: {
        Histamine: 3,
        Tyramine: 2
    },
    nucleic_acids_and_purines: {
        'Total Purines': 25
    },
    vitamins: {
        'Vitamin A Total': 16,
        'Vitamin B6': 0.2,
        'Vitamin B9 (Folate DFE)': 52,
        'Vitamin C': 10,
        'Vitamin K1': 43.6,
        Choline: 10
    },
    minerals: {
        Calcium: 33,
        Potassium: 151,
        Sodium: 498,
        Sulfur: 10,
        Chloride: 747
    },
    antinutrients: {
        'Phytic Acid': 30,
        'Oxalic Acid': 10,
        Goitrogens: 1,
        Tannins: 5,
        Saponins: 5
    },
    antioxidants: {
        'Total Polyphenols': 100,
        Capsaicin: 0.5,
        Quercetin: 0.5
    },
    absorption: {
        'Total Protein': 0.75,
        Iron: 0.1
    }
};
