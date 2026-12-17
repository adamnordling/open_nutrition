import type { SparseFoodProfile } from '../../../types/food.ts';

export const driedFig: SparseFoodProfile = {
    id: 'dried_fig',
    displayName: 'Dried Figs',
    aliases: ['dried figs', 'dried fig', 'torkade fikon'],
    insights: {
        family: 'Ficus carica (dried)',
        tags: ['Fiber', 'Calcium', 'Potassium'],
        superpower: 'One of the best fruits for calcium, fiber and potassium.',
        nuance: 'Very sugary and can loosen the bowels.',
        prepTip: 'Soak and chop into porridge.'
    },
    general: { Calories: 249, Water: 30 },
    carbohydrates: {
        'Total Carbohydrates': 63.9, 'Soluble Fiber': 3, 'Insoluble Fiber': 6.8, 'Total Sugars': 47.9, Sucrose: 0.1, Glucose: 24.8,
        Fructose: 22.9
    },
    lipids: {
        'Total Fat': 0.93, 'Saturated Fat': 0.144, 'Monounsaturated Fat': 0.159, 'Polyunsaturated Fat': 0.345, 'Omega-6 Total': 0.345,
        LA: 0.345
    },
    proteins_and_aminos: {
        'Total Protein': 3.3, Tryptophan: 0.02, Threonine: 0.085, Isoleucine: 0.089, Leucine: 0.128, Lysine: 0.088, Methionine: 0.034,
        Cystine: 0.036, Phenylalanine: 0.076, Tyrosine: 0.041, Valine: 0.122, Histidine: 0.037, Alanine: 0.134, Arginine: 0.077,
        'Aspartic Acid': 0.645, 'Glutamic Acid': 0.295, Glycine: 0.108, Proline: 0.61, Serine: 0.128
    },
    nucleic_acids_and_purines: { 'Total Purines': 40 },
    vitamins: {
        'Vitamin A Total': 1, 'Beta-Carotene': 6, 'Vitamin B1 (Thiamine)': 0.085, 'Vitamin B2 (Riboflavin)': 0.082,
        'Vitamin B3 (Niacin)': 0.619, 'Vitamin B5 (Pantothenic Acid)': 0.434, 'Vitamin B6': 0.106, 'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 9, 'Vitamin C': 1.2, 'Vitamin E Total': 0.35, 'Vitamin K1': 15.6, Choline: 15.8,
        'Alpha-Tocopherol': 0.35
    },
    minerals: {
        Calcium: 162, Iron: 2.03, Magnesium: 68, Phosphorus: 67, Potassium: 680, Sodium: 10, Zinc: 0.55, Copper: 0.287,
        Manganese: 0.51, Selenium: 0.6, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 1.3, Silicon: 1, Sulfur: 10,
        Chloride: 5, Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antinutrients: { 'Oxalic Acid': 40 },
    antioxidants: { 'Total Polyphenols': 320 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
