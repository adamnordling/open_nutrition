import type { SparseFoodProfile } from '../../../types/food.ts';

export const ryeBread: SparseFoodProfile = {
    id: 'rye_bread',
    displayName: 'Wholegrain Rye Bread (Sourdough)',
    aliases: ['rye bread', 'rågbröd'],
    insights: {
        family: 'Secale cereale (whole grain)',
        tags: ['Very high fiber', 'Lignans', 'Contains gluten'],
        superpower: 'More fiber and lignans than wheat bread, and it keeps you full longer.',
        nuance: 'Rich in fructans, which can bloat people with IBS.',
        prepTip: 'Choose dense sourdough with a high rye share.'
    },
    general: { Calories: 220, Water: 45 },
    carbohydrates: {
        'Total Carbohydrates': 42, 'Soluble Fiber': 3, 'Insoluble Fiber': 5.5, 'Beta-Glucan': 1.5, Inulin: 1.5, FOS: 0.8, Starch: 30,
        'Resistant Starch': 1.5, 'Total Sugars': 3, Glucose: 1, Fructose: 1, Maltose: 0.7
    },
    lipids: {
        'Total Fat': 1.5, 'Saturated Fat': 0.25, 'Palmitic Acid (C16:0)': 220, 'Monounsaturated Fat': 0.25, 'Oleic Acid (C18:1)': 0.23,
        'Polyunsaturated Fat': 0.7, Phytosterols: 80, 'Beta-Sitosterol': 45, Campesterol: 18,
        'Omega-3 Total': 0.09, ALA: 0.09, 'Omega-6 Total': 0.6, LA: 0.6
    },
    proteins_and_aminos: {
        'Total Protein': 6.5, Tryptophan: 0.07, Threonine: 0.21, Isoleucine: 0.23, Leucine: 0.43, Lysine: 0.23, Methionine: 0.1, Cystine: 0.14,
        Phenylalanine: 0.31, Tyrosine: 0.15, Valine: 0.3, Histidine: 0.15, Alanine: 0.27, Arginine: 0.3, 'Aspartic Acid': 0.42,
        'Glutamic Acid': 1.8, Glycine: 0.28, Proline: 0.7, Serine: 0.29
    },
    organic_acids: { 'Lactic Acid': 700, 'Acetic Acid': 200 },
    biogenic_amines: { Histamine: 0.3, Tyramine: 0.5 },
    nucleic_acids_and_purines: { 'Total Purines': 30, RNA: 110, DNA: 20 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.18, 'Vitamin B2 (Riboflavin)': 0.12, 'Vitamin B3 (Niacin)': 1.3, 'Vitamin B5 (Pantothenic Acid)': 0.5,
        'Vitamin B6': 0.15, 'Vitamin B7 (Biotin)': 4, 'Vitamin B9 (Folate DFE)': 50, 'Vitamin E Total': 0.6, 'Alpha-Tocopherol': 0.6,
        'Vitamin K1': 2, Choline: 20, Betaine: 80
    },
    minerals: {
        Calcium: 35, Iron: 2.2, Magnesium: 55, Phosphorus: 160, Potassium: 250, Sodium: 430, Zinc: 1.4, Copper: 0.2, Manganese: 1.7,
        Selenium: 8, Iodine: 3, Chromium: 2, Molybdenum: 25, Fluoride: 30, Boron: 0.15, Silicon: 3, Sulfur: 80, Chloride: 690,
        Lithium: 0.6, Vanadium: 0.2, Cobalt: 0.5, Strontium: 0.3, Nickel: 15, Germanium: 0.02, Rubidium: 200, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 70, Spermidine: 1.5 },
    antinutrients: { 'Phytic Acid': 150, 'Oxalic Acid': 30, Lectins: 0.3 },
    antioxidants: { 'Total Polyphenols': 120, Lignans: 1.2 },
    contaminants: { Cadmium: 2, Lead: 0.5, Acrylamide: 5, 'Inorganic Arsenic': 0.3 },
    absorption: { 'Total Protein': 0.83, Iron: 0.09, Zinc: 0.28 }
};
