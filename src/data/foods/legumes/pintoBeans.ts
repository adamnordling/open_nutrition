import type { SparseFoodProfile } from '../../../types/food.ts';

export const pintoBeans: SparseFoodProfile = {
    id: 'pinto_beans',
    displayName: 'Pinto Beans (Boiled)',
    aliases: ['pinto beans', 'pinto bean', 'pintobönor'],
    insights: {
        family: 'Phaseolus vulgaris (Fabaceae, Legume)',
        tags: ['Fiber', 'Folate', 'Potassium', 'Resistant Starch'],
        superpower: 'Creamy beans with about 9 g fiber, plus folate, manganese and potassium.',
        nuance: 'GOS and phytate; raw beans must be boiled to destroy lectins.',
        prepTip: 'Soak and boil; mash for refried-style dishes.'
    },
    general: {
        Calories: 143,
        Water: 62.9
    },
    carbohydrates: {
        'Total Carbohydrates': 26.2,
        'Soluble Fiber': 2,
        GOS: 3,
        'Insoluble Fiber': 7,
        Starch: 14,
        'Resistant Starch': 3,
        'Total Sugars': 0.3,
        Sucrose: 0.1,
        Glucose: 0.1,
        Fructose: 0.1
    },
    lipids: {
        'Total Fat': 0.65,
        'Saturated Fat': 0.1,
        'Monounsaturated Fat': 0.13,
        'Oleic Acid (C18:1)': 0.117,
        'Polyunsaturated Fat': 0.27,
        Phytosterols: 30,
        'Beta-Sitosterol': 18,
        Campesterol: 6,
        Stigmasterol: 5,
        'Omega-3 Total': 0.17,
        ALA: 0.17,
        'Omega-6 Total': 0.1,
        LA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 9,
        Tryptophan: 0.108,
        Threonine: 0.351,
        Isoleucine: 0.423,
        Leucine: 0.711,
        Lysine: 0.621,
        Methionine: 0.099,
        Cystine: 0.108,
        Phenylalanine: 0.477,
        Tyrosine: 0.252,
        Valine: 0.486,
        Histidine: 0.252,
        Alanine: 0.378,
        Arginine: 0.693,
        'Aspartic Acid': 1.08,
        'Glutamic Acid': 1.53,
        Glycine: 0.36,
        Proline: 0.405,
        Serine: 0.495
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
        'Total Purines': 70
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.19,
        'Vitamin B2 (Riboflavin)': 0.06,
        'Vitamin B3 (Niacin)': 0.4,
        'Vitamin B5 (Pantothenic Acid)': 0.24,
        'Vitamin B6': 0.13,
        'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 172,
        'Vitamin C': 0.8,
        'Vitamin E Total': 0.94,
        'Alpha-Tocopherol': 0.14,
        'Gamma-Tocopherol': 0.75,
        'Vitamin K1': 3.5,
        Choline: 31
    },
    minerals: {
        Calcium: 46,
        Iron: 2.1,
        Magnesium: 50,
        Phosphorus: 147,
        Potassium: 436,
        Sodium: 1,
        Zinc: 0.98,
        Copper: 0.2,
        Manganese: 0.46,
        Selenium: 4.1,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 100,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 81,
        Chloride: 5
    },
    cellular_bioactives: {
        Inositol: 100,
        Spermidine: 3
    },
    antinutrients: {
        'Phytic Acid': 350,
        'Oxalic Acid': 20,
        Lectins: 1,
        Goitrogens: 0.2,
        Tannins: 120,
        Saponins: 150,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 250,
        'Total Flavonoids': 50,
        Quercetin: 0.3,
        Kaempferol: 0.5,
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
