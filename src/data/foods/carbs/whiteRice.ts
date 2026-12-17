import type { SparseFoodProfile } from '../../../types/food.ts';

export const whiteRice: SparseFoodProfile = {
    id: 'white_rice',
    displayName: 'White Rice (Boiled)',
    aliases: ['white rice', 'rice', 'jasmine rice', 'basmati', 'vitt ris'],
    insights: {
        family: 'Oryza sativa (milled grain)',
        tags: ['Easy to digest', 'Gluten-free', 'Low FODMAP'],
        superpower: 'Clean, gentle energy that suits sensitive stomachs and hard training.',
        nuance: 'Milling removes most fiber, vitamins and minerals. Unenriched values are used here.',
        prepTip: 'Rinse and boil in plenty of water to cut arsenic. Chill cooked rice quickly.'
    },
    general: { Calories: 130, Water: 68.4 },
    carbohydrates: { 'Total Carbohydrates': 28.2, 'Soluble Fiber': 0.1, 'Insoluble Fiber': 0.3, Starch: 27.6, 'Resistant Starch': 0.5, 'Total Sugars': 0.05 },
    lipids: {
        'Total Fat': 0.28, 'Saturated Fat': 0.08, 'Palmitic Acid (C16:0)': 70, 'Monounsaturated Fat': 0.09, 'Oleic Acid (C18:1)': 0.09,
        'Polyunsaturated Fat': 0.08, Phytosterols: 8, 'Beta-Sitosterol': 4, 'Omega-3 Total': 0.013, ALA: 0.013, 'Omega-6 Total': 0.062, LA: 0.062
    },
    proteins_and_aminos: {
        'Total Protein': 2.7, Tryptophan: 0.03, Threonine: 0.1, Isoleucine: 0.12, Leucine: 0.22, Lysine: 0.1, Methionine: 0.06, Cystine: 0.06,
        Phenylalanine: 0.14, Tyrosine: 0.09, Valine: 0.16, Histidine: 0.06, Alanine: 0.16, Arginine: 0.22, 'Aspartic Acid': 0.25,
        'Glutamic Acid': 0.52, Glycine: 0.12, Proline: 0.13, Serine: 0.14
    },
    nucleic_acids_and_purines: { 'Total Purines': 10, RNA: 20, DNA: 5 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.02, 'Vitamin B2 (Riboflavin)': 0.013, 'Vitamin B3 (Niacin)': 0.4, 'Vitamin B5 (Pantothenic Acid)': 0.39,
        'Vitamin B6': 0.09, 'Vitamin B7 (Biotin)': 0.5, 'Vitamin B9 (Folate DFE)': 3, 'Vitamin E Total': 0.04, 'Alpha-Tocopherol': 0.04,
        Choline: 2, Betaine: 0.4
    },
    minerals: {
        Calcium: 10, Iron: 0.2, Magnesium: 12, Phosphorus: 43, Potassium: 35, Sodium: 1, Zinc: 0.49, Copper: 0.07, Manganese: 0.47,
        Selenium: 7.5, Iodine: 1, Chromium: 0.5, Molybdenum: 30, Fluoride: 40, Boron: 0.05, Silicon: 1, Sulfur: 30, Chloride: 3,
        Lithium: 0.3, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.05, Nickel: 7, Germanium: 0.01, Rubidium: 40, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 6 },
    antinutrients: { 'Phytic Acid': 60, 'Oxalic Acid': 2 },
    antioxidants: { 'Total Polyphenols': 10 },
    contaminants: { 'Inorganic Arsenic': 7, Cadmium: 1.5, Lead: 0.3, Mercury: 0.1 },
    absorption: { 'Total Protein': 0.86, Iron: 0.1, Zinc: 0.3 }
};
