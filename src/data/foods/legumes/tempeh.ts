import type { SparseFoodProfile } from '../../../types/food.ts';

export const tempeh: SparseFoodProfile = {
    id: 'tempeh',
    displayName: 'Tempeh',
    aliases: ['tempeh', 'tempe'],
    insights: {
        family: 'Rhizopus-fermented soybeans',
        tags: ['Complete Protein', 'Fermented', 'Isoflavones', 'Magnesium'],
        superpower:
            'Whole fermented soybeans with about 20 g protein per 100 g; the fermentation lowers phytate and releases minerals.',
        nuance: 'Soy allergen; store-bought tempeh is usually pasteurized, so it has no live cultures.',
        prepTip: 'Steam for 10 minutes before marinating and frying to remove bitterness.'
    },
    general: {
        Calories: 192,
        Water: 59.6
    },
    carbohydrates: {
        'Total Carbohydrates': 7.6,
        'Soluble Fiber': 0.8,
        GOS: 0.5,
        'Insoluble Fiber': 4.5,
        Starch: 1,
        'Total Sugars': 0.5,
        Sucrose: 0.3,
        Glucose: 0.1,
        Fructose: 0.1
    },
    lipids: {
        'Total Fat': 10.8,
        'Saturated Fat': 2.2,
        'Monounsaturated Fat': 2.5,
        'Oleic Acid (C18:1)': 2.25,
        'Polyunsaturated Fat': 5.5,
        Phytosterols: 90,
        'Beta-Sitosterol': 54,
        Campesterol: 18,
        Stigmasterol: 14,
        'Omega-3 Total': 0.7,
        ALA: 0.7,
        'Omega-6 Total': 4.8,
        LA: 4.8
    },
    proteins_and_aminos: {
        'Total Protein': 20.3,
        Tryptophan: 0.264,
        Threonine: 0.812,
        Isoleucine: 1.015,
        Leucine: 1.705,
        Lysine: 1.34,
        Methionine: 0.254,
        Cystine: 0.254,
        Phenylalanine: 1.076,
        Tyrosine: 0.771,
        Valine: 1.056,
        Histidine: 0.487,
        Alanine: 0.913,
        Arginine: 1.482,
        'Aspartic Acid': 2.436,
        'Glutamic Acid': 3.857,
        Glycine: 0.873,
        Proline: 1.096,
        Serine: 1.056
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
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.08,
        'Vitamin B2 (Riboflavin)': 0.36,
        'Vitamin B3 (Niacin)': 2.6,
        'Vitamin B5 (Pantothenic Acid)': 0.28,
        'Vitamin B6': 0.22,
        'Vitamin B7 (Biotin)': 15,
        'Vitamin B9 (Folate DFE)': 24,
        'Vitamin B12': 0.08,
        'Vitamin E Total': 0.9,
        'Alpha-Tocopherol': 0.14,
        'Gamma-Tocopherol': 0.72,
        'Vitamin K1': 2,
        Choline: 28
    },
    minerals: {
        Calcium: 111,
        Iron: 2.7,
        Magnesium: 81,
        Phosphorus: 266,
        Potassium: 412,
        Sodium: 9,
        Zinc: 1.1,
        Copper: 0.56,
        Manganese: 1.3,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 100,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 183,
        Chloride: 18
    },
    cellular_bioactives: {
        Inositol: 40,
        Spermidine: 6
    },
    antinutrients: {
        'Phytic Acid': 400,
        'Oxalic Acid': 15,
        Lectins: 0.2,
        Goitrogens: 0.5,
        Tannins: 50,
        Saponins: 600,
        'Trypsin Inhibitors': 0.3
    },
    antioxidants: {
        'Total Polyphenols': 100,
        'Total Flavonoids': 30,
        Isoflavones: 60,
        Glutathione: 2
    },
    contaminants: {
        'Inorganic Arsenic': 0.5,
        Cadmium: 1,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.9,
        Iron: 0.1,
        Zinc: 0.25
    }
};
