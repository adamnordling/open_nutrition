import type { SparseFoodProfile } from '../../../types/food.ts';

export const pecans: SparseFoodProfile = {
    id: 'pecans',
    displayName: 'Pecans (Raw)',
    aliases: ['pecans', 'pecan', 'pekannöt'],
    insights: {
        family: 'Carya illinoinensis (tree nut)',
        tags: ['Polyphenols', 'Manganese', 'Low carb'],
        superpower: 'One of the most antioxidant-rich nuts, with very few digestible carbs.',
        nuance: 'Among the most calorie-dense nuts and modest in protein.',
        prepTip: 'Freeze to keep them from going rancid.'
    },
    general: { Calories: 691, Water: 3.5 },
    carbohydrates: { 'Total Carbohydrates': 13.9, 'Soluble Fiber': 1.5, 'Insoluble Fiber': 8.1, Starch: 0.5, 'Total Sugars': 3.97, Sucrose: 3.9, Glucose: 0.04, Fructose: 0.04 },
    lipids: {
        'Total Fat': 72, 'Saturated Fat': 6.2, 'Palmitic Acid (C16:0)': 4350, 'Stearic Acid (C18:0)': 1750, 'Monounsaturated Fat': 40.8,
        'Oleic Acid (C18:1)': 40.6, 'Polyunsaturated Fat': 21.6, Phytosterols: 102, 'Beta-Sitosterol': 89, Campesterol: 5, Stigmasterol: 3,
        'Omega-3 Total': 0.99, ALA: 0.99, 'Omega-6 Total': 20.6, LA: 20.6
    },
    proteins_and_aminos: {
        'Total Protein': 9.2, Tryptophan: 0.093, Threonine: 0.31, Isoleucine: 0.34, Leucine: 0.6, Lysine: 0.29, Methionine: 0.18, Cystine: 0.15,
        Phenylalanine: 0.43, Tyrosine: 0.22, Valine: 0.41, Histidine: 0.26, Alanine: 0.4, Arginine: 1.18, 'Aspartic Acid': 0.93,
        'Glutamic Acid': 1.83, Glycine: 0.45, Proline: 0.36, Serine: 0.47
    },
    nucleic_acids_and_purines: { 'Total Purines': 20, RNA: 50, DNA: 15 },
    vitamins: {
        'Vitamin A Total': 3, 'Beta-Carotene': 29, 'Lutein & Zeaxanthin': 17, 'Vitamin B1 (Thiamine)': 0.66, 'Vitamin B2 (Riboflavin)': 0.13,
        'Vitamin B3 (Niacin)': 1.17, 'Vitamin B5 (Pantothenic Acid)': 0.86, 'Vitamin B6': 0.21, 'Vitamin B7 (Biotin)': 20,
        'Vitamin B9 (Folate DFE)': 22, 'Vitamin C': 1.1, 'Vitamin E Total': 1.4, 'Alpha-Tocopherol': 1.4, 'Gamma-Tocopherol': 24.4,
        'Vitamin K1': 3.5, Choline: 40, Betaine: 0.7
    },
    minerals: {
        Calcium: 70, Iron: 2.53, Magnesium: 121, Phosphorus: 277, Potassium: 410, Zinc: 4.53, Copper: 1.2, Manganese: 4.5,
        Selenium: 3.8, Iodine: 2, Chromium: 3, Molybdenum: 30, Fluoride: 10, Boron: 0.7, Silicon: 1, Sulfur: 100, Chloride: 10,
        Lithium: 0.8, Vanadium: 0.2, Cobalt: 3, Strontium: 0.5, Nickel: 150, Germanium: 0.05, Rubidium: 300, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 80, Spermidine: 0.7 },
    antinutrients: { 'Phytic Acid': 800, 'Oxalic Acid': 65, Tannins: 500 },
    antioxidants: { 'Total Polyphenols': 1280, 'Total Flavonoids': 34, Anthocyanins: 18, Ellagitannins: 30, Lignans: 0.1 },
    contaminants: { Cadmium: 2, Lead: 0.5 },
    absorption: { Calories: 0.9, 'Total Fat': 0.9, 'Total Protein': 0.8, Iron: 0.06, Zinc: 0.2 }
};
