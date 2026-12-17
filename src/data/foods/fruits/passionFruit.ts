import type { SparseFoodProfile } from '../../../types/food.ts';

export const passionFruit: SparseFoodProfile = {
    id: 'passion_fruit',
    displayName: 'Passion Fruit',
    aliases: ['passion fruit', 'passionfruit', 'passionsfrukt'],
    insights: {
        family: 'Passiflora edulis',
        tags: ['Very high fiber', 'Vitamin C', 'Magnesium'],
        superpower: 'The edible seeds give about 10 g of fiber per 100 g.',
        nuance: 'Little pulp per fruit.',
        prepTip: 'Wrinkled skin means it is ripe.'
    },
    general: { Calories: 97, Water: 73 },
    carbohydrates: {
        'Total Carbohydrates': 23.4, 'Soluble Fiber': 2, 'Insoluble Fiber': 8.4, 'Total Sugars': 11.2, Sucrose: 3.3, Glucose: 4.6,
        Fructose: 3.1
    },
    lipids: {
        'Total Fat': 0.7, 'Saturated Fat': 0.059, 'Monounsaturated Fat': 0.086, 'Polyunsaturated Fat': 0.411, 'Omega-3 Total': 0.001,
        ALA: 0.001, 'Omega-6 Total': 0.41, LA: 0.41
    },
    proteins_and_aminos: {
        'Total Protein': 2.2, Tryptophan: 0.02, Threonine: 0.06, Isoleucine: 0.08, Leucine: 0.12, Lysine: 0.11, Methionine: 0.025,
        Cystine: 0.03, Phenylalanine: 0.07, Tyrosine: 0.05, Valine: 0.09, Histidine: 0.04, Alanine: 0.14, Arginine: 0.1,
        'Aspartic Acid': 0.22, 'Glutamic Acid': 0.3, Glycine: 0.11, Proline: 0.09, Serine: 0.1
    },
    organic_acids: { 'Citric Acid': 2100, 'Malic Acid': 500 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 62, 'Beta-Carotene': 743, 'Vitamin B2 (Riboflavin)': 0.13, 'Vitamin B3 (Niacin)': 1.5,
        'Vitamin B5 (Pantothenic Acid)': 0.2, 'Vitamin B6': 0.1, 'Vitamin B7 (Biotin)': 2, 'Vitamin B9 (Folate DFE)': 14,
        'Vitamin C': 30, 'Vitamin E Total': 0.02, 'Vitamin K1': 0.7, Choline: 7.6, 'Alpha-Tocopherol': 0.02
    },
    minerals: {
        Calcium: 12, Iron: 1.6, Magnesium: 29, Phosphorus: 68, Potassium: 348, Sodium: 28, Zinc: 0.1, Copper: 0.086, Manganese: 0.1,
        Selenium: 0.6, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 200 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
