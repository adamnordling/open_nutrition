import type { SparseFoodProfile } from '../../../types/food.ts';

export const brazilNuts: SparseFoodProfile = {
    id: 'brazil_nuts',
    displayName: 'Brazil Nuts',
    aliases: ['brazil nuts', 'brazil nut', 'paranöt'],
    insights: {
        family: 'Bertholletia excelsa (tree seed)',
        tags: ['Extreme selenium', 'Magnesium', 'Phosphorus'],
        superpower: 'The richest food source of selenium by far: one or two nuts cover a day.',
        nuance: 'Easy to overdose on selenium. Keep to a few nuts a day.',
        prepTip: 'Count them instead of pouring a handful.'
    },
    general: { Calories: 659, Water: 3.4 },
    carbohydrates: { 'Total Carbohydrates': 11.7, 'Soluble Fiber': 1.3, 'Insoluble Fiber': 6.2, Starch: 0.25, 'Total Sugars': 2.3, Sucrose: 2.3 },
    lipids: {
        'Total Fat': 67.1, 'Saturated Fat': 16.1, 'Palmitic Acid (C16:0)': 9100, 'Stearic Acid (C18:0)': 6300, 'Arachidic Acid (C20:0)': 500,
        'Monounsaturated Fat': 23.9, 'Oleic Acid (C18:1)': 23.7, 'Palmitoleic Acid (C16:1)': 0.2, 'Polyunsaturated Fat': 24.4,
        Phytosterols: 120, 'Beta-Sitosterol': 90, Stigmasterol: 6, 'Omega-3 Total': 0.018, ALA: 0.018, 'Omega-6 Total': 24.4, LA: 24.4
    },
    proteins_and_aminos: {
        'Total Protein': 14.3, Tryptophan: 0.14, Threonine: 0.37, Isoleucine: 0.52, Leucine: 1.19, Lysine: 0.49, Methionine: 1.12, Cystine: 0.37,
        Phenylalanine: 0.64, Tyrosine: 0.42, Valine: 0.76, Histidine: 0.41, Alanine: 0.61, Arginine: 2.14, 'Aspartic Acid': 1.33,
        'Glutamic Acid': 3.19, Glycine: 0.72, Proline: 0.66, Serine: 0.68
    },
    nucleic_acids_and_purines: { 'Total Purines': 25, RNA: 60, DNA: 15 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.62, 'Vitamin B2 (Riboflavin)': 0.035, 'Vitamin B3 (Niacin)': 0.3, 'Vitamin B5 (Pantothenic Acid)': 0.18,
        'Vitamin B6': 0.1, 'Vitamin B7 (Biotin)': 20, 'Vitamin B9 (Folate DFE)': 22, 'Vitamin C': 0.7, 'Vitamin E Total': 5.65,
        'Alpha-Tocopherol': 5.65, 'Gamma-Tocopherol': 7.9, 'Delta-Tocopherol': 0.77, Choline: 29, Betaine: 0.4
    },
    minerals: {
        Calcium: 160, Iron: 2.43, Magnesium: 376, Phosphorus: 725, Potassium: 659, Sodium: 3, Zinc: 4.06, Copper: 1.74, Manganese: 1.22,
        Selenium: 1900, Iodine: 2, Chromium: 3, Molybdenum: 10, Boron: 1.7, Silicon: 2, Sulfur: 300, Chloride: 60,
        Lithium: 1, Vanadium: 0.3, Cobalt: 3, Strontium: 8, Nickel: 300, Germanium: 0.05, Rubidium: 3000, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 150, Spermidine: 0.5 },
    antinutrients: { 'Phytic Acid': 1400, 'Oxalic Acid': 450 },
    antioxidants: { 'Total Polyphenols': 250, Lignans: 0.1 },
    contaminants: { Cadmium: 1, Lead: 1 },
    absorption: { Calories: 0.9, 'Total Fat': 0.9, 'Total Protein': 0.8, Iron: 0.05, Zinc: 0.18, Selenium: 0.9 }
};
