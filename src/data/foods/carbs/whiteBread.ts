import type { SparseFoodProfile } from '../../../types/food.ts';

export const whiteBread: SparseFoodProfile = {
    id: 'white_bread',
    displayName: 'White Wheat Bread',
    aliases: ['white bread', 'wheat bread', 'franska'],
    insights: {
        family: 'Triticum aestivum (refined wheat)',
        tags: ['Quick carbs', 'Contains gluten', 'Salt source'],
        superpower: 'Easy, fast energy that is simple to digest.',
        nuance: 'Little fiber, raises blood sugar fast and adds a lot of salt. Recipes vary widely.',
        prepTip: 'Toast lightly: dark toast forms acrylamide.'
    },
    general: { Calories: 266, Water: 36 },
    carbohydrates: {
        'Total Carbohydrates': 49, 'Soluble Fiber': 1, 'Insoluble Fiber': 1.7, Inulin: 0.5, FOS: 0.3, Starch: 41, 'Resistant Starch': 1,
        'Total Sugars': 5, Glucose: 1.8, Fructose: 2, Maltose: 1, 'Added Sugars': 3
    },
    lipids: {
        'Total Fat': 3.3, 'Saturated Fat': 0.7, 'Palmitic Acid (C16:0)': 520, 'Stearic Acid (C18:0)': 150, 'Monounsaturated Fat': 0.7,
        'Oleic Acid (C18:1)': 0.68, 'Polyunsaturated Fat': 1.4, 'Trans Fat': 0.02, Phytosterols: 30, 'Beta-Sitosterol': 18,
        'Omega-3 Total': 0.1, ALA: 0.1, 'Omega-6 Total': 1.3, LA: 1.3
    },
    proteins_and_aminos: {
        'Total Protein': 8.9, Tryptophan: 0.1, Threonine: 0.25, Isoleucine: 0.34, Leucine: 0.63, Lysine: 0.22, Methionine: 0.15, Cystine: 0.19,
        Phenylalanine: 0.44, Tyrosine: 0.26, Valine: 0.38, Histidine: 0.19, Alanine: 0.28, Arginine: 0.32, 'Aspartic Acid': 0.41,
        'Glutamic Acid': 2.9, Glycine: 0.31, Proline: 0.93, Serine: 0.43
    },
    organic_acids: { 'Lactic Acid': 50, 'Acetic Acid': 40 },
    nucleic_acids_and_purines: { 'Total Purines': 15, RNA: 80, DNA: 15 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.1, 'Vitamin B2 (Riboflavin)': 0.06, 'Vitamin B3 (Niacin)': 1.1, 'Vitamin B5 (Pantothenic Acid)': 0.4,
        'Vitamin B6': 0.08, 'Vitamin B7 (Biotin)': 2, 'Vitamin B9 (Folate DFE)': 30, 'Vitamin E Total': 0.2, 'Alpha-Tocopherol': 0.2,
        'Vitamin K1': 3, Choline: 14, Betaine: 50
    },
    minerals: {
        Calcium: 30, Iron: 1, Magnesium: 25, Phosphorus: 100, Potassium: 115, Sodium: 480, Zinc: 0.8, Copper: 0.12, Manganese: 0.55,
        Selenium: 22, Iodine: 3, Chromium: 1, Molybdenum: 20, Fluoride: 40, Boron: 0.05, Silicon: 1.5, Sulfur: 80, Chloride: 750,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.3, Strontium: 0.2, Nickel: 8, Germanium: 0.01, Rubidium: 70, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 40, Spermidine: 0.7 },
    antinutrients: { 'Phytic Acid': 60, 'Oxalic Acid': 15, Lectins: 0.2 },
    antioxidants: { 'Total Polyphenols': 30 },
    contaminants: { Cadmium: 1.5, Lead: 0.5, Acrylamide: 3, 'Inorganic Arsenic': 0.3 },
    absorption: { 'Total Protein': 0.9, Iron: 0.1, Zinc: 0.3 }
};
