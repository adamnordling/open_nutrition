import type { SparseFoodProfile } from '../../../types/food.ts';

export const nectarine: SparseFoodProfile = {
    id: 'nectarine',
    displayName: 'Nectarine',
    aliases: ['nectarine', 'nektarin'],
    insights: {
        family: 'Prunus persica var. nucipersica',
        tags: ['Niacin', 'Carotenoids', 'Hydrating'],
        superpower: 'A smooth-skinned peach with a bit more niacin and potassium.',
        nuance: 'Skin holds most polyphenols, so wash and keep it.',
        prepTip: 'Eat with the skin.'
    },
    general: { Calories: 44, Water: 87.6 },
    carbohydrates: {
        'Total Carbohydrates': 10.6, 'Soluble Fiber': 0.8, 'Insoluble Fiber': 0.9, 'Total Sugars': 7.9, Sucrose: 4.9, Glucose: 1.6,
        Fructose: 1.4
    },
    lipids: {
        'Total Fat': 0.32, 'Saturated Fat': 0.025, 'Monounsaturated Fat': 0.088, 'Polyunsaturated Fat': 0.113, 'Omega-3 Total': 0.002,
        ALA: 0.002, 'Omega-6 Total': 0.111, LA: 0.111
    },
    proteins_and_aminos: {
        'Total Protein': 1.06, Tryptophan: 0.006, Threonine: 0.009, Isoleucine: 0.009, Leucine: 0.014, Lysine: 0.017,
        Methionine: 0.006, Cystine: 0.005, Phenylalanine: 0.011, Tyrosine: 0.007, Valine: 0.013, Histidine: 0.008, Alanine: 0.019,
        Arginine: 0.012, 'Aspartic Acid': 0.341, 'Glutamic Acid': 0.043, Glycine: 0.012, Proline: 0.013, Serine: 0.017
    },
    organic_acids: { 'Malic Acid': 500, 'Citric Acid': 100 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 17, 'Beta-Carotene': 150, 'Vitamin B1 (Thiamine)': 0.034, 'Vitamin B2 (Riboflavin)': 0.027,
        'Vitamin B3 (Niacin)': 1.125, 'Vitamin B5 (Pantothenic Acid)': 0.185, 'Vitamin B6': 0.025, 'Vitamin B7 (Biotin)': 0.2,
        'Vitamin B9 (Folate DFE)': 5, 'Vitamin C': 5.4, 'Vitamin E Total': 0.77, 'Vitamin K1': 2.2, Choline: 6.2,
        'Alpha-Tocopherol': 0.77, 'Beta-Cryptoxanthin': 98, 'Lutein & Zeaxanthin': 130
    },
    minerals: {
        Calcium: 6, Iron: 0.28, Magnesium: 9, Phosphorus: 26, Potassium: 201, Zinc: 0.17, Copper: 0.086, Manganese: 0.054, Iodine: 1,
        Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5, Lithium: 0.5, Vanadium: 0.1,
        Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 100 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
