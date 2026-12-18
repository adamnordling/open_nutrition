import type { SparseFoodProfile } from '../../../types/food.ts';

export const kale: SparseFoodProfile = {
    id: 'kale',
    displayName: 'Kale (Raw)',
    aliases: ['kale', 'curly kale', 'grönkål', 'gronkal'],
    insights: {
        family: 'Brassica oleracea var. sabellica (Cruciferae)',
        tags: ['Vitamin K', 'Vitamin C', 'Low Oxalate Green', 'Lutein'],
        superpower: 'Calcium-rich leafy green with low oxalate, so its calcium is far better absorbed than spinach.',
        nuance: 'Very high vitamin K1 interferes with warfarin dosing; raw large amounts contain goitrogens.',
        prepTip: 'Massage or lightly steam to soften fiber, and add olive oil to absorb carotenoids and vitamin K.'
    },
    general: { Calories: 49, Water: 84 },
    carbohydrates: {
        'Total Carbohydrates': 8.8, 'Soluble Fiber': 0.9, 'Insoluble Fiber': 2.1, 'Total Sugars': 2.3, Sucrose: 0.3, Glucose: 0.9,
        Fructose: 1.1
    },
    lipids: {
        'Total Fat': 0.93, 'Saturated Fat': 0.091, 'Monounsaturated Fat': 0.053, 'Polyunsaturated Fat': 0.338, 'Omega-3 Total': 0.18,
        ALA: 0.18, 'Omega-6 Total': 0.138, LA: 0.138, Phytosterols: 24, 'Beta-Sitosterol': 18, Campesterol: 4, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 4.28, Tryptophan: 0.073, Threonine: 0.185, Isoleucine: 0.2, Leucine: 0.31, Lysine: 0.243, Methionine: 0.077,
        Cystine: 0.056, Phenylalanine: 0.193, Tyrosine: 0.122, Valine: 0.236, Histidine: 0.078, Alanine: 0.232, Arginine: 0.231,
        'Aspartic Acid': 0.365, 'Glutamic Acid': 0.521, Glycine: 0.213, Proline: 0.206, Serine: 0.169
    },
    organic_acids: { 'Citric Acid': 250, 'Malic Acid': 300 },
    biogenic_amines: { Histamine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 55 },
    vitamins: {
        'Vitamin A Total': 241, 'Beta-Carotene': 2900, 'Lutein & Zeaxanthin': 8198, 'Vitamin B1 (Thiamine)': 0.11,
        'Vitamin B2 (Riboflavin)': 0.13, 'Vitamin B3 (Niacin)': 1, 'Vitamin B5 (Pantothenic Acid)': 0.09, 'Vitamin B6': 0.271,
        'Vitamin B7 (Biotin)': 2, 'Vitamin B9 (Folate DFE)': 141, 'Vitamin C': 120, 'Vitamin E Total': 1.54,
        'Alpha-Tocopherol': 1.54, 'Vitamin K1': 704.8, Choline: 0.5
    },
    minerals: {
        Calcium: 150, Iron: 1.47, Magnesium: 47, Phosphorus: 92, Potassium: 491, Sodium: 38, Zinc: 0.56, Copper: 0.3, Manganese: 0.92,
        Selenium: 0.9, Iodine: 3, Chromium: 1, Molybdenum: 10, Fluoride: 10, Boron: 0.8, Silicon: 2, Sulfur: 150, Chloride: 60,
        Lithium: 1, Vanadium: 0.5, Cobalt: 0.5, Strontium: 0.5, Nickel: 10, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 15, 'Dietary Nitrate': 50 },
    antinutrients: { 'Phytic Acid': 60, 'Oxalic Acid': 20, Goitrogens: 2, Lectins: 1 },
    antioxidants: {
        'Total Polyphenols': 270, 'Total Flavonoids': 63, Quercetin: 23, Kaempferol: 39, Glutathione: 2, Sulforaphane: 3,
        Glucoraphanin: 20, DIM: 1.5
    },
    contaminants: { Cadmium: 1, Lead: 1 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1, Calcium: 0.5 }
};
