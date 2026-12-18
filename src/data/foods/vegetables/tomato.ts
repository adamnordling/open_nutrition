import type { SparseFoodProfile } from '../../../types/food.ts';

export const tomato: SparseFoodProfile = {
    id: 'tomato',
    displayName: 'Tomato (Raw)',
    aliases: ['tomato', 'tomatoes', 'cherry tomato', 'tomat'],
    insights: {
        family: 'Solanum lycopersicum (Solanaceae, Nightshade Family)',
        tags: ['Lycopene', 'Potassium', 'Vitamin C'],
        superpower: 'Primary dietary source of lycopene, a carotenoid linked to prostate and cardiovascular health.',
        nuance: 'Acidic; can aggravate reflux. A nightshade, tolerated by most people.',
        prepTip: 'Cooking with olive oil breaks cell walls and multiplies lycopene absorption several-fold.'
    },
    general: { Calories: 18, Water: 94.5 },
    carbohydrates: {
        'Total Carbohydrates': 3.9, 'Soluble Fiber': 0.4, 'Insoluble Fiber': 0.8, 'Total Sugars': 2.6, Glucose: 1.25, Fructose: 1.37,
        Sucrose: 0.02
    },
    lipids: {
        'Total Fat': 0.2, 'Saturated Fat': 0.028, 'Monounsaturated Fat': 0.031, 'Polyunsaturated Fat': 0.083, 'Omega-6 Total': 0.08,
        LA: 0.08, 'Omega-3 Total': 0.003, ALA: 0.003, Phytosterols: 7, 'Beta-Sitosterol': 5, Campesterol: 1, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 0.88, Tryptophan: 0.006, Threonine: 0.027, Isoleucine: 0.024, Leucine: 0.034, Lysine: 0.034, Methionine: 0.007,
        Cystine: 0.009, Phenylalanine: 0.027, Tyrosine: 0.017, Valine: 0.025, Histidine: 0.015, Alanine: 0.035, Arginine: 0.029,
        'Aspartic Acid': 0.14, 'Glutamic Acid': 0.4, Glycine: 0.025, Proline: 0.021, Serine: 0.028
    },
    organic_acids: { 'Citric Acid': 400, 'Malic Acid': 100 },
    biogenic_amines: { Histamine: 2, Tyramine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 11 },
    vitamins: {
        'Vitamin A Total': 42, 'Beta-Carotene': 449, Lycopene: 2573, 'Lutein & Zeaxanthin': 123, 'Vitamin B1 (Thiamine)': 0.037,
        'Vitamin B2 (Riboflavin)': 0.019, 'Vitamin B3 (Niacin)': 0.594, 'Vitamin B5 (Pantothenic Acid)': 0.089, 'Vitamin B6': 0.08,
        'Vitamin B7 (Biotin)': 4, 'Vitamin B9 (Folate DFE)': 15, 'Vitamin C': 13.7, 'Vitamin E Total': 0.54, 'Alpha-Tocopherol': 0.54,
        'Vitamin K1': 7.9, Choline: 6.7
    },
    minerals: {
        Calcium: 10, Iron: 0.27, Magnesium: 11, Phosphorus: 24, Potassium: 237, Sodium: 5, Zinc: 0.17, Copper: 0.059, Manganese: 0.114,
        Selenium: 0, Iodine: 2, Chromium: 1, Molybdenum: 4, Fluoride: 2, Boron: 0.2, Silicon: 1, Sulfur: 11, Chloride: 20,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.3, Strontium: 0.1, Nickel: 6, Germanium: 0.01, Rubidium: 60, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 10, 'Dietary Nitrate': 5 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 5, Lectins: 2, Saponins: 5 },
    antioxidants: {
        'Total Polyphenols': 50, 'Total Flavonoids': 4, Quercetin: 0.6, Kaempferol: 0.1, 'Chlorogenic Acid': 2, Glutathione: 5
    },
    contaminants: { Cadmium: 1, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.08, Lycopene: 0.1 }
};
