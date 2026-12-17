import type { SparseFoodProfile } from '../../../types/food.ts';

export const couscous: SparseFoodProfile = {
    id: 'couscous',
    displayName: 'Couscous (Prepared)',
    aliases: ['couscous'],
    insights: {
        family: 'Triticum durum (refined semolina)',
        tags: ['Ready in minutes', 'Selenium', 'Contains gluten'],
        superpower: 'The fastest of the wheat sides, with a good amount of selenium.',
        nuance: 'Nutritionally close to white pasta. Wholegrain couscous is a better choice.',
        prepTip: 'Cover with boiling water and fluff with a fork.'
    },
    general: { Calories: 112, Water: 73 },
    carbohydrates: { 'Total Carbohydrates': 23.2, 'Soluble Fiber': 0.4, 'Insoluble Fiber': 1, Starch: 21, 'Resistant Starch': 0.5, 'Total Sugars': 0.1 },
    lipids: {
        'Total Fat': 0.16, 'Saturated Fat': 0.03, 'Palmitic Acid (C16:0)': 25, 'Monounsaturated Fat': 0.02, 'Polyunsaturated Fat': 0.06,
        'Omega-3 Total': 0.002, ALA: 0.002, 'Omega-6 Total': 0.059, LA: 0.059
    },
    proteins_and_aminos: {
        'Total Protein': 3.8, Tryptophan: 0.049, Threonine: 0.102, Isoleucine: 0.149, Leucine: 0.26, Lysine: 0.074, Methionine: 0.059, Cystine: 0.11,
        Phenylalanine: 0.188, Tyrosine: 0.1, Valine: 0.166, Histidine: 0.078, Alanine: 0.108, Arginine: 0.14, 'Aspartic Acid': 0.16,
        'Glutamic Acid': 1.34, Glycine: 0.117, Proline: 0.4, Serine: 0.178
    },
    nucleic_acids_and_purines: { 'Total Purines': 10, RNA: 25, DNA: 6 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.063, 'Vitamin B2 (Riboflavin)': 0.027, 'Vitamin B3 (Niacin)': 0.98, 'Vitamin B5 (Pantothenic Acid)': 0.37,
        'Vitamin B6': 0.051, 'Vitamin B7 (Biotin)': 1, 'Vitamin B9 (Folate DFE)': 15, 'Vitamin E Total': 0.13, 'Alpha-Tocopherol': 0.13,
        Choline: 6, Betaine: 30
    },
    minerals: {
        Calcium: 8, Iron: 0.38, Magnesium: 8, Phosphorus: 22, Potassium: 58, Sodium: 5, Zinc: 0.26, Copper: 0.04, Manganese: 0.084,
        Selenium: 27.5, Iodine: 1, Chromium: 1, Molybdenum: 10, Fluoride: 20, Boron: 0.03, Silicon: 1, Sulfur: 35, Chloride: 10,
        Lithium: 0.3, Vanadium: 0.1, Cobalt: 0.2, Strontium: 0.05, Nickel: 5, Germanium: 0.01, Rubidium: 40, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 8 },
    antinutrients: { 'Phytic Acid': 60, 'Oxalic Acid': 5 },
    antioxidants: { 'Total Polyphenols': 10 },
    contaminants: { Cadmium: 1.2, Lead: 0.3, 'Inorganic Arsenic': 0.3 },
    absorption: { 'Total Protein': 0.9, Iron: 0.1, Zinc: 0.3 }
};
