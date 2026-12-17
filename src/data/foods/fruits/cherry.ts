import type { SparseFoodProfile } from '../../../types/food.ts';

export const cherry: SparseFoodProfile = {
    id: 'cherry',
    displayName: 'Sweet Cherries',
    aliases: ['cherries', 'cherry', 'körsbär'],
    insights: {
        family: 'Prunus avium',
        tags: ['Anthocyanins', 'Melatonin', 'Potassium'],
        superpower: 'Anthocyanins and a little natural melatonin.',
        nuance: 'Sorbitol and fructose can upset sensitive stomachs.',
        prepTip: 'Keep cold with the stems on.'
    },
    general: { Calories: 63, Water: 82 },
    carbohydrates: {
        'Total Carbohydrates': 16, 'Soluble Fiber': 0.6, 'Insoluble Fiber': 1.5, 'Total Sugars': 12.8, Sucrose: 0.15, Glucose: 6.6,
        Fructose: 5.4, 'Total Sugar Alcohols': 1, Sorbitol: 1
    },
    lipids: {
        'Total Fat': 0.2, 'Saturated Fat': 0.038, 'Monounsaturated Fat': 0.047, 'Polyunsaturated Fat': 0.053, 'Omega-3 Total': 0.026,
        ALA: 0.026, 'Omega-6 Total': 0.027, LA: 0.027
    },
    proteins_and_aminos: {
        'Total Protein': 1.06, Tryptophan: 0.009, Threonine: 0.022, Isoleucine: 0.02, Leucine: 0.03, Lysine: 0.032, Methionine: 0.01,
        Cystine: 0.01, Phenylalanine: 0.024, Tyrosine: 0.014, Valine: 0.024, Histidine: 0.015, Alanine: 0.026, Arginine: 0.018,
        'Aspartic Acid': 0.569, 'Glutamic Acid': 0.083, Glycine: 0.023, Proline: 0.039, Serine: 0.03
    },
    organic_acids: { 'Malic Acid': 800 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 3, 'Beta-Carotene': 38, 'Vitamin B1 (Thiamine)': 0.027, 'Vitamin B2 (Riboflavin)': 0.033,
        'Vitamin B3 (Niacin)': 0.154, 'Vitamin B5 (Pantothenic Acid)': 0.199, 'Vitamin B6': 0.049, 'Vitamin B7 (Biotin)': 0.4,
        'Vitamin B9 (Folate DFE)': 4, 'Vitamin C': 7, 'Vitamin E Total': 0.07, 'Vitamin K1': 2.1, Choline: 6.1,
        'Alpha-Tocopherol': 0.07, 'Lutein & Zeaxanthin': 85
    },
    minerals: {
        Calcium: 13, Iron: 0.36, Magnesium: 11, Phosphorus: 21, Potassium: 222, Zinc: 0.07, Copper: 0.06, Manganese: 0.07, Iodine: 1,
        Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5, Lithium: 0.5, Vanadium: 0.1,
        Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 170, Anthocyanins: 100, Melatonin: 0.001, Quercetin: 2.3 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
