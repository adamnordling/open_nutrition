import type { SparseFoodProfile } from '../../../types/food.ts';

export const bulgur: SparseFoodProfile = {
    id: 'bulgur',
    displayName: 'Bulgur (Boiled)',
    aliases: ['bulgur', 'bulgur wheat'],
    insights: {
        family: 'Triticum durum (parboiled cracked wheat)',
        tags: ['Whole grain', 'High fiber', 'Contains gluten'],
        superpower: 'A quick-cooking whole grain with plenty of fiber for few calories.',
        nuance: 'High in fructans for those with IBS.',
        prepTip: 'Fine bulgur only needs soaking in hot water.'
    },
    general: { Calories: 83, Water: 78 },
    carbohydrates: { 'Total Carbohydrates': 18.6, 'Soluble Fiber': 0.8, 'Insoluble Fiber': 3.7, Inulin: 0.5, Starch: 13.5, 'Resistant Starch': 0.8, 'Total Sugars': 0.1 },
    lipids: {
        'Total Fat': 0.24, 'Saturated Fat': 0.04, 'Palmitic Acid (C16:0)': 35, 'Monounsaturated Fat': 0.03, 'Polyunsaturated Fat': 0.1,
        Phytosterols: 20, 'Beta-Sitosterol': 12, 'Omega-3 Total': 0.004, ALA: 0.004, 'Omega-6 Total': 0.094, LA: 0.094
    },
    proteins_and_aminos: {
        'Total Protein': 3.1, Tryptophan: 0.048, Threonine: 0.089, Isoleucine: 0.114, Leucine: 0.208, Lysine: 0.085, Methionine: 0.048, Cystine: 0.072,
        Phenylalanine: 0.145, Tyrosine: 0.09, Valine: 0.14, Histidine: 0.071, Alanine: 0.11, Arginine: 0.145, 'Aspartic Acid': 0.16,
        'Glutamic Acid': 0.97, Glycine: 0.12, Proline: 0.32, Serine: 0.145
    },
    nucleic_acids_and_purines: { 'Total Purines': 15, RNA: 40, DNA: 8 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.057, 'Vitamin B2 (Riboflavin)': 0.028, 'Vitamin B3 (Niacin)': 1, 'Vitamin B5 (Pantothenic Acid)': 0.34,
        'Vitamin B6': 0.083, 'Vitamin B7 (Biotin)': 2, 'Vitamin B9 (Folate DFE)': 18, 'Vitamin K1': 0.5, Choline: 7, Betaine: 80
    },
    minerals: {
        Calcium: 10, Iron: 0.96, Magnesium: 32, Phosphorus: 40, Potassium: 68, Sodium: 5, Zinc: 0.57, Copper: 0.075, Manganese: 0.61,
        Selenium: 0.6, Iodine: 1, Chromium: 1, Molybdenum: 15, Fluoride: 20, Boron: 0.05, Silicon: 2, Sulfur: 30, Chloride: 10,
        Lithium: 0.3, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.1, Nickel: 10, Germanium: 0.01, Rubidium: 60, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 20, Spermidine: 0.5 },
    antinutrients: { 'Phytic Acid': 150, 'Oxalic Acid': 15, Lectins: 0.2 },
    antioxidants: { 'Total Polyphenols': 40, Lignans: 0.1 },
    contaminants: { Cadmium: 1, Lead: 0.3, 'Inorganic Arsenic': 0.3 },
    absorption: { 'Total Protein': 0.87, Iron: 0.08, Zinc: 0.24 }
};
