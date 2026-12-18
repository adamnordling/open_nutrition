import type { SparseFoodProfile } from '../../../types/food.ts';

export const cauliflower: SparseFoodProfile = {
    id: 'cauliflower',
    displayName: 'Cauliflower (Raw)',
    aliases: ['cauliflower', 'blomkål', 'blomkal'],
    insights: {
        family: 'Brassica oleracea var. botrytis (Cruciferae)',
        tags: ['Vitamin C', 'Choline', 'Low Carb', 'Glucosinolates'],
        superpower: 'Versatile low-carb vegetable with good vitamin C, vitamin K, and choline.',
        nuance: 'Contains glucosinolates (goitrogenic in very large raw amounts) and mannitol, which can cause gas.',
        prepTip: 'Steam briefly to retain glucosinolates; boiling loses a large share into the water.'
    },
    general: { Calories: 25, Water: 92.1 },
    carbohydrates: {
        'Total Carbohydrates': 5, 'Soluble Fiber': 0.7, 'Insoluble Fiber': 1.3, 'Total Sugars': 1.9, Glucose: 0.77, Fructose: 0.97,
        Sucrose: 0.16, Mannitol: 0.3
    },
    lipids: {
        'Total Fat': 0.28, 'Saturated Fat': 0.13, 'Monounsaturated Fat': 0.034, 'Polyunsaturated Fat': 0.142, 'Omega-3 Total': 0.1,
        ALA: 0.1, 'Omega-6 Total': 0.042, LA: 0.042, Phytosterols: 18, 'Beta-Sitosterol': 14, Campesterol: 3, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 1.92, Tryptophan: 0.022, Threonine: 0.074, Isoleucine: 0.074, Leucine: 0.101, Lysine: 0.092, Methionine: 0.024,
        Cystine: 0.019, Phenylalanine: 0.068, Tyrosine: 0.055, Valine: 0.099, Histidine: 0.047, Alanine: 0.097, Arginine: 0.139,
        'Aspartic Acid': 0.163, 'Glutamic Acid': 0.308, Glycine: 0.061, Proline: 0.067, Serine: 0.07
    },
    organic_acids: { 'Citric Acid': 250, 'Malic Acid': 200 },
    biogenic_amines: { Histamine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 51 },
    vitamins: {
        'Vitamin A Total': 0, 'Lutein & Zeaxanthin': 1, 'Vitamin B1 (Thiamine)': 0.05, 'Vitamin B2 (Riboflavin)': 0.06,
        'Vitamin B3 (Niacin)': 0.507, 'Vitamin B5 (Pantothenic Acid)': 0.667, 'Vitamin B6': 0.184, 'Vitamin B7 (Biotin)': 1.5,
        'Vitamin B9 (Folate DFE)': 57, 'Vitamin C': 48.2, 'Vitamin E Total': 0.08, 'Alpha-Tocopherol': 0.08, 'Vitamin K1': 15.5,
        'Vitamin U (S-Methylmethionine)': 3, Choline: 44.3, Betaine: 0.4
    },
    minerals: {
        Calcium: 22, Iron: 0.42, Magnesium: 15, Phosphorus: 44, Potassium: 299, Sodium: 30, Zinc: 0.27, Copper: 0.039, Manganese: 0.155,
        Selenium: 0.6, Iodine: 2, Chromium: 1, Molybdenum: 5, Fluoride: 1, Boron: 0.2, Silicon: 1, Sulfur: 70, Chloride: 30,
        Lithium: 0.5, Vanadium: 0.3, Cobalt: 0.3, Strontium: 0.2, Nickel: 6, Germanium: 0.01, Rubidium: 80, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 15, 'Dietary Nitrate': 15 },
    antinutrients: { 'Phytic Acid': 50, 'Oxalic Acid': 15, Goitrogens: 2, Lectins: 1 },
    antioxidants: {
        'Total Polyphenols': 80, 'Total Flavonoids': 4, Quercetin: 0.5, Kaempferol: 0.4, Glutathione: 2, Sulforaphane: 1.5,
        Glucoraphanin: 12, DIM: 1
    },
    contaminants: { Cadmium: 0.5, Lead: 0.4 },
    absorption: { 'Total Protein': 0.75, Iron: 0.08, Calcium: 0.4 }
};
