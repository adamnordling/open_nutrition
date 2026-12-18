import type { SparseFoodProfile } from '../../../types/food.ts';

export const eggplant: SparseFoodProfile = {
    id: 'eggplant',
    displayName: 'Eggplant (Raw)',
    aliases: ['eggplant', 'aubergine', 'äggplanta', 'aggplanta'],
    insights: {
        family: 'Solanum melongena (Solanaceae, Nightshade Family)',
        tags: ['Nasunin', 'Fiber', 'Low Calorie'],
        superpower: 'Skin is rich in nasunin, a delphinidin anthocyanin with strong antioxidant activity.',
        nuance: 'A nightshade; should be cooked, as raw flesh contains solanine and tastes bitter.',
        prepTip: 'Roast or grill; it soaks up oil, so brush lightly rather than frying.'
    },
    general: { Calories: 25, Water: 92.3 },
    carbohydrates: {
        'Total Carbohydrates': 5.9, 'Soluble Fiber': 0.8, 'Insoluble Fiber': 2.2, 'Total Sugars': 3.5, Glucose: 1.5, Fructose: 1.4, Sucrose: 0.1
    },
    lipids: {
        'Total Fat': 0.18, 'Saturated Fat': 0.034, 'Monounsaturated Fat': 0.016, 'Polyunsaturated Fat': 0.076, 'Omega-6 Total': 0.07,
        LA: 0.07, 'Omega-3 Total': 0.006, ALA: 0.006, Phytosterols: 7, 'Beta-Sitosterol': 5, Campesterol: 1, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 0.98, Tryptophan: 0.009, Threonine: 0.031, Isoleucine: 0.033, Leucine: 0.05, Lysine: 0.045, Methionine: 0.01,
        Cystine: 0.008, Phenylalanine: 0.034, Tyrosine: 0.022, Valine: 0.04, Histidine: 0.021, Alanine: 0.038, Arginine: 0.07,
        'Aspartic Acid': 0.18, 'Glutamic Acid': 0.15, Glycine: 0.03, Proline: 0.03, Serine: 0.04
    },
    organic_acids: { 'Citric Acid': 150, 'Malic Acid': 100 },
    biogenic_amines: { Histamine: 1 },
    nucleic_acids_and_purines: { 'Total Purines': 21 },
    vitamins: {
        'Vitamin A Total': 1, 'Beta-Carotene': 14, 'Lutein & Zeaxanthin': 37, 'Vitamin B1 (Thiamine)': 0.039,
        'Vitamin B2 (Riboflavin)': 0.037, 'Vitamin B3 (Niacin)': 0.649, 'Vitamin B5 (Pantothenic Acid)': 0.281, 'Vitamin B6': 0.084,
        'Vitamin B7 (Biotin)': 1, 'Vitamin B9 (Folate DFE)': 22, 'Vitamin C': 2.2, 'Vitamin E Total': 0.3, 'Alpha-Tocopherol': 0.3,
        'Vitamin K1': 3.5, Choline: 6.9
    },
    minerals: {
        Calcium: 9, Iron: 0.23, Magnesium: 14, Phosphorus: 24, Potassium: 229, Sodium: 2, Zinc: 0.16, Copper: 0.081, Manganese: 0.25,
        Selenium: 0.3, Iodine: 1, Chromium: 1, Molybdenum: 2, Fluoride: 2, Boron: 0.2, Silicon: 2, Sulfur: 10, Chloride: 15,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.2, Strontium: 0.1, Nickel: 8, Germanium: 0.01, Rubidium: 50, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 10, 'Dietary Nitrate': 10 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 20, Lectins: 2, Saponins: 10, Tannins: 5 },
    antioxidants: {
        'Total Polyphenols': 280, 'Total Flavonoids': 15, Anthocyanins: 8, Quercetin: 0.3, 'Chlorogenic Acid': 100, Glutathione: 1
    },
    contaminants: { Cadmium: 0.6, Lead: 0.4 },
    absorption: { 'Total Protein': 0.75, Iron: 0.08 }
};
