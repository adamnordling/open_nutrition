import type { SparseFoodProfile } from '../../../types/food.ts';

export const wholeWheatPasta: SparseFoodProfile = {
    id: 'whole_wheat_pasta',
    displayName: 'Whole Wheat Pasta (Boiled)',
    aliases: ['whole wheat pasta', 'wholegrain pasta', 'fullkornspasta'],
    insights: {
        family: 'Triticum durum (whole grain)',
        tags: ['Whole grain', 'Fiber', 'Contains gluten'],
        superpower: 'Over twice the fiber, magnesium and iron of white pasta, and very rich in manganese.',
        nuance: 'Phytate lowers how much of its iron and zinc you absorb.',
        prepTip: 'Boil al dente; serve with vegetables or tomato for vitamin C.'
    },
    general: { Calories: 149, Water: 63 },
    carbohydrates: { 'Total Carbohydrates': 30, 'Soluble Fiber': 0.9, 'Insoluble Fiber': 3.1, Inulin: 0.5, FOS: 0.2, Starch: 24.5, 'Resistant Starch': 1.2, 'Total Sugars': 0.8, Maltose: 0.5 },
    lipids: {
        'Total Fat': 1.7, 'Saturated Fat': 0.24, 'Palmitic Acid (C16:0)': 220, 'Monounsaturated Fat': 0.24, 'Oleic Acid (C18:1)': 0.22,
        'Polyunsaturated Fat': 0.66, Phytosterols: 50, 'Beta-Sitosterol': 30, Campesterol: 10,
        'Omega-3 Total': 0.04, ALA: 0.04, 'Omega-6 Total': 0.62, LA: 0.62
    },
    proteins_and_aminos: {
        'Total Protein': 6, Tryptophan: 0.08, Threonine: 0.17, Isoleucine: 0.22, Leucine: 0.4, Lysine: 0.14, Methionine: 0.09, Cystine: 0.14,
        Phenylalanine: 0.28, Tyrosine: 0.17, Valine: 0.26, Histidine: 0.14, Alanine: 0.2, Arginine: 0.23, 'Aspartic Acid': 0.3,
        'Glutamic Acid': 1.9, Glycine: 0.23, Proline: 0.6, Serine: 0.28
    },
    nucleic_acids_and_purines: { 'Total Purines': 25, RNA: 60, DNA: 12 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.15, 'Vitamin B2 (Riboflavin)': 0.06, 'Vitamin B3 (Niacin)': 1.7, 'Vitamin B5 (Pantothenic Acid)': 0.4,
        'Vitamin B6': 0.11, 'Vitamin B7 (Biotin)': 3, 'Vitamin B9 (Folate DFE)': 12, 'Vitamin E Total': 0.3, 'Alpha-Tocopherol': 0.3,
        'Vitamin K1': 0.7, Choline: 15, Betaine: 60
    },
    minerals: {
        Calcium: 15, Iron: 1.7, Magnesium: 54, Phosphorus: 127, Potassium: 96, Sodium: 4, Zinc: 1.34, Copper: 0.21, Manganese: 1.5,
        Selenium: 36, Iodine: 1, Chromium: 2, Molybdenum: 30, Fluoride: 5, Boron: 0.1, Silicon: 2, Sulfur: 70, Chloride: 20,
        Lithium: 0.3, Vanadium: 0.2, Cobalt: 0.6, Strontium: 0.1, Nickel: 15, Germanium: 0.02, Rubidium: 80, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 30, Spermidine: 0.8 },
    antinutrients: { 'Phytic Acid': 250, 'Oxalic Acid': 20, Lectins: 0.3 },
    antioxidants: { 'Total Polyphenols': 60, Lignans: 0.2 },
    contaminants: { Cadmium: 2, Lead: 0.4, 'Inorganic Arsenic': 0.4 },
    absorption: { 'Total Protein': 0.87, Iron: 0.07, Zinc: 0.22 }
};
