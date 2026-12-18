import type { SparseFoodProfile } from '../../../types/food.ts';

export const blackEyedPeas: SparseFoodProfile = {
    id: 'black_eyed_peas',
    displayName: 'Black-Eyed Peas (Boiled)',
    aliases: ['black-eyed peas', 'black eyed peas', 'cowpeas', 'black eyed beans', 'ögonbönor'],
    insights: {
        family: 'Vigna unguiculata (Fabaceae, Legume)',
        tags: ['Folate', 'Fiber', 'Iron', 'Plant Protein'],
        superpower: 'A quick-cooking legume with high folate (about 208 mcg), iron and fiber.',
        nuance: 'GOS and phytate; no lectin concern once boiled.',
        prepTip: 'No soaking needed; simmer about 45 minutes.'
    },
    general: {
        Calories: 116,
        Water: 70.4
    },
    carbohydrates: {
        'Total Carbohydrates': 20.8,
        'Soluble Fiber': 1.5,
        GOS: 2.5,
        'Insoluble Fiber': 5,
        Starch: 12,
        'Resistant Starch': 2.5,
        'Total Sugars': 3.3,
        Sucrose: 1.5,
        Glucose: 0.2,
        Fructose: 0.2
    },
    lipids: {
        'Total Fat': 0.53,
        'Saturated Fat': 0.14,
        'Monounsaturated Fat': 0.09,
        'Oleic Acid (C18:1)': 0.081,
        'Polyunsaturated Fat': 0.25,
        Phytosterols: 30,
        'Beta-Sitosterol': 18,
        Campesterol: 6,
        Stigmasterol: 5,
        'Omega-3 Total': 0.1,
        ALA: 0.1,
        'Omega-6 Total': 0.15,
        LA: 0.15
    },
    proteins_and_aminos: {
        'Total Protein': 7.7,
        Tryptophan: 0.092,
        Threonine: 0.3,
        Isoleucine: 0.362,
        Leucine: 0.608,
        Lysine: 0.531,
        Methionine: 0.085,
        Cystine: 0.092,
        Phenylalanine: 0.408,
        Tyrosine: 0.216,
        Valine: 0.416,
        Histidine: 0.216,
        Alanine: 0.323,
        Arginine: 0.593,
        'Aspartic Acid': 0.924,
        'Glutamic Acid': 1.309,
        Glycine: 0.308,
        Proline: 0.346,
        Serine: 0.423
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
        'Vitamin B1 (Thiamine)': 0.2,
        'Vitamin B2 (Riboflavin)': 0.06,
        'Vitamin B3 (Niacin)': 0.5,
        'Vitamin B5 (Pantothenic Acid)': 0.55,
        'Vitamin B6': 0.1,
        'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 208,
        'Vitamin C': 0.4,
        'Vitamin E Total': 0.2,
        'Alpha-Tocopherol': 0.03,
        'Gamma-Tocopherol': 0.16,
        'Vitamin K1': 3.4,
        Choline: 30
    },
    minerals: {
        Calcium: 24,
        Iron: 2.5,
        Magnesium: 53,
        Phosphorus: 156,
        Potassium: 278,
        Sodium: 4,
        Zinc: 1.3,
        Copper: 0.24,
        Manganese: 0.5,
        Selenium: 1.4,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 100,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 69,
        Chloride: 8
    },
    cellular_bioactives: {
        Inositol: 90,
        Spermidine: 3
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 15,
        Lectins: 0.5,
        Goitrogens: 0.2,
        Tannins: 80,
        Saponins: 150,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 200,
        'Total Flavonoids': 15,
        Quercetin: 0.3,
        Glutathione: 3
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
