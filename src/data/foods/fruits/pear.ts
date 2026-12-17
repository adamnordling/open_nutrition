import type { SparseFoodProfile } from '../../../types/food.ts';

export const pear: SparseFoodProfile = {
    id: 'pear',
    displayName: 'Pear (Raw, With Skin)',
    aliases: ['pear', 'päron'],
    insights: {
        family: 'Pyrus communis (pome)',
        tags: ['Fiber', 'Sorbitol', 'Gentle'],
        superpower: 'More fiber than an apple and rarely allergenic.',
        nuance: 'Sorbitol and fructose can bloat or loosen the stomach.',
        prepTip: 'Ripen at room temperature, then chill.'
    },
    general: { Calories: 57, Water: 84 },
    carbohydrates: {
        'Total Carbohydrates': 15.2, 'Soluble Fiber': 0.9, 'Insoluble Fiber': 2.2, 'Total Sugars': 9.8, Sucrose: 0.8, Glucose: 2.8,
        Fructose: 6.2, Pectin: 0.5, 'Total Sugar Alcohols': 2, Sorbitol: 2
    },
    lipids: {
        'Total Fat': 0.14, 'Saturated Fat': 0.022, 'Monounsaturated Fat': 0.084, 'Polyunsaturated Fat': 0.029, 'Omega-6 Total': 0.029,
        LA: 0.029
    },
    proteins_and_aminos: {
        'Total Protein': 0.36, Tryptophan: 0.002, Threonine: 0.011, Isoleucine: 0.011, Leucine: 0.019, Lysine: 0.017,
        Methionine: 0.002, Cystine: 0.002, Phenylalanine: 0.011, Tyrosine: 0.002, Valine: 0.017, Histidine: 0.002, Alanine: 0.014,
        Arginine: 0.01, 'Aspartic Acid': 0.105, 'Glutamic Acid': 0.03, Glycine: 0.012, Proline: 0.021, Serine: 0.015
    },
    organic_acids: { 'Malic Acid': 250, 'Citric Acid': 100 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 1, 'Beta-Carotene': 14, 'Vitamin B1 (Thiamine)': 0.012, 'Vitamin B2 (Riboflavin)': 0.026,
        'Vitamin B3 (Niacin)': 0.161, 'Vitamin B5 (Pantothenic Acid)': 0.049, 'Vitamin B6': 0.029, 'Vitamin B7 (Biotin)': 0.5,
        'Vitamin B9 (Folate DFE)': 7, 'Vitamin C': 4.3, 'Vitamin E Total': 0.12, 'Vitamin K1': 4.4, Choline: 5.1,
        'Alpha-Tocopherol': 0.12
    },
    minerals: {
        Calcium: 9, Iron: 0.18, Magnesium: 7, Phosphorus: 12, Potassium: 116, Sodium: 1, Zinc: 0.1, Copper: 0.082, Manganese: 0.048,
        Selenium: 0.1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 100, Quercetin: 0.8, 'Chlorogenic Acid': 10 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
