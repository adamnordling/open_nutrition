import type { SparseFoodProfile } from '../../../types/food.ts';

export const banana: SparseFoodProfile = {
    id: 'banana',
    displayName: 'Banana (Ripe)',
    aliases: ['banana', 'banan'],
    insights: {
        family: 'Musa (tropical fruit)',
        tags: ['Potassium', 'B6', 'Quick energy'],
        superpower: 'Easy energy with plenty of B6 and potassium.',
        nuance: 'Green bananas hold resistant starch; spotted ones are mostly sugar.',
        prepTip: 'Freeze overripe ones for smoothies.'
    },
    general: { Calories: 89, Water: 74.9 },
    carbohydrates: {
        'Total Carbohydrates': 22.8, 'Soluble Fiber': 0.7, 'Insoluble Fiber': 1.9, 'Total Sugars': 12.2, Sucrose: 2.4, Glucose: 5,
        Fructose: 4.9, Starch: 5.4, 'Resistant Starch': 1.2, Inulin: 0.3, FOS: 0.2
    },
    lipids: {
        'Total Fat': 0.33, 'Saturated Fat': 0.11, 'Monounsaturated Fat': 0.032, 'Polyunsaturated Fat': 0.073, 'Omega-3 Total': 0.027,
        ALA: 0.027, 'Omega-6 Total': 0.046, LA: 0.046
    },
    proteins_and_aminos: {
        'Total Protein': 1.09, Tryptophan: 0.009, Threonine: 0.028, Isoleucine: 0.028, Leucine: 0.068, Lysine: 0.05, Methionine: 0.008,
        Cystine: 0.009, Phenylalanine: 0.049, Tyrosine: 0.009, Valine: 0.047, Histidine: 0.077, Alanine: 0.04, Arginine: 0.049,
        'Aspartic Acid': 0.124, 'Glutamic Acid': 0.152, Glycine: 0.038, Proline: 0.028, Serine: 0.04
    },
    organic_acids: { 'Malic Acid': 300, 'Citric Acid': 200 },
    biogenic_amines: { Tyramine: 0.7 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 2, 'Beta-Carotene': 26, 'Vitamin B1 (Thiamine)': 0.031, 'Vitamin B2 (Riboflavin)': 0.073,
        'Vitamin B3 (Niacin)': 0.665, 'Vitamin B5 (Pantothenic Acid)': 0.334, 'Vitamin B6': 0.367, 'Vitamin B7 (Biotin)': 2.5,
        'Vitamin B9 (Folate DFE)': 20, 'Vitamin C': 8.7, 'Vitamin E Total': 0.1, 'Vitamin K1': 0.5, Choline: 9.8,
        'Alpha-Tocopherol': 0.1
    },
    minerals: {
        Calcium: 5, Iron: 0.26, Magnesium: 27, Phosphorus: 22, Potassium: 358, Sodium: 1, Zinc: 0.15, Copper: 0.078, Manganese: 0.27,
        Selenium: 1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 30 },
    antioxidants: { 'Total Polyphenols': 90 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
