import type { SparseFoodProfile } from '../../../types/food.ts';

export const brusselsSprouts: SparseFoodProfile = {
    id: 'brussels_sprouts',
    displayName: 'Brussels Sprouts (Raw)',
    aliases: ['brussels sprouts', 'brussel sprouts', 'rosenkål', 'rosenkal'],
    insights: {
        family: 'Brassica oleracea var. gemmifera (Cruciferae)',
        tags: ['Vitamin K', 'Vitamin C', 'Glucosinolates', 'Folate'],
        superpower: 'Among the highest glucosinolate and vitamin K1 contents of any common vegetable.',
        nuance: 'High vitamin K affects warfarin; raffinose-type sugars can cause gas.',
        prepTip: 'Roast or steam rather than boiling long, which turns them bitter and leaches nutrients.'
    },
    general: { Calories: 43, Water: 86 },
    carbohydrates: {
        'Total Carbohydrates': 9, 'Soluble Fiber': 1.1, 'Insoluble Fiber': 2, 'Total Sugars': 2.2, Glucose: 0.9, Fructose: 0.9, Sucrose: 0.4
    },
    lipids: {
        'Total Fat': 0.3, 'Saturated Fat': 0.062, 'Monounsaturated Fat': 0.016, 'Polyunsaturated Fat': 0.171, 'Omega-3 Total': 0.1,
        ALA: 0.1, 'Omega-6 Total': 0.071, LA: 0.071, Phytosterols: 36, 'Beta-Sitosterol': 28, Campesterol: 5, Stigmasterol: 2
    },
    proteins_and_aminos: {
        'Total Protein': 3.38, Tryptophan: 0.037, Threonine: 0.121, Isoleucine: 0.139, Leucine: 0.168, Lysine: 0.183, Methionine: 0.057,
        Cystine: 0.03, Phenylalanine: 0.102, Tyrosine: 0.074, Valine: 0.152, Histidine: 0.066, Alanine: 0.15, Arginine: 0.232,
        'Aspartic Acid': 0.3, 'Glutamic Acid': 0.7, Glycine: 0.113, Proline: 0.12, Serine: 0.13
    },
    organic_acids: { 'Citric Acid': 250, 'Malic Acid': 250 },
    biogenic_amines: { Histamine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 69 },
    vitamins: {
        'Vitamin A Total': 38, 'Beta-Carotene': 450, 'Lutein & Zeaxanthin': 1590, 'Vitamin B1 (Thiamine)': 0.139,
        'Vitamin B2 (Riboflavin)': 0.09, 'Vitamin B3 (Niacin)': 0.745, 'Vitamin B5 (Pantothenic Acid)': 0.309, 'Vitamin B6': 0.219,
        'Vitamin B7 (Biotin)': 0.4, 'Vitamin B9 (Folate DFE)': 61, 'Vitamin C': 85, 'Vitamin E Total': 0.88, 'Alpha-Tocopherol': 0.88,
        'Vitamin K1': 177, 'Vitamin U (S-Methylmethionine)': 4, Choline: 19.1
    },
    minerals: {
        Calcium: 42, Iron: 1.4, Magnesium: 23, Phosphorus: 69, Potassium: 389, Sodium: 25, Zinc: 0.42, Copper: 0.07, Manganese: 0.337,
        Selenium: 1.6, Iodine: 3, Chromium: 1, Molybdenum: 8, Fluoride: 3, Boron: 0.3, Silicon: 2, Sulfur: 100, Chloride: 30,
        Lithium: 1, Vanadium: 0.4, Cobalt: 0.4, Strontium: 0.3, Nickel: 8, Germanium: 0.01, Rubidium: 90, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 18, 'Dietary Nitrate': 30 },
    antinutrients: { 'Phytic Acid': 80, 'Oxalic Acid': 20, Goitrogens: 2, Lectins: 1 },
    antioxidants: {
        'Total Polyphenols': 190, 'Total Flavonoids': 7, Quercetin: 0.5, Kaempferol: 0.5, Glutathione: 2, Sulforaphane: 4,
        Glucoraphanin: 30, DIM: 3
    },
    contaminants: { Cadmium: 0.8, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1, Calcium: 0.4 }
};
