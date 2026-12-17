import type { SparseFoodProfile } from '../../../types/food.ts';

export const apricot: SparseFoodProfile = {
    id: 'apricot',
    displayName: 'Apricot',
    aliases: ['apricot', 'aprikos'],
    insights: {
        family: 'Prunus armeniaca',
        tags: ['Beta-carotene', 'Potassium', 'Vitamin C'],
        superpower: 'A good source of beta-carotene with few calories.',
        nuance: 'The kernels contain cyanide compounds: do not eat them.',
        prepTip: 'Deep orange means more carotene.'
    },
    general: { Calories: 48, Water: 86 },
    carbohydrates: {
        'Total Carbohydrates': 11.1, 'Soluble Fiber': 0.9, 'Insoluble Fiber': 1.1, 'Total Sugars': 9.2, Sucrose: 5.9, Glucose: 2.4,
        Fructose: 0.9, 'Total Sugar Alcohols': 0.8, Sorbitol: 0.8
    },
    lipids: {
        'Total Fat': 0.39, 'Saturated Fat': 0.027, 'Monounsaturated Fat': 0.17, 'Polyunsaturated Fat': 0.077, 'Omega-6 Total': 0.077,
        LA: 0.077
    },
    proteins_and_aminos: {
        'Total Protein': 1.4, Tryptophan: 0.015, Threonine: 0.047, Isoleucine: 0.041, Leucine: 0.077, Lysine: 0.097, Methionine: 0.006,
        Cystine: 0.003, Phenylalanine: 0.052, Tyrosine: 0.029, Valine: 0.047, Histidine: 0.027, Alanine: 0.068, Arginine: 0.045,
        'Aspartic Acid': 0.314, 'Glutamic Acid': 0.157, Glycine: 0.04, Proline: 0.101, Serine: 0.083
    },
    organic_acids: { 'Malic Acid': 1000, 'Citric Acid': 500 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 96, 'Beta-Carotene': 1094, 'Vitamin B1 (Thiamine)': 0.03, 'Vitamin B2 (Riboflavin)': 0.04,
        'Vitamin B3 (Niacin)': 0.6, 'Vitamin B5 (Pantothenic Acid)': 0.24, 'Vitamin B6': 0.054, 'Vitamin B7 (Biotin)': 0.5,
        'Vitamin B9 (Folate DFE)': 9, 'Vitamin C': 10, 'Vitamin E Total': 0.89, 'Vitamin K1': 3.3, Choline: 2.8,
        'Alpha-Tocopherol': 0.89, 'Beta-Cryptoxanthin': 104, 'Lutein & Zeaxanthin': 89
    },
    minerals: {
        Calcium: 13, Iron: 0.39, Magnesium: 10, Phosphorus: 23, Potassium: 259, Sodium: 1, Zinc: 0.2, Copper: 0.078, Manganese: 0.077,
        Selenium: 0.1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 130 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
