import type { SparseFoodProfile } from '../../../types/food.ts';

export const hazelnuts: SparseFoodProfile = {
    id: 'hazelnuts',
    displayName: 'Hazelnuts (Raw)',
    aliases: ['hazelnuts', 'hazelnut', 'hasselnöt'],
    insights: {
        family: 'Corylus avellana (tree nut)',
        tags: ['Vitamin E', 'Manganese', 'Oleic acid'],
        superpower: 'Rich in oleic acid, vitamin E, manganese and copper.',
        nuance: 'A common allergen, often linked to birch pollen.',
        prepTip: 'Lightly roast for flavour.'
    },
    general: { Calories: 628, Water: 5.3 },
    carbohydrates: { 'Total Carbohydrates': 16.7, 'Soluble Fiber': 1.5, 'Insoluble Fiber': 8.2, Starch: 0.5, 'Total Sugars': 4.34, Sucrose: 4.2, Glucose: 0.07, Fructose: 0.07 },
    lipids: {
        'Total Fat': 60.8, 'Saturated Fat': 4.5, 'Palmitic Acid (C16:0)': 3100, 'Stearic Acid (C18:0)': 1270, 'Monounsaturated Fat': 45.7,
        'Oleic Acid (C18:1)': 45.4, 'Palmitoleic Acid (C16:1)': 0.12, 'Polyunsaturated Fat': 7.9, Phytosterols: 96, 'Beta-Sitosterol': 89,
        Campesterol: 6, 'Omega-3 Total': 0.087, ALA: 0.087, 'Omega-6 Total': 7.83, LA: 7.83
    },
    proteins_and_aminos: {
        'Total Protein': 15, Tryptophan: 0.19, Threonine: 0.5, Isoleucine: 0.55, Leucine: 1.06, Lysine: 0.42, Methionine: 0.22, Cystine: 0.28,
        Phenylalanine: 0.66, Tyrosine: 0.36, Valine: 0.7, Histidine: 0.43, Alanine: 0.73, Arginine: 2.21, 'Aspartic Acid': 1.68,
        'Glutamic Acid': 3.71, Glycine: 0.72, Proline: 0.56, Serine: 0.74
    },
    nucleic_acids_and_purines: { 'Total Purines': 30, RNA: 70, DNA: 20 },
    vitamins: {
        'Vitamin A Total': 1, 'Beta-Carotene': 11, 'Lutein & Zeaxanthin': 92, 'Vitamin B1 (Thiamine)': 0.64, 'Vitamin B2 (Riboflavin)': 0.11,
        'Vitamin B3 (Niacin)': 1.8, 'Vitamin B5 (Pantothenic Acid)': 0.92, 'Vitamin B6': 0.56, 'Vitamin B7 (Biotin)': 60,
        'Vitamin B9 (Folate DFE)': 113, 'Vitamin C': 6.3, 'Vitamin E Total': 15, 'Alpha-Tocopherol': 15, 'Beta-Tocopherol': 0.33,
        'Vitamin K1': 14, Choline: 46, Betaine: 0.4
    },
    minerals: {
        Calcium: 114, Iron: 4.7, Magnesium: 163, Phosphorus: 290, Potassium: 680, Zinc: 2.45, Copper: 1.73, Manganese: 6.18,
        Selenium: 2.4, Iodine: 2, Chromium: 3, Molybdenum: 30, Fluoride: 20, Boron: 1.5, Silicon: 2, Sulfur: 150, Chloride: 20,
        Lithium: 0.8, Vanadium: 0.3, Cobalt: 5, Strontium: 1, Nickel: 170, Germanium: 0.05, Rubidium: 500, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 100, Spermidine: 1.3 },
    antinutrients: { 'Phytic Acid': 900, 'Oxalic Acid': 170, Tannins: 250 },
    antioxidants: { 'Total Polyphenols': 500, 'Total Flavonoids': 12, Anthocyanins: 6, Lignans: 0.1 },
    contaminants: { Cadmium: 1, Lead: 0.5 },
    absorption: { Calories: 0.85, 'Total Fat': 0.85, 'Total Protein': 0.8, Iron: 0.06, Zinc: 0.2 }
};
