import type { SparseFoodProfile } from '../../../types/food.ts';

export const splitPeas: SparseFoodProfile = {
    id: 'split_peas',
    displayName: 'Split Peas (Boiled)',
    aliases: ['split peas', 'split pea', 'yellow peas', 'gula ärtor', 'ärtor torkade'],
    insights: {
        family: 'Pisum sativum (Fabaceae, Dried pea)',
        tags: ['Fiber', 'Plant Protein', 'Molybdenum', 'Thiamine'],
        superpower:
            'A budget legume with about 8 g fiber and plant protein per cooked 100 g, and a creamy texture when cooked down.',
        nuance: 'GOS and phytate; large portions can cause gas.',
        prepTip: 'No soaking needed; simmer 45 minutes for soups and dals.'
    },
    general: {
        Calories: 118,
        Water: 69
    },
    carbohydrates: {
        'Total Carbohydrates': 21.1,
        'Soluble Fiber': 2,
        GOS: 2.5,
        'Insoluble Fiber': 6.3,
        Starch: 12,
        'Resistant Starch': 2.5,
        'Total Sugars': 2.9,
        Sucrose: 1.5,
        Glucose: 0.2,
        Fructose: 0.2
    },
    lipids: {
        'Total Fat': 0.39,
        'Saturated Fat': 0.05,
        'Monounsaturated Fat': 0.07,
        'Oleic Acid (C18:1)': 0.063,
        'Polyunsaturated Fat': 0.18,
        Phytosterols: 40,
        'Beta-Sitosterol': 24,
        Campesterol: 8,
        Stigmasterol: 6,
        'Omega-3 Total': 0.04,
        ALA: 0.04,
        'Omega-6 Total': 0.14,
        LA: 0.14
    },
    proteins_and_aminos: {
        'Total Protein': 8.3,
        Tryptophan: 0.1,
        Threonine: 0.324,
        Isoleucine: 0.39,
        Leucine: 0.656,
        Lysine: 0.573,
        Methionine: 0.091,
        Cystine: 0.1,
        Phenylalanine: 0.44,
        Tyrosine: 0.232,
        Valine: 0.448,
        Histidine: 0.232,
        Alanine: 0.349,
        Arginine: 0.639,
        'Aspartic Acid': 0.996,
        'Glutamic Acid': 1.411,
        Glycine: 0.332,
        Proline: 0.373,
        Serine: 0.457
    },
    organic_acids: {
        'Citric Acid': 200,
        'Malic Acid': 30
    },
    biogenic_amines: {
        Histamine: 0.1,
        Tyramine: 0.1
    },
    nucleic_acids_and_purines: {
        'Total Purines': 60
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.19,
        'Vitamin B2 (Riboflavin)': 0.06,
        'Vitamin B3 (Niacin)': 0.89,
        'Vitamin B5 (Pantothenic Acid)': 0.6,
        'Vitamin B6': 0.06,
        'Vitamin B7 (Biotin)': 3,
        'Vitamin B9 (Folate DFE)': 65,
        'Vitamin C': 0.4,
        'Vitamin E Total': 0.02,
        'Gamma-Tocopherol': 0.02,
        'Vitamin K1': 9.1,
        Choline: 30
    },
    minerals: {
        Calcium: 14,
        Iron: 1.3,
        Magnesium: 36,
        Phosphorus: 99,
        Potassium: 362,
        Sodium: 2,
        Zinc: 1,
        Copper: 0.18,
        Manganese: 0.4,
        Selenium: 1.6,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 150,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 75,
        Chloride: 5
    },
    cellular_bioactives: {
        Inositol: 100,
        Spermidine: 5
    },
    antinutrients: {
        'Phytic Acid': 250,
        'Oxalic Acid': 10,
        Lectins: 0.5,
        Goitrogens: 0.2,
        Tannins: 60,
        Saponins: 100,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 150,
        'Total Flavonoids': 10,
        Quercetin: 0.2,
        Kaempferol: 0.2,
        Glutathione: 2
    },
    contaminants: {
        'Inorganic Arsenic': 0.5,
        Cadmium: 1,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.82,
        Iron: 0.08,
        Zinc: 0.2
    }
};
