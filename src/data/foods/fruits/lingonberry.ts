import type { SparseFoodProfile } from '../../../types/food.ts';

export const lingonberry: SparseFoodProfile = {
    id: 'lingonberry',
    displayName: 'Lingonberries (Raw)',
    aliases: ['lingonberries', 'lingonberry', 'lingon'],
    insights: {
        family: 'Vaccinium vitis-idaea',
        tags: ['Polyphenols', 'Manganese', 'Low sugar'],
        superpower: 'A Nordic berry packed with polyphenols and proanthocyanidins.',
        nuance: 'Usually sweetened with much sugar as jam; these are raw values.',
        prepTip: 'Stir raw with little sugar.'
    },
    general: { Calories: 46, Water: 86 },
    carbohydrates: {
        'Total Carbohydrates': 11.5, 'Soluble Fiber': 0.8, 'Insoluble Fiber': 1.8, 'Total Sugars': 7, Sucrose: 0.4, Glucose: 3.3,
        Fructose: 3.3
    },
    lipids: {
        'Total Fat': 0.5, 'Saturated Fat': 0.04, 'Monounsaturated Fat': 0.08, 'Polyunsaturated Fat': 0.35, 'Omega-3 Total': 0.15,
        ALA: 0.15, 'Omega-6 Total': 0.2, LA: 0.2
    },
    proteins_and_aminos: {
        'Total Protein': 0.4, Tryptophan: 0.003, Threonine: 0.015, Isoleucine: 0.015, Leucine: 0.03, Lysine: 0.02, Methionine: 0.008,
        Cystine: 0.005, Phenylalanine: 0.018, Tyrosine: 0.008, Valine: 0.022, Histidine: 0.008, Alanine: 0.022, Arginine: 0.025,
        'Aspartic Acid': 0.045, 'Glutamic Acid': 0.065, Glycine: 0.02, Proline: 0.018, Serine: 0.017
    },
    organic_acids: { 'Citric Acid': 1100, 'Malic Acid': 300 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 4, 'Beta-Carotene': 50, 'Vitamin B1 (Thiamine)': 0.01, 'Vitamin B2 (Riboflavin)': 0.02,
        'Vitamin B3 (Niacin)': 0.4, 'Vitamin B5 (Pantothenic Acid)': 0.1, 'Vitamin B6': 0.01, 'Vitamin B7 (Biotin)': 0.5,
        'Vitamin B9 (Folate DFE)': 3, 'Vitamin C': 12, 'Vitamin E Total': 1.5, 'Vitamin K1': 9, Choline: 6, 'Alpha-Tocopherol': 1.5
    },
    minerals: {
        Calcium: 22, Iron: 0.4, Magnesium: 9, Phosphorus: 17, Potassium: 90, Sodium: 1, Zinc: 0.2, Copper: 0.08, Manganese: 2.5,
        Selenium: 0.1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 600, Anthocyanins: 60, Quercetin: 12, Resveratrol: 3, Lignans: 1.5 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
