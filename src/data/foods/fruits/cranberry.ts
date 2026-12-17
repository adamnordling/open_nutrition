import type { SparseFoodProfile } from '../../../types/food.ts';

export const cranberry: SparseFoodProfile = {
    id: 'cranberry',
    displayName: 'Cranberries (Raw)',
    aliases: ['cranberries', 'cranberry', 'tranbär'],
    insights: {
        family: 'Vaccinium macrocarpon',
        tags: ['Proanthocyanidins', 'Tart', 'Low sugar'],
        superpower: 'Its proanthocyanidins help stop bacteria sticking in the urinary tract.',
        nuance: 'Juice and dried forms are usually heavily sweetened.',
        prepTip: 'Cook into unsweetened sauce.'
    },
    general: { Calories: 46, Water: 87 },
    carbohydrates: {
        'Total Carbohydrates': 12.2, 'Soluble Fiber': 1.2, 'Insoluble Fiber': 2.4, 'Total Sugars': 4.3, Sucrose: 0.1, Glucose: 3.3,
        Fructose: 0.7
    },
    lipids: {
        'Total Fat': 0.13, 'Saturated Fat': 0.008, 'Monounsaturated Fat': 0.018, 'Polyunsaturated Fat': 0.055, 'Omega-3 Total': 0.022,
        ALA: 0.022, 'Omega-6 Total': 0.033, LA: 0.033
    },
    proteins_and_aminos: {
        'Total Protein': 0.46, Tryptophan: 0.003, Threonine: 0.028, Isoleucine: 0.033, Leucine: 0.053, Lysine: 0.039,
        Methionine: 0.003, Cystine: 0.002, Phenylalanine: 0.036, Tyrosine: 0.032, Valine: 0.045, Histidine: 0.018, Alanine: 0.045,
        Arginine: 0.067, 'Aspartic Acid': 0.18, 'Glutamic Acid': 0.13, Glycine: 0.034, Proline: 0.022, Serine: 0.036
    },
    organic_acids: { 'Citric Acid': 1100, 'Malic Acid': 800, 'Salicylic Acid': 1.5 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 3, 'Beta-Carotene': 36, 'Vitamin B1 (Thiamine)': 0.012, 'Vitamin B2 (Riboflavin)': 0.02,
        'Vitamin B3 (Niacin)': 0.101, 'Vitamin B5 (Pantothenic Acid)': 0.295, 'Vitamin B6': 0.057, 'Vitamin B7 (Biotin)': 0.5,
        'Vitamin B9 (Folate DFE)': 1, 'Vitamin C': 14, 'Vitamin E Total': 1.32, 'Vitamin K1': 5, Choline: 5.5,
        'Alpha-Tocopherol': 1.32, 'Lutein & Zeaxanthin': 91
    },
    minerals: {
        Calcium: 8, Iron: 0.23, Magnesium: 6, Phosphorus: 11, Potassium: 80, Sodium: 2, Zinc: 0.09, Copper: 0.056, Manganese: 0.27,
        Selenium: 0.1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 320, Anthocyanins: 90, Quercetin: 15, 'Ursolic Acid': 60, Resveratrol: 0.02 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
