import type { SparseFoodProfile } from '../../../types/food.ts';

export const macadamias: SparseFoodProfile = {
    id: 'macadamias',
    displayName: 'Macadamia Nuts (Raw)',
    aliases: ['macadamia', 'macadamia nuts', 'macadamianötter'],
    insights: {
        family: 'Macadamia integrifolia (tree nut)',
        tags: ['Monounsaturated fat', 'Thiamine', 'Low carb'],
        superpower: 'The highest share of monounsaturated fat of any nut, including rare palmitoleic acid.',
        nuance: 'Very calorie-dense with little protein.',
        prepTip: 'A small handful goes a long way.'
    },
    general: { Calories: 718, Water: 1.4 },
    carbohydrates: { 'Total Carbohydrates': 13.8, 'Soluble Fiber': 1.5, 'Insoluble Fiber': 7.1, Starch: 1.05, 'Total Sugars': 4.57, Sucrose: 4.4, Glucose: 0.07, Fructose: 0.07 },
    lipids: {
        'Total Fat': 75.8, 'Saturated Fat': 12.1, 'Lauric Acid (C12:0)': 76, 'Myristic Acid (C14:0)': 660, 'Palmitic Acid (C16:0)': 6040,
        'Stearic Acid (C18:0)': 2330, 'Arachidic Acid (C20:0)': 1940, 'Behenic Acid (C22:0)': 620, 'Monounsaturated Fat': 58.9,
        'Oleic Acid (C18:1)': 43.8, 'Palmitoleic Acid (C16:1)': 13, 'Polyunsaturated Fat': 1.5, Phytosterols: 116, 'Beta-Sitosterol': 108,
        Campesterol: 8, 'Omega-3 Total': 0.21, ALA: 0.21, 'Omega-6 Total': 1.3, LA: 1.3
    },
    proteins_and_aminos: {
        'Total Protein': 7.9, Tryptophan: 0.067, Threonine: 0.37, Isoleucine: 0.31, Leucine: 0.6, Lysine: 0.018, Methionine: 0.023, Cystine: 0.006,
        Phenylalanine: 0.67, Tyrosine: 0.51, Valine: 0.36, Histidine: 0.2, Alanine: 0.39, Arginine: 1.4, 'Aspartic Acid': 1.1,
        'Glutamic Acid': 2.27, Glycine: 0.45, Proline: 0.47, Serine: 0.42
    },
    nucleic_acids_and_purines: { 'Total Purines': 20, RNA: 40, DNA: 10 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 1.2, 'Vitamin B2 (Riboflavin)': 0.16, 'Vitamin B3 (Niacin)': 2.47, 'Vitamin B5 (Pantothenic Acid)': 0.76,
        'Vitamin B6': 0.275, 'Vitamin B7 (Biotin)': 6, 'Vitamin B9 (Folate DFE)': 11, 'Vitamin C': 1.2, 'Vitamin E Total': 0.54,
        'Alpha-Tocopherol': 0.54, Choline: 45
    },
    minerals: {
        Calcium: 85, Iron: 3.69, Magnesium: 130, Phosphorus: 188, Potassium: 368, Sodium: 5, Zinc: 1.3, Copper: 0.76, Manganese: 4.13,
        Selenium: 3.6, Iodine: 2, Chromium: 2, Molybdenum: 20, Fluoride: 10, Boron: 0.7, Silicon: 1, Sulfur: 80, Chloride: 10,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 2, Strontium: 0.5, Nickel: 50, Germanium: 0.03, Rubidium: 200, Tin: 0.02
    },
    cellular_bioactives: { Spermidine: 0.6 },
    antinutrients: { 'Phytic Acid': 300, 'Oxalic Acid': 40 },
    antioxidants: { 'Total Polyphenols': 120 },
    contaminants: { Cadmium: 1, Lead: 0.5 },
    absorption: { Calories: 0.9, 'Total Fat': 0.9, 'Total Protein': 0.8, Iron: 0.07 }
};
