import type { SparseFoodProfile } from '../../../types/food.ts';

export const carrot: SparseFoodProfile = {
    id: 'carrot',
    displayName: 'Carrot (Raw)',
    aliases: ['carrot', 'carrots', 'morot', 'morötter'],
    insights: {
        family: 'Daucus carota (Apiaceae, Root)',
        tags: ['Beta-Carotene', 'Vitamin A', 'Low Calorie'],
        superpower: 'One of the richest beta- and alpha-carotene sources, converted to vitamin A as needed.',
        nuance: 'Carotenoid absorption is poor without fat; very large intakes can tint the skin orange (harmless).',
        prepTip: 'Cooking and pairing with fat markedly increases carotenoid bioavailability.'
    },
    general: { Calories: 41, Water: 88.3 },
    carbohydrates: {
        'Total Carbohydrates': 9.6, 'Soluble Fiber': 0.8, 'Insoluble Fiber': 2, 'Total Sugars': 4.7, Sucrose: 3.6, Glucose: 0.6,
        Fructose: 0.5, Pectin: 0.5, Starch: 1.4
    },
    lipids: {
        'Total Fat': 0.24, 'Saturated Fat': 0.037, 'Monounsaturated Fat': 0.014, 'Polyunsaturated Fat': 0.117, 'Omega-6 Total': 0.115,
        LA: 0.115, 'Omega-3 Total': 0.002, ALA: 0.002, Phytosterols: 16, 'Beta-Sitosterol': 12, Campesterol: 2, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 0.93, Tryptophan: 0.012, Threonine: 0.191, Isoleucine: 0.077, Leucine: 0.09, Lysine: 0.076, Methionine: 0.011,
        Cystine: 0.009, Phenylalanine: 0.065, Tyrosine: 0.004, Valine: 0.069, Histidine: 0.027, Alanine: 0.122, Arginine: 0.065,
        'Aspartic Acid': 0.147, 'Glutamic Acid': 0.328, Glycine: 0.052, Proline: 0.041, Serine: 0.049
    },
    organic_acids: { 'Citric Acid': 100, 'Malic Acid': 200 },
    biogenic_amines: { Histamine: 0.1 },
    nucleic_acids_and_purines: { 'Total Purines': 17 },
    vitamins: {
        'Vitamin A Total': 835, 'Alpha-Carotene': 3477, 'Beta-Carotene': 8285, 'Lutein & Zeaxanthin': 256,
        'Vitamin B1 (Thiamine)': 0.066, 'Vitamin B2 (Riboflavin)': 0.058, 'Vitamin B3 (Niacin)': 0.983,
        'Vitamin B5 (Pantothenic Acid)': 0.273, 'Vitamin B6': 0.138, 'Vitamin B7 (Biotin)': 0.6, 'Vitamin B9 (Folate DFE)': 19,
        'Vitamin C': 5.9, 'Vitamin E Total': 0.66, 'Alpha-Tocopherol': 0.66, 'Vitamin K1': 13.2, Choline: 8.8, Betaine: 0.4
    },
    minerals: {
        Calcium: 33, Iron: 0.3, Magnesium: 12, Phosphorus: 35, Potassium: 320, Sodium: 69, Zinc: 0.24, Copper: 0.045, Manganese: 0.14,
        Selenium: 0.1, Iodine: 2, Chromium: 1, Molybdenum: 1, Fluoride: 3, Boron: 0.3, Silicon: 2, Sulfur: 6, Chloride: 70,
        Lithium: 1, Vanadium: 0.5, Cobalt: 0.3, Strontium: 0.3, Nickel: 6, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 25, 'Dietary Nitrate': 25 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 15, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 60, 'Total Flavonoids': 0.5, Quercetin: 0.1, Apigenin: 0.05, Glutathione: 0.3, 'Chlorogenic Acid': 4 },
    contaminants: { Cadmium: 2, Lead: 1 },
    absorption: { 'Total Protein': 0.75, Iron: 0.08, 'Beta-Carotene': 0.1, 'Alpha-Carotene': 0.1 }
};
