import type { SparseFoodProfile } from '../../../types/food.ts';

export const raspberry: SparseFoodProfile = {
    id: 'raspberry',
    displayName: 'Raspberries',
    aliases: ['raspberries', 'raspberry', 'hallon'],
    insights: {
        family: 'Rubus idaeus',
        tags: ['Very high fiber', 'Ellagitannins', 'Vitamin C'],
        superpower: 'One of the highest-fiber fruits, with plenty of ellagitannins.',
        nuance: 'Spoils within days.',
        prepTip: 'Freeze any you will not eat quickly.'
    },
    general: { Calories: 52, Water: 85.8 },
    carbohydrates: {
        'Total Carbohydrates': 11.9, 'Soluble Fiber': 0.9, 'Insoluble Fiber': 5.6, 'Total Sugars': 4.4, Sucrose: 0.2, Glucose: 1.9,
        Fructose: 2.4
    },
    lipids: {
        'Total Fat': 0.65, 'Saturated Fat': 0.019, 'Monounsaturated Fat': 0.064, 'Polyunsaturated Fat': 0.375, 'Omega-3 Total': 0.126,
        ALA: 0.126, 'Omega-6 Total': 0.249, LA: 0.249
    },
    proteins_and_aminos: {
        'Total Protein': 1.2, Tryptophan: 0.016, Threonine: 0.038, Isoleucine: 0.041, Leucine: 0.08, Lysine: 0.05, Methionine: 0.014,
        Cystine: 0.018, Phenylalanine: 0.049, Tyrosine: 0.021, Valine: 0.058, Histidine: 0.021, Alanine: 0.07, Arginine: 0.074,
        'Aspartic Acid': 0.16, 'Glutamic Acid': 0.22, Glycine: 0.054, Proline: 0.048, Serine: 0.056
    },
    organic_acids: { 'Citric Acid': 1300, 'Malic Acid': 100, 'Salicylic Acid': 2 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 1, 'Beta-Carotene': 12, 'Vitamin B1 (Thiamine)': 0.032, 'Vitamin B2 (Riboflavin)': 0.038,
        'Vitamin B3 (Niacin)': 0.598, 'Vitamin B5 (Pantothenic Acid)': 0.329, 'Vitamin B6': 0.055, 'Vitamin B7 (Biotin)': 1.9,
        'Vitamin B9 (Folate DFE)': 21, 'Vitamin C': 26.2, 'Vitamin E Total': 0.87, 'Vitamin K1': 7.8, Choline: 12.3,
        'Alpha-Tocopherol': 0.87
    },
    minerals: {
        Calcium: 25, Iron: 0.69, Magnesium: 22, Phosphorus: 29, Potassium: 151, Sodium: 1, Zinc: 0.42, Copper: 0.09, Manganese: 0.67,
        Selenium: 0.2, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antinutrients: { 'Oxalic Acid': 15 },
    antioxidants: { 'Total Polyphenols': 370, Ellagitannins: 250, Anthocyanins: 40, Quercetin: 1 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
