import type { SparseFoodProfile } from '../../../types/food.ts';

export const barley: SparseFoodProfile = {
    id: 'barley',
    displayName: 'Pearl Barley (Boiled)',
    aliases: ['barley', 'pearl barley', 'korngryn', 'matkorn'],
    insights: {
        family: 'Hordeum vulgare (pearled grain)',
        tags: ['Beta-glucan', 'Low blood sugar rise', 'Contains gluten'],
        superpower: 'One of the gentlest grains on blood sugar, with cholesterol-lowering beta-glucan.',
        nuance: 'Pearling removes part of the bran.',
        prepTip: 'Simmer like rice, or slow-cook in soups.'
    },
    general: { Calories: 123, Water: 69 },
    carbohydrates: {
        'Total Carbohydrates': 28.2, 'Soluble Fiber': 1.6, 'Insoluble Fiber': 2.2, 'Beta-Glucan': 2, Inulin: 0.2, Starch: 23,
        'Resistant Starch': 2, 'Total Sugars': 0.3, Maltose: 0.1, Sucrose: 0.1
    },
    lipids: {
        'Total Fat': 0.44, 'Saturated Fat': 0.09, 'Palmitic Acid (C16:0)': 85, 'Monounsaturated Fat': 0.06, 'Polyunsaturated Fat': 0.21,
        Phytosterols: 30, 'Beta-Sitosterol': 18, 'Omega-3 Total': 0.021, ALA: 0.021, 'Omega-6 Total': 0.19, LA: 0.19
    },
    proteins_and_aminos: {
        'Total Protein': 2.3, Tryptophan: 0.038, Threonine: 0.077, Isoleucine: 0.083, Leucine: 0.154, Lysine: 0.084, Methionine: 0.043, Cystine: 0.05,
        Phenylalanine: 0.127, Tyrosine: 0.065, Valine: 0.111, Histidine: 0.051, Alanine: 0.088, Arginine: 0.113, 'Aspartic Acid': 0.14,
        'Glutamic Acid': 0.59, Glycine: 0.082, Proline: 0.27, Serine: 0.095
    },
    nucleic_acids_and_purines: { 'Total Purines': 15, RNA: 40, DNA: 8 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.083, 'Vitamin B2 (Riboflavin)': 0.062, 'Vitamin B3 (Niacin)': 2.06, 'Vitamin B5 (Pantothenic Acid)': 0.135,
        'Vitamin B6': 0.115, 'Vitamin B7 (Biotin)': 2, 'Vitamin B9 (Folate DFE)': 16, 'Alpha-Tocotrienol': 0.3, 'Vitamin K1': 0.8,
        Choline: 13, Betaine: 17
    },
    minerals: {
        Calcium: 11, Iron: 1.33, Magnesium: 22, Phosphorus: 54, Potassium: 93, Sodium: 3, Zinc: 0.82, Copper: 0.105, Manganese: 0.26,
        Selenium: 8.6, Iodine: 1, Chromium: 1, Molybdenum: 20, Fluoride: 20, Boron: 0.1, Silicon: 6, Sulfur: 30, Chloride: 20,
        Lithium: 0.3, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.1, Nickel: 10, Germanium: 0.01, Rubidium: 60, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 20, Spermidine: 0.4 },
    antinutrients: { 'Phytic Acid': 120, 'Oxalic Acid': 10, Tannins: 5 },
    antioxidants: { 'Total Polyphenols': 40, Lignans: 0.1 },
    contaminants: { Cadmium: 0.8, Lead: 0.3, 'Inorganic Arsenic': 0.3 },
    absorption: { 'Total Protein': 0.85, Iron: 0.08, Zinc: 0.24 }
};
