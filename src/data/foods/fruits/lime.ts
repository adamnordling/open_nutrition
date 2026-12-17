import type { SparseFoodProfile } from '../../../types/food.ts';

export const lime: SparseFoodProfile = {
    id: 'lime',
    displayName: 'Lime',
    aliases: ['lime'],
    insights: {
        family: 'Citrus × aurantiifolia',
        tags: ['Citric acid', 'Vitamin C', 'Flavouring'],
        superpower: 'Like lemon: a sharp source of vitamin C and citric acid.',
        nuance: 'Usually eaten in small amounts.',
        prepTip: 'Roll on the bench before juicing.'
    },
    general: { Calories: 30, Water: 88.3 },
    carbohydrates: {
        'Total Carbohydrates': 10.5, 'Soluble Fiber': 1.5, 'Insoluble Fiber': 1.3, 'Total Sugars': 1.7, Sucrose: 0.6, Glucose: 0.6,
        Fructose: 0.5
    },
    lipids: {
        'Total Fat': 0.2, 'Saturated Fat': 0.022, 'Monounsaturated Fat': 0.019, 'Polyunsaturated Fat': 0.055, 'Omega-3 Total': 0.019,
        ALA: 0.019, 'Omega-6 Total': 0.036, LA: 0.036
    },
    proteins_and_aminos: {
        'Total Protein': 0.7, Tryptophan: 0.003, Threonine: 0.01, Isoleucine: 0.01, Leucine: 0.02, Lysine: 0.02, Methionine: 0.005,
        Cystine: 0.005, Phenylalanine: 0.015, Tyrosine: 0.005, Valine: 0.015, Histidine: 0.005, Alanine: 0.04, Arginine: 0.03,
        'Aspartic Acid': 0.13, 'Glutamic Acid': 0.07, Glycine: 0.02, Proline: 0.04, Serine: 0.025
    },
    organic_acids: { 'Citric Acid': 4500, 'Malic Acid': 200 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 3, 'Beta-Carotene': 30, 'Vitamin B1 (Thiamine)': 0.03, 'Vitamin B2 (Riboflavin)': 0.02,
        'Vitamin B3 (Niacin)': 0.2, 'Vitamin B5 (Pantothenic Acid)': 0.22, 'Vitamin B6': 0.043, 'Vitamin B7 (Biotin)': 0.5,
        'Vitamin B9 (Folate DFE)': 8, 'Vitamin C': 29.1, 'Vitamin E Total': 0.22, 'Vitamin K1': 0.6, Choline: 5.1,
        'Alpha-Tocopherol': 0.22
    },
    minerals: {
        Calcium: 33, Iron: 0.6, Magnesium: 6, Phosphorus: 18, Potassium: 102, Sodium: 2, Zinc: 0.11, Copper: 0.065, Manganese: 0.008,
        Selenium: 0.4, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 80, 'Total Flavonoids': 40 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
