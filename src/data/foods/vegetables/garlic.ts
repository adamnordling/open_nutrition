import type { SparseFoodProfile } from '../../../types/food.ts';

export const garlic: SparseFoodProfile = {
    id: 'garlic',
    displayName: 'Garlic (Raw)',
    aliases: ['garlic', 'garlic clove', 'vitlök', 'vitlok'],
    insights: {
        family: 'Allium sativum (Amaryllidaceae)',
        tags: ['Allicin', 'Manganese', 'High FODMAP'],
        superpower: 'Crushing releases allicin from alliin, a sulfur compound studied for blood pressure and antimicrobial effects.',
        nuance: 'Very high in fructans; blood-thinning at supplemental doses. Typical servings are only a few grams.',
        prepTip: 'Crush or chop and wait 10 minutes before heating so allicin can form.'
    },
    general: { Calories: 149, Water: 58.6 },
    carbohydrates: {
        'Total Carbohydrates': 33.1, 'Soluble Fiber': 1.0, 'Insoluble Fiber': 1.1, 'Total Sugars': 1, Sucrose: 0.2, Glucose: 0.4,
        Fructose: 0.4, Starch: 4
    },
    lipids: {
        'Total Fat': 0.5, 'Saturated Fat': 0.089, 'Monounsaturated Fat': 0.011, 'Polyunsaturated Fat': 0.249, 'Omega-6 Total': 0.229,
        LA: 0.229, 'Omega-3 Total': 0.02, ALA: 0.02, Phytosterols: 23, 'Beta-Sitosterol': 17, Campesterol: 3, Stigmasterol: 2
    },
    proteins_and_aminos: {
        'Total Protein': 6.36, Tryptophan: 0.066, Threonine: 0.158, Isoleucine: 0.217, Leucine: 0.308, Lysine: 0.273, Methionine: 0.076,
        Cystine: 0.07, Phenylalanine: 0.204, Tyrosine: 0.095, Valine: 0.291, Histidine: 0.113, Alanine: 0.195, Arginine: 0.634,
        'Aspartic Acid': 0.489, 'Glutamic Acid': 0.805, Glycine: 0.25, Proline: 0.1, Serine: 0.19
    },
    organic_acids: { 'Citric Acid': 200, 'Malic Acid': 200 },
    biogenic_amines: { Histamine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 25 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.2, 'Vitamin B2 (Riboflavin)': 0.11, 'Vitamin B3 (Niacin)': 0.7, 'Vitamin B5 (Pantothenic Acid)': 0.596,
        'Vitamin B6': 1.235, 'Vitamin B7 (Biotin)': 2, 'Vitamin B9 (Folate DFE)': 3, 'Vitamin C': 31.2, 'Vitamin E Total': 0.08,
        'Alpha-Tocopherol': 0.08, 'Vitamin K1': 1.7, Choline: 23.2
    },
    minerals: {
        Calcium: 181, Iron: 1.7, Magnesium: 25, Phosphorus: 153, Potassium: 401, Sodium: 17, Zinc: 1.16, Copper: 0.299, Manganese: 1.672,
        Selenium: 14.2, Iodine: 3, Chromium: 2, Molybdenum: 5, Fluoride: 10, Boron: 0.6, Silicon: 3, Sulfur: 70, Chloride: 30,
        Lithium: 1, Vanadium: 0.5, Cobalt: 1, Strontium: 0.5, Nickel: 10, Germanium: 0.5, Rubidium: 150, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 20, 'Dietary Nitrate': 10, Spermidine: 0.5 },
    antinutrients: { 'Phytic Acid': 100, 'Oxalic Acid': 10, Lectins: 2, Saponins: 15 },
    antioxidants: { 'Total Polyphenols': 230, 'Total Flavonoids': 5, Quercetin: 1.7, Allicin: 25, Glutathione: 10 },
    contaminants: { Cadmium: 1, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
