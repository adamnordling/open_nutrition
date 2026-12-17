import type { SparseFoodProfile } from '../../../types/food.ts';

export const whitePasta: SparseFoodProfile = {
    id: 'white_pasta',
    displayName: 'White Pasta (Boiled)',
    aliases: ['pasta', 'white pasta', 'spaghetti', 'macaroni', 'makaroner'],
    insights: {
        family: 'Triticum durum (refined durum wheat)',
        tags: ['Selenium', 'Quick fuel', 'Contains gluten'],
        superpower: 'Compact durum structure digests slower than bread from the same flour.',
        nuance: 'Little fiber or micronutrients apart from selenium. Unenriched values are used here.',
        prepTip: 'Cook al dente for a gentler blood sugar rise.'
    },
    general: { Calories: 158, Water: 62 },
    carbohydrates: { 'Total Carbohydrates': 30.9, 'Soluble Fiber': 0.6, 'Insoluble Fiber': 1.2, Inulin: 0.3, FOS: 0.1, Starch: 28, 'Resistant Starch': 1, 'Total Sugars': 0.6, Maltose: 0.4 },
    lipids: {
        'Total Fat': 0.93, 'Saturated Fat': 0.18, 'Palmitic Acid (C16:0)': 160, 'Monounsaturated Fat': 0.13, 'Oleic Acid (C18:1)': 0.12,
        'Polyunsaturated Fat': 0.32, Phytosterols: 20, 'Beta-Sitosterol': 12, Campesterol: 5,
        'Omega-3 Total': 0.015, ALA: 0.015, 'Omega-6 Total': 0.3, LA: 0.3
    },
    proteins_and_aminos: {
        'Total Protein': 5.8, Tryptophan: 0.07, Threonine: 0.16, Isoleucine: 0.23, Leucine: 0.4, Lysine: 0.13, Methionine: 0.09, Cystine: 0.16,
        Phenylalanine: 0.28, Tyrosine: 0.15, Valine: 0.25, Histidine: 0.12, Alanine: 0.17, Arginine: 0.21, 'Aspartic Acid': 0.25,
        'Glutamic Acid': 2.1, Glycine: 0.2, Proline: 0.62, Serine: 0.28
    },
    nucleic_acids_and_purines: { 'Total Purines': 15, RNA: 30, DNA: 8 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.02, 'Vitamin B2 (Riboflavin)': 0.02, 'Vitamin B3 (Niacin)': 0.4, 'Vitamin B5 (Pantothenic Acid)': 0.11,
        'Vitamin B6': 0.05, 'Vitamin B7 (Biotin)': 1, 'Vitamin B9 (Folate DFE)': 7, 'Vitamin E Total': 0.06, 'Alpha-Tocopherol': 0.06, Choline: 7, Betaine: 20
    },
    minerals: {
        Calcium: 7, Iron: 0.5, Magnesium: 18, Phosphorus: 58, Potassium: 44, Sodium: 1, Zinc: 0.51, Copper: 0.1, Manganese: 0.32,
        Selenium: 26, Iodine: 1, Chromium: 1, Molybdenum: 15, Fluoride: 5, Boron: 0.05, Silicon: 1, Sulfur: 50, Chloride: 10,
        Lithium: 0.3, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.05, Nickel: 6, Germanium: 0.01, Rubidium: 50, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 10, Spermidine: 0.2 },
    antinutrients: { 'Phytic Acid': 80, 'Oxalic Acid': 5, Lectins: 0.1 },
    antioxidants: { 'Total Polyphenols': 15 },
    contaminants: { Cadmium: 1.5, Lead: 0.3, 'Inorganic Arsenic': 0.3 },
    absorption: { 'Total Protein': 0.9, Iron: 0.1, Zinc: 0.3 }
};
