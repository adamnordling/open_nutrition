import type { SparseFoodProfile } from '../../../types/food.ts';

export const wholeWheatBread: SparseFoodProfile = {
    id: 'whole_wheat_bread',
    displayName: 'Whole Wheat Bread',
    aliases: ['whole wheat bread', 'wholegrain bread', 'fullkornsbröd'],
    insights: {
        family: 'Triticum aestivum (whole grain)',
        tags: ['Whole grain', 'Fiber', 'Contains gluten'],
        superpower: 'A solid everyday source of fiber, manganese, selenium and B vitamins.',
        nuance: '"Brown" is not the same as wholegrain: check the label. Salt content is high.',
        prepTip: 'Long sourdough fermentation improves mineral uptake.'
    },
    general: { Calories: 252, Water: 39 },
    carbohydrates: {
        'Total Carbohydrates': 43, 'Soluble Fiber': 1.5, 'Insoluble Fiber': 4.5, Inulin: 0.6, FOS: 0.4, Starch: 31, 'Resistant Starch': 1,
        'Total Sugars': 4.4, Glucose: 1.5, Fructose: 1.8, Maltose: 0.8, 'Added Sugars': 2.5
    },
    lipids: {
        'Total Fat': 3.5, 'Saturated Fat': 0.7, 'Palmitic Acid (C16:0)': 500, 'Stearic Acid (C18:0)': 100, 'Monounsaturated Fat': 0.65,
        'Oleic Acid (C18:1)': 0.63, 'Polyunsaturated Fat': 1.6, Phytosterols: 60, 'Beta-Sitosterol': 36, Campesterol: 12,
        'Omega-3 Total': 0.11, ALA: 0.11, 'Omega-6 Total': 1.5, LA: 1.5
    },
    proteins_and_aminos: {
        'Total Protein': 12.4, Tryptophan: 0.15, Threonine: 0.37, Isoleucine: 0.47, Leucine: 0.85, Lysine: 0.36, Methionine: 0.2, Cystine: 0.27,
        Phenylalanine: 0.59, Tyrosine: 0.36, Valine: 0.56, Histidine: 0.29, Alanine: 0.45, Arginine: 0.56, 'Aspartic Acid': 0.65,
        'Glutamic Acid': 3.8, Glycine: 0.49, Proline: 1.2, Serine: 0.59
    },
    organic_acids: { 'Lactic Acid': 100, 'Acetic Acid': 60 },
    nucleic_acids_and_purines: { 'Total Purines': 35, RNA: 120, DNA: 20 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.39, 'Vitamin B2 (Riboflavin)': 0.17, 'Vitamin B3 (Niacin)': 4.4, 'Vitamin B5 (Pantothenic Acid)': 0.6,
        'Vitamin B6': 0.22, 'Vitamin B7 (Biotin)': 6, 'Vitamin B9 (Folate DFE)': 42, 'Vitamin E Total': 0.6, 'Alpha-Tocopherol': 0.6,
        'Vitamin K1': 7, Choline: 27, Betaine: 70
    },
    minerals: {
        Calcium: 55, Iron: 2.5, Magnesium: 76, Phosphorus: 212, Potassium: 254, Sodium: 450, Zinc: 1.77, Copper: 0.23, Manganese: 2.1,
        Selenium: 26, Iodine: 3, Chromium: 3, Molybdenum: 35, Fluoride: 40, Boron: 0.15, Silicon: 3, Sulfur: 110, Chloride: 720,
        Lithium: 0.6, Vanadium: 0.3, Cobalt: 0.6, Strontium: 0.3, Nickel: 20, Germanium: 0.02, Rubidium: 150, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 140, Spermidine: 1.8 },
    antinutrients: { 'Phytic Acid': 350, 'Oxalic Acid': 40, Lectins: 0.4 },
    antioxidants: { 'Total Polyphenols': 90, Lignans: 0.3 },
    contaminants: { Cadmium: 2.5, Lead: 0.5, Acrylamide: 4, 'Inorganic Arsenic': 0.4 },
    absorption: { 'Total Protein': 0.87, Iron: 0.07, Zinc: 0.22 }
};
