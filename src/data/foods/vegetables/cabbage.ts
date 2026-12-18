import type { SparseFoodProfile } from '../../../types/food.ts';

export const cabbage: SparseFoodProfile = {
    id: 'cabbage',
    displayName: 'Green Cabbage (Raw)',
    aliases: ['cabbage', 'green cabbage', 'white cabbage', 'kål', 'vitkål', 'vitkal'],
    insights: {
        family: 'Brassica oleracea var. capitata (Cruciferae)',
        tags: ['Vitamin C', 'Vitamin K', 'Budget Staple', 'Glucosinolates'],
        superpower: 'Cheap, long-keeping source of vitamin C and K, glucosinolates, and gut-friendly vitamin U.',
        nuance: 'Raw cabbage is goitrogenic in very large amounts; fermentable fibers can cause gas.',
        prepTip: 'Fermenting into sauerkraut adds probiotics and keeps vitamin C well.'
    },
    general: { Calories: 25, Water: 92.2 },
    carbohydrates: {
        'Total Carbohydrates': 5.8, 'Soluble Fiber': 0.7, 'Insoluble Fiber': 1.6, 'Total Sugars': 3.2, Glucose: 1.76, Fructose: 1.45,
        Sucrose: 0.1
    },
    lipids: {
        'Total Fat': 0.1, 'Saturated Fat': 0.034, 'Monounsaturated Fat': 0.01, 'Polyunsaturated Fat': 0.027, 'Omega-3 Total': 0.01,
        ALA: 0.01, 'Omega-6 Total': 0.017, LA: 0.017, Phytosterols: 18, 'Beta-Sitosterol': 14, Campesterol: 3, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 1.28, Tryptophan: 0.011, Threonine: 0.033, Isoleucine: 0.039, Leucine: 0.042, Lysine: 0.047, Methionine: 0.012,
        Cystine: 0.011, Phenylalanine: 0.031, Tyrosine: 0.019, Valine: 0.044, Histidine: 0.02, Alanine: 0.045, Arginine: 0.07,
        'Aspartic Acid': 0.1, 'Glutamic Acid': 0.3, Glycine: 0.04, Proline: 0.05, Serine: 0.04
    },
    organic_acids: { 'Citric Acid': 150, 'Malic Acid': 200 },
    biogenic_amines: { Histamine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 37 },
    vitamins: {
        'Vitamin A Total': 5, 'Beta-Carotene': 42, 'Lutein & Zeaxanthin': 30, 'Vitamin B1 (Thiamine)': 0.061, 'Vitamin B2 (Riboflavin)': 0.04,
        'Vitamin B3 (Niacin)': 0.234, 'Vitamin B5 (Pantothenic Acid)': 0.212, 'Vitamin B6': 0.124, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 43, 'Vitamin C': 36.6, 'Vitamin E Total': 0.15, 'Alpha-Tocopherol': 0.15, 'Vitamin K1': 76,
        'Vitamin U (S-Methylmethionine)': 6, Choline: 10.7
    },
    minerals: {
        Calcium: 40, Iron: 0.47, Magnesium: 12, Phosphorus: 26, Potassium: 170, Sodium: 18, Zinc: 0.18, Copper: 0.019, Manganese: 0.16,
        Selenium: 0.3, Iodine: 2, Chromium: 1, Molybdenum: 3, Fluoride: 2, Boron: 0.2, Silicon: 1, Sulfur: 60, Chloride: 30,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.3, Strontium: 0.2, Nickel: 6, Germanium: 0.01, Rubidium: 60, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 12, 'Dietary Nitrate': 25 },
    antinutrients: { 'Phytic Acid': 30, 'Oxalic Acid': 10, Goitrogens: 2, Lectins: 1 },
    antioxidants: {
        'Total Polyphenols': 100, 'Total Flavonoids': 7, Quercetin: 0.5, Kaempferol: 0.4, Glutathione: 2, Sulforaphane: 2,
        Glucoraphanin: 10, DIM: 1.5
    },
    contaminants: { Cadmium: 0.5, Lead: 0.4 },
    absorption: { 'Total Protein': 0.75, Iron: 0.08, Calcium: 0.4 }
};
