import type { SparseFoodProfile } from '../../../types/food.ts';

export const pineapple: SparseFoodProfile = {
    id: 'pineapple',
    displayName: 'Pineapple (Raw)',
    aliases: ['pineapple', 'ananas'],
    insights: {
        family: 'Ananas comosus (bromeliad)',
        tags: ['Vitamin C', 'Manganese', 'Bromelain'],
        superpower: 'Very rich in manganese and vitamin C, with the protein-splitting enzyme bromelain.',
        nuance: 'Acidic; can make the mouth sting.',
        prepTip: 'Fresh keeps the bromelain, canned does not.'
    },
    general: { Calories: 50, Water: 86 },
    carbohydrates: {
        'Total Carbohydrates': 13.1, 'Soluble Fiber': 0.1, 'Insoluble Fiber': 1.3, 'Total Sugars': 9.9, Sucrose: 6, Glucose: 1.7,
        Fructose: 2.1
    },
    lipids: {
        'Total Fat': 0.12, 'Saturated Fat': 0.009, 'Monounsaturated Fat': 0.013, 'Polyunsaturated Fat': 0.04, 'Omega-3 Total': 0.017,
        ALA: 0.017, 'Omega-6 Total': 0.023, LA: 0.023
    },
    proteins_and_aminos: {
        'Total Protein': 0.54, Tryptophan: 0.005, Threonine: 0.019, Isoleucine: 0.019, Leucine: 0.024, Lysine: 0.026,
        Methionine: 0.012, Cystine: 0.014, Phenylalanine: 0.021, Tyrosine: 0.019, Valine: 0.024, Histidine: 0.01, Alanine: 0.033,
        Arginine: 0.019, 'Aspartic Acid': 0.121, 'Glutamic Acid': 0.079, Glycine: 0.024, Proline: 0.017, Serine: 0.035
    },
    organic_acids: { 'Citric Acid': 600, 'Malic Acid': 200 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 3, 'Beta-Carotene': 35, 'Vitamin B1 (Thiamine)': 0.08, 'Vitamin B2 (Riboflavin)': 0.03,
        'Vitamin B3 (Niacin)': 0.5, 'Vitamin B5 (Pantothenic Acid)': 0.21, 'Vitamin B6': 0.11, 'Vitamin B7 (Biotin)': 0.3,
        'Vitamin B9 (Folate DFE)': 18, 'Vitamin C': 47.8, 'Vitamin E Total': 0.02, 'Vitamin K1': 0.7, Choline: 5.5,
        'Alpha-Tocopherol': 0.02
    },
    minerals: {
        Calcium: 13, Iron: 0.29, Magnesium: 12, Phosphorus: 8, Potassium: 109, Sodium: 1, Zinc: 0.12, Copper: 0.11, Manganese: 0.93,
        Selenium: 0.1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antinutrients: { 'Oxalic Acid': 5 },
    antioxidants: { 'Total Polyphenols': 100 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
