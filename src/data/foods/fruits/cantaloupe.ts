import type { SparseFoodProfile } from '../../../types/food.ts';

export const cantaloupe: SparseFoodProfile = {
    id: 'cantaloupe',
    displayName: 'Cantaloupe Melon',
    aliases: ['cantaloupe', 'melon', 'cantaloupemelon'],
    insights: {
        family: 'Cucumis melo (gourd)',
        tags: ['Beta-carotene', 'Vitamin C', 'Hydrating'],
        superpower: 'A lot of beta-carotene and vitamin C for very few calories.',
        nuance: 'Wash the rind before cutting: it can carry bacteria.',
        prepTip: 'Ripe ones smell sweet at the stem end.'
    },
    general: { Calories: 34, Water: 90 },
    carbohydrates: {
        'Total Carbohydrates': 8.8, 'Soluble Fiber': 0.3, 'Insoluble Fiber': 0.6, 'Total Sugars': 7.9, Sucrose: 4.4, Glucose: 1.5,
        Fructose: 1.9
    },
    lipids: {
        'Total Fat': 0.19, 'Saturated Fat': 0.051, 'Monounsaturated Fat': 0.003, 'Polyunsaturated Fat': 0.081, 'Omega-3 Total': 0.046,
        ALA: 0.046, 'Omega-6 Total': 0.035, LA: 0.035
    },
    proteins_and_aminos: {
        'Total Protein': 0.84, Tryptophan: 0.002, Threonine: 0.017, Isoleucine: 0.021, Leucine: 0.029, Lysine: 0.03, Methionine: 0.012,
        Cystine: 0.002, Phenylalanine: 0.023, Tyrosine: 0.014, Valine: 0.033, Histidine: 0.015, Alanine: 0.093, Arginine: 0.03,
        'Aspartic Acid': 0.14, 'Glutamic Acid': 0.213, Glycine: 0.024, Proline: 0.019, Serine: 0.037
    },
    organic_acids: { 'Citric Acid': 200 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 168, 'Beta-Carotene': 2020, 'Vitamin B1 (Thiamine)': 0.041, 'Vitamin B2 (Riboflavin)': 0.019,
        'Vitamin B3 (Niacin)': 0.734, 'Vitamin B5 (Pantothenic Acid)': 0.105, 'Vitamin B6': 0.072, 'Vitamin B7 (Biotin)': 0.5,
        'Vitamin B9 (Folate DFE)': 21, 'Vitamin C': 36.7, 'Vitamin E Total': 0.05, 'Vitamin K1': 2.5, Choline: 7.6,
        'Alpha-Tocopherol': 0.05
    },
    minerals: {
        Calcium: 9, Iron: 0.21, Magnesium: 12, Phosphorus: 15, Potassium: 267, Sodium: 16, Zinc: 0.18, Copper: 0.041, Manganese: 0.041,
        Selenium: 0.4, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
