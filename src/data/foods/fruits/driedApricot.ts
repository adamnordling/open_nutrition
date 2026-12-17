import type { SparseFoodProfile } from '../../../types/food.ts';

export const driedApricot: SparseFoodProfile = {
    id: 'dried_apricot',
    displayName: 'Dried Apricots',
    aliases: ['dried apricots', 'dried apricot', 'torkade aprikoser'],
    insights: {
        family: 'Prunus armeniaca (dried)',
        tags: ['Potassium', 'Iron', 'Fiber'],
        superpower: 'Very high in potassium with useful iron, fiber and carotene.',
        nuance: 'Concentrated sugar; sulphited ones trouble some people with asthma.',
        prepTip: 'Eat a few with a vitamin C food.'
    },
    general: { Calories: 241, Water: 31 },
    carbohydrates: {
        'Total Carbohydrates': 62.6, 'Soluble Fiber': 3.2, 'Insoluble Fiber': 4.1, 'Total Sugars': 53.4, Sucrose: 7.9, Glucose: 33,
        Fructose: 12.5, 'Total Sugar Alcohols': 4.6, Sorbitol: 4.6
    },
    lipids: {
        'Total Fat': 0.51, 'Saturated Fat': 0.017, 'Monounsaturated Fat': 0.074, 'Polyunsaturated Fat': 0.074, 'Omega-6 Total': 0.074,
        LA: 0.074
    },
    proteins_and_aminos: {
        'Total Protein': 3.4, Tryptophan: 0.016, Threonine: 0.073, Isoleucine: 0.063, Leucine: 0.105, Lysine: 0.083, Methionine: 0.015,
        Cystine: 0.019, Phenylalanine: 0.062, Tyrosine: 0.04, Valine: 0.078, Histidine: 0.047, Alanine: 0.11, Arginine: 0.073,
        'Aspartic Acid': 0.8, 'Glutamic Acid': 0.22, Glycine: 0.068, Proline: 0.16, Serine: 0.14
    },
    nucleic_acids_and_purines: { 'Total Purines': 40 },
    vitamins: {
        'Vitamin A Total': 180, 'Beta-Carotene': 2163, 'Vitamin B1 (Thiamine)': 0.015, 'Vitamin B2 (Riboflavin)': 0.074,
        'Vitamin B3 (Niacin)': 2.59, 'Vitamin B5 (Pantothenic Acid)': 0.52, 'Vitamin B6': 0.143, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 10, 'Vitamin C': 1, 'Vitamin E Total': 4.33, 'Vitamin K1': 3.1, Choline: 13.9,
        'Alpha-Tocopherol': 4.33
    },
    minerals: {
        Calcium: 55, Iron: 2.66, Magnesium: 32, Phosphorus: 71, Potassium: 1162, Sodium: 10, Zinc: 0.39, Copper: 0.343,
        Manganese: 0.235, Selenium: 2.2, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 2.1, Silicon: 1, Sulfur: 160,
        Chloride: 5, Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 200 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
