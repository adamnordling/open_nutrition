import type { SparseFoodProfile } from '../../../types/food.ts';

export const soyMilk: SparseFoodProfile = {
    id: 'soy_milk',
    displayName: 'Soy Milk (Unsweetened)',
    aliases: ['soy milk', 'soya milk', 'soy drink', 'sojamjölk', 'sojadryck'],
    insights: {
        family: 'Soybean beverage',
        tags: ['Isoflavones', 'Complete Protein', 'Low Saturated Fat'],
        superpower:
            'The plant milk closest to cow milk in protein (about 3 g per 100 g), with isoflavones and low saturated fat.',
        nuance: 'Unfortified soy milk has little calcium, B12 or iodine; most store versions are fortified with calcium and B12.',
        prepTip: 'Choose unsweetened fortified versions and shake before use.'
    },
    general: {
        Calories: 33,
        Water: 93.3
    },
    carbohydrates: {
        'Total Carbohydrates': 1.8,
        'Soluble Fiber': 0.2,
        'Insoluble Fiber': 0.4,
        Starch: 0.2,
        'Total Sugars': 0.5,
        Sucrose: 0.4,
        Glucose: 0.05,
        Fructose: 0.05
    },
    lipids: {
        'Total Fat': 1.6,
        'Saturated Fat': 0.2,
        'Monounsaturated Fat': 0.3,
        'Oleic Acid (C18:1)': 0.27,
        'Polyunsaturated Fat': 0.9,
        Phytosterols: 10,
        'Beta-Sitosterol': 6,
        Campesterol: 2,
        Stigmasterol: 2,
        'Omega-3 Total': 0.11,
        ALA: 0.11,
        'Omega-6 Total': 0.8,
        LA: 0.8
    },
    proteins_and_aminos: {
        'Total Protein': 2.8,
        Tryptophan: 0.036,
        Threonine: 0.112,
        Isoleucine: 0.14,
        Leucine: 0.235,
        Lysine: 0.185,
        Methionine: 0.035,
        Cystine: 0.035,
        Phenylalanine: 0.148,
        Tyrosine: 0.106,
        Valine: 0.146,
        Histidine: 0.067,
        Alanine: 0.126,
        Arginine: 0.204,
        'Aspartic Acid': 0.336,
        'Glutamic Acid': 0.532,
        Glycine: 0.12,
        Proline: 0.151,
        Serine: 0.146
    },
    organic_acids: {
        'Citric Acid': 50,
        'Malic Acid': 30
    },
    biogenic_amines: {
        Histamine: 0.1,
        Tyramine: 0.1
    },
    nucleic_acids_and_purines: {
        'Total Purines': 20
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.06,
        'Vitamin B2 (Riboflavin)': 0.04,
        'Vitamin B3 (Niacin)': 0.2,
        'Vitamin B5 (Pantothenic Acid)': 0.1,
        'Vitamin B6': 0.04,
        'Vitamin B9 (Folate DFE)': 11,
        'Vitamin E Total': 0.1,
        'Alpha-Tocopherol': 0.01,
        'Gamma-Tocopherol': 0.08,
        'Vitamin K1': 3,
        Choline: 15
    },
    minerals: {
        Calcium: 5,
        Iron: 0.4,
        Magnesium: 25,
        Phosphorus: 49,
        Potassium: 118,
        Sodium: 12,
        Zinc: 0.2,
        Copper: 0.1,
        Manganese: 0.2,
        Selenium: 1,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 20,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 25,
        Chloride: 24
    },
    cellular_bioactives: {
        Inositol: 20
    },
    antinutrients: {
        'Phytic Acid': 100,
        'Oxalic Acid': 5,
        Lectins: 0.1,
        Goitrogens: 0.5,
        Tannins: 10,
        Saponins: 100,
        'Trypsin Inhibitors': 0.1
    },
    antioxidants: {
        'Total Polyphenols': 40,
        'Total Flavonoids': 15,
        Isoflavones: 10
    },
    contaminants: {
        'Inorganic Arsenic': 0.5,
        Cadmium: 1,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.9,
        Iron: 0.08,
        Zinc: 0.2
    }
};
