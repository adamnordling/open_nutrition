import type { SparseFoodProfile } from '../../../types/food.ts';

export const blueberry: SparseFoodProfile = {
    id: 'blueberry',
    displayName: 'Blueberries (Cultivated)',
    aliases: ['blueberries', 'blueberry', 'amerikanska blåbär'],
    insights: {
        family: 'Vaccinium corymbosum',
        tags: ['Anthocyanins', 'Vitamin K', 'Pterostilbene'],
        superpower: 'Well studied for heart and memory benefits from its anthocyanins.',
        nuance: 'Paler flesh and fewer pigments than wild bilberries.',
        prepTip: 'Eat fresh or frozen.'
    },
    general: { Calories: 57, Water: 84 },
    carbohydrates: {
        'Total Carbohydrates': 14.5, 'Soluble Fiber': 0.4, 'Insoluble Fiber': 2, 'Total Sugars': 10, Sucrose: 0.1, Glucose: 4.9,
        Fructose: 5
    },
    lipids: {
        'Total Fat': 0.33, 'Saturated Fat': 0.028, 'Monounsaturated Fat': 0.047, 'Polyunsaturated Fat': 0.146, 'Omega-3 Total': 0.058,
        ALA: 0.058, 'Omega-6 Total': 0.088, LA: 0.088
    },
    proteins_and_aminos: {
        'Total Protein': 0.74, Tryptophan: 0.003, Threonine: 0.02, Isoleucine: 0.023, Leucine: 0.044, Lysine: 0.013, Methionine: 0.012,
        Cystine: 0.008, Phenylalanine: 0.026, Tyrosine: 0.009, Valine: 0.031, Histidine: 0.011, Alanine: 0.031, Arginine: 0.037,
        'Aspartic Acid': 0.057, 'Glutamic Acid': 0.091, Glycine: 0.031, Proline: 0.028, Serine: 0.022
    },
    organic_acids: { 'Citric Acid': 400, 'Malic Acid': 100 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 3, 'Beta-Carotene': 32, 'Vitamin B1 (Thiamine)': 0.037, 'Vitamin B2 (Riboflavin)': 0.041,
        'Vitamin B3 (Niacin)': 0.418, 'Vitamin B5 (Pantothenic Acid)': 0.124, 'Vitamin B6': 0.052, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 6, 'Vitamin C': 9.7, 'Vitamin E Total': 0.57, 'Vitamin K1': 19.3, Choline: 6,
        'Alpha-Tocopherol': 0.57, 'Lutein & Zeaxanthin': 80
    },
    minerals: {
        Calcium: 6, Iron: 0.28, Magnesium: 6, Phosphorus: 12, Potassium: 77, Sodium: 1, Zinc: 0.16, Copper: 0.057, Manganese: 0.34,
        Selenium: 0.1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 300, Anthocyanins: 160, 'Chlorogenic Acid': 70, Quercetin: 8, Pterostilbene: 0.03, Resveratrol: 0.05 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
