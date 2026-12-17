import type { SparseFoodProfile } from '../../../types/food.ts';

export const lemon: SparseFoodProfile = {
    id: 'lemon',
    displayName: 'Lemon (Without Peel)',
    aliases: ['lemon', 'citron'],
    insights: {
        family: 'Citrus × limon',
        tags: ['Vitamin C', 'Citric acid', 'Flavouring'],
        superpower: 'Vitamin C and citric acid, which improves iron uptake from the same meal.',
        nuance: 'The acid wears on tooth enamel.',
        prepTip: 'Squeeze over greens and legumes.'
    },
    general: { Calories: 29, Water: 89 },
    carbohydrates: {
        'Total Carbohydrates': 9.3, 'Soluble Fiber': 1.6, 'Insoluble Fiber': 1.2, 'Total Sugars': 2.5, Sucrose: 0.4, Glucose: 1,
        Fructose: 0.8
    },
    lipids: {
        'Total Fat': 0.3, 'Saturated Fat': 0.039, 'Monounsaturated Fat': 0.011, 'Polyunsaturated Fat': 0.089, 'Omega-3 Total': 0.026,
        ALA: 0.026, 'Omega-6 Total': 0.063, LA: 0.063
    },
    proteins_and_aminos: {
        'Total Protein': 1.1, Tryptophan: 0.007, Threonine: 0.02, Isoleucine: 0.02, Leucine: 0.04, Lysine: 0.04, Methionine: 0.01,
        Cystine: 0.01, Phenylalanine: 0.03, Tyrosine: 0.01, Valine: 0.03, Histidine: 0.01, Alanine: 0.06, Arginine: 0.05,
        'Aspartic Acid': 0.2, 'Glutamic Acid': 0.1, Glycine: 0.03, Proline: 0.07, Serine: 0.04
    },
    organic_acids: { 'Citric Acid': 4700, 'Malic Acid': 200 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Beta-Carotene': 3, 'Vitamin B1 (Thiamine)': 0.04, 'Vitamin B2 (Riboflavin)': 0.02, 'Vitamin B3 (Niacin)': 0.1,
        'Vitamin B5 (Pantothenic Acid)': 0.19, 'Vitamin B6': 0.08, 'Vitamin B7 (Biotin)': 0.5, 'Vitamin B9 (Folate DFE)': 11,
        'Vitamin C': 53, 'Vitamin E Total': 0.15, Choline: 5.1, 'Alpha-Tocopherol': 0.15
    },
    minerals: {
        Calcium: 26, Iron: 0.6, Magnesium: 8, Phosphorus: 16, Potassium: 138, Sodium: 2, Zinc: 0.06, Copper: 0.037, Manganese: 0.03,
        Selenium: 0.4, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 80, 'Total Flavonoids': 40 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
