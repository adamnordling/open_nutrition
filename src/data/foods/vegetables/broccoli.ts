import type { SparseFoodProfile } from '../../../types/food.ts';

export const broccoli: SparseFoodProfile = {
    id: 'broccoli',
    displayName: 'Broccoli (Raw)',
    aliases: ['broccoli', 'broccolini'],
    insights: {
        family: 'Brassica oleracea var. italica (Cruciferae)',
        tags: ['Sulforaphane', 'Vitamin C', 'Vitamin K'],
        superpower: 'A top dietary source of glucoraphanin, which chewing converts into the detoxification-supporting sulforaphane.',
        nuance: 'Boiling leaches glucosinolates and kills myrosinase; goitrogenic only in very large raw amounts with low iodine.',
        prepTip: 'Chop and rest for 40 minutes before light steaming, or add mustard powder, to preserve sulforaphane formation.'
    },
    general: { Calories: 34, Water: 89.3 },
    carbohydrates: {
        'Total Carbohydrates': 6.6, 'Soluble Fiber': 0.9, 'Insoluble Fiber': 1.7, 'Total Sugars': 1.7, Sucrose: 0.1, Glucose: 0.5,
        Fructose: 0.7
    },
    lipids: {
        'Total Fat': 0.37, 'Saturated Fat': 0.039, 'Monounsaturated Fat': 0.011, 'Polyunsaturated Fat': 0.038, 'Omega-3 Total': 0.021,
        ALA: 0.021, 'Omega-6 Total': 0.017, LA: 0.017, Phytosterols: 40, 'Beta-Sitosterol': 31, Campesterol: 6, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 2.82, Tryptophan: 0.033, Threonine: 0.088, Isoleucine: 0.098, Leucine: 0.129, Lysine: 0.134,
        Methionine: 0.038, Cystine: 0.021, Phenylalanine: 0.088, Tyrosine: 0.06, Valine: 0.12, Histidine: 0.056, Alanine: 0.116,
        Arginine: 0.191, 'Aspartic Acid': 0.215, 'Glutamic Acid': 0.554, Glycine: 0.094, Proline: 0.1, Serine: 0.101
    },
    organic_acids: { 'Citric Acid': 210, 'Malic Acid': 270 },
    biogenic_amines: { Histamine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 70 },
    vitamins: {
        'Vitamin A Total': 31, 'Beta-Carotene': 361, 'Lutein & Zeaxanthin': 1403, 'Vitamin B1 (Thiamine)': 0.071,
        'Vitamin B2 (Riboflavin)': 0.117, 'Vitamin B3 (Niacin)': 0.639, 'Vitamin B5 (Pantothenic Acid)': 0.573, 'Vitamin B6': 0.175,
        'Vitamin B7 (Biotin)': 1.5, 'Vitamin B9 (Folate DFE)': 63, 'Vitamin C': 89.2, 'Vitamin E Total': 0.78,
        'Alpha-Tocopherol': 0.78, 'Vitamin K1': 101.6, 'Vitamin U (S-Methylmethionine)': 4, Choline: 18.8
    },
    minerals: {
        Calcium: 47, Iron: 0.73, Magnesium: 21, Phosphorus: 66, Potassium: 316, Sodium: 33, Zinc: 0.41, Copper: 0.049, Manganese: 0.21,
        Selenium: 2.5, Iodine: 2, Chromium: 2, Molybdenum: 6, Fluoride: 5, Boron: 0.3, Silicon: 1.5, Sulfur: 130, Chloride: 30,
        Lithium: 1, Vanadium: 0.5, Cobalt: 0.3, Strontium: 0.2, Nickel: 8, Germanium: 0.01, Rubidium: 80, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 20, 'Dietary Nitrate': 20 },
    antinutrients: { 'Phytic Acid': 80, 'Oxalic Acid': 20, Goitrogens: 2, Lectins: 1 },
    antioxidants: {
        'Total Polyphenols': 245, 'Total Flavonoids': 8, Quercetin: 3.2, Kaempferol: 7.8, Glutathione: 1.5,
        Sulforaphane: 5, Glucoraphanin: 40, DIM: 2.5
    },
    contaminants: { Cadmium: 0.8, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1, Calcium: 0.5 }
};
