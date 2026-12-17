import type { SparseFoodProfile } from '../../../types/food.ts';

export const pomegranate: SparseFoodProfile = {
    id: 'pomegranate',
    displayName: 'Pomegranate (Seeds)',
    aliases: ['pomegranate', 'granatäpple'],
    insights: {
        family: 'Punica granatum',
        tags: ['Ellagitannins', 'Fiber', 'Vitamin K'],
        superpower: 'Exceptionally rich in punicalagins, strong polyphenols.',
        nuance: 'Juice loses the fiber of the seeds.',
        prepTip: 'Cut in half and tap the seeds out.'
    },
    general: { Calories: 83, Water: 78 },
    carbohydrates: {
        'Total Carbohydrates': 18.7, 'Soluble Fiber': 0.5, 'Insoluble Fiber': 3.5, 'Total Sugars': 13.7, Sucrose: 0.6, Glucose: 6.5,
        Fructose: 6.5
    },
    lipids: {
        'Total Fat': 1.17, 'Saturated Fat': 0.12, 'Monounsaturated Fat': 0.09, 'Polyunsaturated Fat': 0.08, 'Omega-6 Total': 0.08,
        LA: 0.08
    },
    proteins_and_aminos: {
        'Total Protein': 1.67, Tryptophan: 0.02, Threonine: 0.06, Isoleucine: 0.05, Leucine: 0.09, Lysine: 0.09, Methionine: 0.02,
        Cystine: 0.03, Phenylalanine: 0.06, Tyrosine: 0.04, Valine: 0.07, Histidine: 0.04, Alanine: 0.09, Arginine: 0.09,
        'Aspartic Acid': 0.15, 'Glutamic Acid': 0.26, Glycine: 0.08, Proline: 0.05, Serine: 0.09
    },
    organic_acids: { 'Citric Acid': 500, 'Malic Acid': 100 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.07, 'Vitamin B2 (Riboflavin)': 0.05, 'Vitamin B3 (Niacin)': 0.29,
        'Vitamin B5 (Pantothenic Acid)': 0.38, 'Vitamin B6': 0.08, 'Vitamin B7 (Biotin)': 1, 'Vitamin B9 (Folate DFE)': 38,
        'Vitamin C': 10.2, 'Vitamin E Total': 0.6, 'Vitamin K1': 16.4, Choline: 7.6, 'Alpha-Tocopherol': 0.6
    },
    minerals: {
        Calcium: 10, Iron: 0.3, Magnesium: 12, Phosphorus: 36, Potassium: 236, Sodium: 3, Zinc: 0.35, Copper: 0.16, Manganese: 0.12,
        Selenium: 0.5, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antinutrients: { Tannins: 150, 'Oxalic Acid': 5 },
    antioxidants: { 'Total Polyphenols': 1000, Ellagitannins: 500, Anthocyanins: 30, Lignans: 0.1 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
