import type { SparseFoodProfile } from '../../../types/food.ts';

export const cashews: SparseFoodProfile = {
    id: 'cashews',
    displayName: 'Cashew Nuts',
    aliases: ['cashews', 'cashew', 'cashewnötter'],
    insights: {
        family: 'Anacardium occidentale (tree nut)',
        tags: ['Copper', 'Magnesium', 'Zinc'],
        superpower: 'Very rich in copper, magnesium, iron and zinc.',
        nuance: 'More starch and less fiber than other nuts.',
        prepTip: 'Choose unsalted.'
    },
    general: { Calories: 553, Water: 5.2 },
    carbohydrates: { 'Total Carbohydrates': 30.2, 'Soluble Fiber': 0.5, 'Insoluble Fiber': 2.8, Starch: 20.9, 'Total Sugars': 5.9, Sucrose: 5.8, Glucose: 0.05, Fructose: 0.05, GOS: 0.8 },
    lipids: {
        'Total Fat': 43.9, 'Saturated Fat': 7.8, 'Palmitic Acid (C16:0)': 3920, 'Stearic Acid (C18:0)': 3220, 'Arachidic Acid (C20:0)': 270,
        'Monounsaturated Fat': 23.8, 'Oleic Acid (C18:1)': 23.5, 'Palmitoleic Acid (C16:1)': 0.14, 'Polyunsaturated Fat': 7.8,
        Phytosterols: 158, 'Beta-Sitosterol': 113, Campesterol: 9, 'Omega-3 Total': 0.06, ALA: 0.06, 'Omega-6 Total': 7.7, LA: 7.7
    },
    proteins_and_aminos: {
        'Total Protein': 18.2, Tryptophan: 0.29, Threonine: 0.69, Isoleucine: 0.79, Leucine: 1.47, Lysine: 0.93, Methionine: 0.36, Cystine: 0.39,
        Phenylalanine: 0.95, Tyrosine: 0.51, Valine: 1.09, Histidine: 0.46, Alanine: 0.84, Arginine: 2.12, 'Aspartic Acid': 1.8,
        'Glutamic Acid': 4.5, Glycine: 0.94, Proline: 0.81, Serine: 1.08
    },
    nucleic_acids_and_purines: { 'Total Purines': 35, RNA: 90, DNA: 25 },
    vitamins: {
        'Lutein & Zeaxanthin': 22, 'Vitamin B1 (Thiamine)': 0.42, 'Vitamin B2 (Riboflavin)': 0.06, 'Vitamin B3 (Niacin)': 1.06,
        'Vitamin B5 (Pantothenic Acid)': 0.86, 'Vitamin B6': 0.42, 'Vitamin B7 (Biotin)': 13, 'Vitamin B9 (Folate DFE)': 25,
        'Vitamin C': 0.5, 'Vitamin E Total': 0.9, 'Alpha-Tocopherol': 0.9, 'Gamma-Tocopherol': 5.3, 'Vitamin K1': 34, Choline: 61, Betaine: 11
    },
    minerals: {
        Calcium: 37, Iron: 6.68, Magnesium: 292, Phosphorus: 593, Potassium: 660, Sodium: 12, Zinc: 5.78, Copper: 2.2, Manganese: 1.66,
        Selenium: 19.9, Iodine: 2, Chromium: 3, Molybdenum: 30, Fluoride: 40, Boron: 1.2, Silicon: 2, Sulfur: 190, Chloride: 30,
        Lithium: 0.8, Vanadium: 0.3, Cobalt: 3, Strontium: 0.5, Nickel: 500, Germanium: 0.05, Rubidium: 700, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 120, Spermidine: 0.8 },
    antinutrients: { 'Phytic Acid': 900, 'Oxalic Acid': 260, Tannins: 30, Lectins: 0.2, 'Trypsin Inhibitors': 0.2 },
    antioxidants: { 'Total Polyphenols': 230, Lignans: 0.1 },
    contaminants: { Cadmium: 0.8, Lead: 0.5 },
    absorption: { Calories: 0.85, 'Total Fat': 0.85, 'Total Protein': 0.82, Iron: 0.06, Zinc: 0.2 }
};
