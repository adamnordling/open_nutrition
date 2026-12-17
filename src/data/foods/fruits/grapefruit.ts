import type { SparseFoodProfile } from '../../../types/food.ts';

export const grapefruit: SparseFoodProfile = {
    id: 'grapefruit',
    displayName: 'Grapefruit (Pink)',
    aliases: ['grapefruit', 'grapefrukt'],
    insights: {
        family: 'Citrus × paradisi',
        tags: ['Vitamin C', 'Lycopene', 'Low sugar'],
        superpower: 'Few calories with lots of vitamin C, plus lycopene in pink varieties.',
        nuance: 'Blocks a liver enzyme: dangerous with several medicines. Check yours.',
        prepTip: 'Sprinkle a little salt to soften bitterness.'
    },
    general: { Calories: 42, Water: 88 },
    carbohydrates: {
        'Total Carbohydrates': 10.7, 'Soluble Fiber': 0.6, 'Insoluble Fiber': 1, 'Total Sugars': 6.9, Sucrose: 3.4, Glucose: 1.6,
        Fructose: 1.8
    },
    lipids: {
        'Total Fat': 0.14, 'Saturated Fat': 0.021, 'Monounsaturated Fat': 0.018, 'Polyunsaturated Fat': 0.035, 'Omega-3 Total': 0.006,
        ALA: 0.006, 'Omega-6 Total': 0.029, LA: 0.029
    },
    proteins_and_aminos: {
        'Total Protein': 0.77, Tryptophan: 0.008, Threonine: 0.013, Isoleucine: 0.008, Leucine: 0.015, Lysine: 0.019,
        Methionine: 0.002, Cystine: 0.008, Phenylalanine: 0.013, Tyrosine: 0.008, Valine: 0.015, Histidine: 0.008, Alanine: 0.025,
        Arginine: 0.081, 'Aspartic Acid': 0.154, 'Glutamic Acid': 0.071, Glycine: 0.013, Proline: 0.055, Serine: 0.031
    },
    organic_acids: { 'Citric Acid': 1300, 'Malic Acid': 40 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 57, 'Beta-Carotene': 686, 'Vitamin B1 (Thiamine)': 0.043, 'Vitamin B2 (Riboflavin)': 0.031,
        'Vitamin B3 (Niacin)': 0.204, 'Vitamin B5 (Pantothenic Acid)': 0.262, 'Vitamin B6': 0.053, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 13, 'Vitamin C': 31.2, 'Vitamin E Total': 0.13, Choline: 7.7, 'Alpha-Tocopherol': 0.13,
        Lycopene: 1419, 'Beta-Cryptoxanthin': 6
    },
    minerals: {
        Calcium: 22, Iron: 0.08, Magnesium: 9, Phosphorus: 18, Potassium: 135, Zinc: 0.07, Copper: 0.032, Manganese: 0.022,
        Selenium: 0.1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 100, 'Total Flavonoids': 50 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
