import type { SparseFoodProfile } from '../../../types/food.ts';

export const mungBeans: SparseFoodProfile = {
    id: 'mung_beans',
    displayName: 'Mung Beans (Boiled)',
    aliases: ['mung beans', 'mung bean', 'mung dal', 'moong dal', 'mungbönor'],
    insights: {
        family: 'Vigna radiata (Fabaceae, Legume)',
        tags: ['Folate', 'Fiber', 'Plant Protein', 'Easy Digestion'],
        superpower:
            'A small, quick-cooking bean generally easier to digest than larger beans, with good folate and fiber.',
        nuance: 'Contains GOS and phytate; sprouted mung beans are a different (raw) food.',
        prepTip: 'Cook without soaking; use in dal, soups and curries.'
    },
    general: {
        Calories: 105,
        Water: 72.7
    },
    carbohydrates: {
        'Total Carbohydrates': 19.2,
        'Soluble Fiber': 1.5,
        GOS: 2,
        'Insoluble Fiber': 6,
        Starch: 11,
        'Resistant Starch': 2,
        'Total Sugars': 2,
        Sucrose: 1,
        Glucose: 0.2,
        Fructose: 0.2
    },
    lipids: {
        'Total Fat': 0.38,
        'Saturated Fat': 0.12,
        'Monounsaturated Fat': 0.07,
        'Oleic Acid (C18:1)': 0.063,
        'Polyunsaturated Fat': 0.16,
        Phytosterols: 30,
        'Beta-Sitosterol': 18,
        Campesterol: 6,
        Stigmasterol: 5,
        'Omega-3 Total': 0.04,
        ALA: 0.04,
        'Omega-6 Total': 0.12,
        LA: 0.12
    },
    proteins_and_aminos: {
        'Total Protein': 7,
        Tryptophan: 0.084,
        Threonine: 0.273,
        Isoleucine: 0.329,
        Leucine: 0.553,
        Lysine: 0.483,
        Methionine: 0.077,
        Cystine: 0.084,
        Phenylalanine: 0.371,
        Tyrosine: 0.196,
        Valine: 0.378,
        Histidine: 0.196,
        Alanine: 0.294,
        Arginine: 0.539,
        'Aspartic Acid': 0.84,
        'Glutamic Acid': 1.19,
        Glycine: 0.28,
        Proline: 0.315,
        Serine: 0.385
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
        'Total Purines': 55
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.16,
        'Vitamin B2 (Riboflavin)': 0.06,
        'Vitamin B3 (Niacin)': 0.5,
        'Vitamin B5 (Pantothenic Acid)': 0.4,
        'Vitamin B6': 0.07,
        'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 159,
        'Vitamin C': 1,
        'Vitamin E Total': 0.15,
        'Alpha-Tocopherol': 0.02,
        'Gamma-Tocopherol': 0.12,
        'Vitamin K1': 2.7,
        Choline: 30
    },
    minerals: {
        Calcium: 27,
        Iron: 1.4,
        Magnesium: 48,
        Phosphorus: 99,
        Potassium: 266,
        Sodium: 2,
        Zinc: 0.84,
        Copper: 0.16,
        Manganese: 0.3,
        Selenium: 1.2,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 100,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 63,
        Chloride: 5
    },
    cellular_bioactives: {
        Inositol: 80,
        Spermidine: 3
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 15,
        Lectins: 0.5,
        Goitrogens: 0.2,
        Tannins: 50,
        Saponins: 100,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 260,
        'Total Flavonoids': 50,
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
