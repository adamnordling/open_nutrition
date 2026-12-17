import type { SparseFoodProfile } from '../../../types/food.ts';

export const walnuts: SparseFoodProfile = {
    id: 'walnuts',
    displayName: 'Walnuts (Raw)',
    aliases: ['walnuts', 'walnut', 'valnöt'],
    insights: {
        family: 'Juglans regia (tree nut)',
        tags: ['ALA omega-3', 'Ellagitannins', 'Melatonin'],
        superpower: 'The nut with by far the most omega-3, and very rich in polyphenols.',
        nuance: 'The polyunsaturated fat goes rancid easily.',
        prepTip: 'Store in the fridge or freezer.'
    },
    general: { Calories: 654, Water: 4.1 },
    carbohydrates: { 'Total Carbohydrates': 13.7, 'Soluble Fiber': 1.5, 'Insoluble Fiber': 5.2, Starch: 0.06, 'Total Sugars': 2.6, Sucrose: 2.4, Glucose: 0.08, Fructose: 0.09 },
    lipids: {
        'Total Fat': 65.2, 'Saturated Fat': 6.1, 'Palmitic Acid (C16:0)': 4400, 'Stearic Acid (C18:0)': 1660, 'Monounsaturated Fat': 8.9,
        'Oleic Acid (C18:1)': 8.8, 'Polyunsaturated Fat': 47.2, Phytosterols: 110, 'Beta-Sitosterol': 87, Campesterol: 5,
        Phosphatidylcholine: 250, 'Omega-3 Total': 9.1, ALA: 9.1, 'Omega-6 Total': 38.1, LA: 38.1
    },
    proteins_and_aminos: {
        'Total Protein': 15.2, Tryptophan: 0.17, Threonine: 0.6, Isoleucine: 0.63, Leucine: 1.17, Lysine: 0.42, Methionine: 0.24, Cystine: 0.21,
        Phenylalanine: 0.71, Tyrosine: 0.41, Valine: 0.75, Histidine: 0.39, Alanine: 0.7, Arginine: 2.28, 'Aspartic Acid': 1.83,
        'Glutamic Acid': 2.82, Glycine: 0.82, Proline: 0.71, Serine: 0.93
    },
    nucleic_acids_and_purines: { 'Total Purines': 25, RNA: 80, DNA: 20 },
    vitamins: {
        'Vitamin A Total': 1, 'Beta-Carotene': 12, 'Lutein & Zeaxanthin': 9, 'Vitamin B1 (Thiamine)': 0.34, 'Vitamin B2 (Riboflavin)': 0.15,
        'Vitamin B3 (Niacin)': 1.1, 'Vitamin B5 (Pantothenic Acid)': 0.57, 'Vitamin B6': 0.537, 'Vitamin B7 (Biotin)': 19,
        'Vitamin B9 (Folate DFE)': 98, 'Vitamin C': 1.3, 'Vitamin E Total': 0.7, 'Alpha-Tocopherol': 0.7, 'Gamma-Tocopherol': 20.8,
        'Delta-Tocopherol': 1.9, 'Vitamin K1': 2.7, Choline: 39, Betaine: 0.3
    },
    minerals: {
        Calcium: 98, Iron: 2.91, Magnesium: 158, Phosphorus: 346, Potassium: 441, Sodium: 2, Zinc: 3.09, Copper: 1.59, Manganese: 3.41,
        Selenium: 4.9, Iodine: 3, Chromium: 3, Molybdenum: 30, Fluoride: 60, Boron: 1.3, Silicon: 1, Sulfur: 150, Chloride: 30,
        Lithium: 0.8, Vanadium: 0.3, Cobalt: 2, Strontium: 0.6, Nickel: 130, Germanium: 0.05, Rubidium: 400, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 200, Spermidine: 1.7, 'Coenzyme Q10': 1.9 },
    antinutrients: { 'Phytic Acid': 900, 'Oxalic Acid': 70, Tannins: 300, Lectins: 0.2 },
    antioxidants: { 'Total Polyphenols': 1550, 'Total Flavonoids': 3, Ellagitannins: 800, Melatonin: 0.0004, Lignans: 0.1, Glutathione: 15 },
    contaminants: { Cadmium: 0.5, Lead: 0.5 },
    absorption: { Calories: 0.8, 'Total Fat': 0.85, 'Total Protein': 0.8, Iron: 0.06, Zinc: 0.2 }
};
