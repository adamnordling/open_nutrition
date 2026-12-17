import type { SparseFoodProfile } from '../../../types/food.ts';

export const prunes: SparseFoodProfile = {
    id: 'prunes',
    displayName: 'Prunes (Dried Plums)',
    aliases: ['prunes', 'prune', 'katrinplommon', 'sviskon'],
    insights: {
        family: 'Prunus domestica (dried)',
        tags: ['Bowel regularity', 'Vitamin K', 'Bone health'],
        superpower: 'Well proven against constipation, with vitamin K, boron and potassium.',
        nuance: 'Start small to avoid bloating.',
        prepTip: 'Soak overnight for compote.'
    },
    general: { Calories: 240, Water: 31 },
    carbohydrates: {
        'Total Carbohydrates': 63.9, 'Soluble Fiber': 3.6, 'Insoluble Fiber': 3.5, 'Total Sugars': 38.1, Sucrose: 0.15, Glucose: 25.5,
        Fructose: 12.5, 'Total Sugar Alcohols': 14.7, Sorbitol: 14.7
    },
    lipids: {
        'Total Fat': 0.38, 'Saturated Fat': 0.088, 'Monounsaturated Fat': 0.053, 'Polyunsaturated Fat': 0.062, 'Omega-6 Total': 0.062,
        LA: 0.062
    },
    proteins_and_aminos: {
        'Total Protein': 2.18, Tryptophan: 0.025, Threonine: 0.048, Isoleucine: 0.041, Leucine: 0.066, Lysine: 0.05, Methionine: 0.016,
        Cystine: 0.008, Phenylalanine: 0.052, Tyrosine: 0.028, Valine: 0.056, Histidine: 0.027, Alanine: 0.087, Arginine: 0.037,
        'Aspartic Acid': 0.81, 'Glutamic Acid': 0.133, Glycine: 0.047, Proline: 0.1, Serine: 0.068
    },
    organic_acids: { 'Malic Acid': 2000 },
    nucleic_acids_and_purines: { 'Total Purines': 40 },
    vitamins: {
        'Vitamin A Total': 33, 'Beta-Carotene': 394, 'Vitamin B1 (Thiamine)': 0.051, 'Vitamin B2 (Riboflavin)': 0.186,
        'Vitamin B3 (Niacin)': 1.882, 'Vitamin B5 (Pantothenic Acid)': 0.422, 'Vitamin B6': 0.205, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 4, 'Vitamin C': 0.6, 'Vitamin E Total': 0.43, 'Vitamin K1': 59.5, Choline: 10.1,
        'Alpha-Tocopherol': 0.43
    },
    minerals: {
        Calcium: 43, Iron: 0.93, Magnesium: 41, Phosphorus: 69, Potassium: 732, Sodium: 2, Zinc: 0.44, Copper: 0.281, Manganese: 0.299,
        Selenium: 0.3, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 2.2, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 900, 'Chlorogenic Acid': 100 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
