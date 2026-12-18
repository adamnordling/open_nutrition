import type { SparseFoodProfile } from '../../../types/food.ts';

export const radish: SparseFoodProfile = {
    id: 'radish',
    displayName: 'Radish (Raw)',
    aliases: ['radish', 'radishes', 'rädisa', 'radisa', 'rädisor'],
    insights: {
        family: 'Raphanus sativus (Cruciferae)',
        tags: ['Vitamin C', 'Glucosinolates', 'Very Low Calorie'],
        superpower: 'Peppery bite from isothiocyanates, with decent vitamin C and folate for almost no calories.',
        nuance: 'Goitrogenic only in very large raw intakes; may irritate sensitive stomachs.',
        prepTip: 'Eat raw and fresh for the sharpest glucosinolate activity; the greens are edible.'
    },
    general: { Calories: 16, Water: 95.3 },
    carbohydrates: {
        'Total Carbohydrates': 3.4, 'Soluble Fiber': 0.5, 'Insoluble Fiber': 1.1, 'Total Sugars': 1.9, Glucose: 0.9, Fructose: 0.9, Sucrose: 0.1
    },
    lipids: {
        'Total Fat': 0.1, 'Saturated Fat': 0.032, 'Monounsaturated Fat': 0.017, 'Polyunsaturated Fat': 0.04, 'Omega-3 Total': 0.01,
        ALA: 0.01, 'Omega-6 Total': 0.03, LA: 0.03, Phytosterols: 14, 'Beta-Sitosterol': 11, Campesterol: 2, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 0.68, Tryptophan: 0.007, Threonine: 0.027, Isoleucine: 0.027, Leucine: 0.044, Lysine: 0.04, Methionine: 0.007,
        Cystine: 0.008, Phenylalanine: 0.029, Tyrosine: 0.019, Valine: 0.036, Histidine: 0.014, Alanine: 0.032, Arginine: 0.052,
        'Aspartic Acid': 0.09, 'Glutamic Acid': 0.18, Glycine: 0.03, Proline: 0.03, Serine: 0.03
    },
    organic_acids: { 'Citric Acid': 80, 'Malic Acid': 100 },
    biogenic_amines: { Histamine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 14 },
    vitamins: {
        'Vitamin A Total': 0, 'Lutein & Zeaxanthin': 10, 'Vitamin B1 (Thiamine)': 0.012, 'Vitamin B2 (Riboflavin)': 0.039,
        'Vitamin B3 (Niacin)': 0.254, 'Vitamin B5 (Pantothenic Acid)': 0.19, 'Vitamin B6': 0.071, 'Vitamin B7 (Biotin)': 0.9,
        'Vitamin B9 (Folate DFE)': 25, 'Vitamin C': 14.8, 'Vitamin E Total': 0, 'Vitamin K1': 1.3, Choline: 6.5
    },
    minerals: {
        Calcium: 25, Iron: 0.34, Magnesium: 10, Phosphorus: 20, Potassium: 233, Sodium: 39, Zinc: 0.28, Copper: 0.05, Manganese: 0.069,
        Selenium: 0.6, Iodine: 2, Chromium: 1, Molybdenum: 2, Fluoride: 4, Boron: 0.2, Silicon: 1, Sulfur: 25, Chloride: 60,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.2, Strontium: 0.1, Nickel: 5, Germanium: 0.01, Rubidium: 50, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 8, 'Dietary Nitrate': 100 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 5, Goitrogens: 2, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 60, 'Total Flavonoids': 2, Kaempferol: 0.5, Quercetin: 0.2, Glutathione: 1, Glucoraphanin: 2 },
    contaminants: { Cadmium: 0.6, Lead: 0.4 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
