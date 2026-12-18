import type { SparseFoodProfile } from '../../../types/food.ts';

export const zucchini: SparseFoodProfile = {
    id: 'zucchini',
    displayName: 'Zucchini (Raw)',
    aliases: ['zucchini', 'courgette', 'squash zucchini'],
    insights: {
        family: 'Cucurbita pepo (Cucurbitaceae)',
        tags: ['Low Calorie', 'Low FODMAP', 'Potassium'],
        superpower: 'Gentle, low-calorie, low-FODMAP vegetable with useful potassium and vitamin C.',
        nuance: 'Rare bitter fruit contains toxic cucurbitacins; discard it if markedly bitter.',
        prepTip: 'Keep the skin on for lutein and fiber.'
    },
    general: { Calories: 17, Water: 94.6 },
    carbohydrates: {
        'Total Carbohydrates': 3.1, 'Soluble Fiber': 0.4, 'Insoluble Fiber': 0.6, 'Total Sugars': 2.5, Glucose: 1.0, Fructose: 1.1, Sucrose: 0.2
    },
    lipids: {
        'Total Fat': 0.32, 'Saturated Fat': 0.084, 'Monounsaturated Fat': 0.047, 'Polyunsaturated Fat': 0.087, 'Omega-3 Total': 0.02,
        ALA: 0.02, 'Omega-6 Total': 0.067, LA: 0.067, Phytosterols: 18, 'Beta-Sitosterol': 14, Campesterol: 2, Stigmasterol: 2
    },
    proteins_and_aminos: {
        'Total Protein': 1.21, Tryptophan: 0.012, Threonine: 0.043, Isoleucine: 0.043, Leucine: 0.069, Lysine: 0.059, Methionine: 0.016,
        Cystine: 0.012, Phenylalanine: 0.041, Tyrosine: 0.031, Valine: 0.048, Histidine: 0.026, Alanine: 0.049, Arginine: 0.07,
        'Aspartic Acid': 0.15, 'Glutamic Acid': 0.2, Glycine: 0.04, Proline: 0.04, Serine: 0.05
    },
    organic_acids: { 'Citric Acid': 100, 'Malic Acid': 100 },
    biogenic_amines: { Histamine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 15 },
    vitamins: {
        'Vitamin A Total': 10, 'Beta-Carotene': 120, 'Lutein & Zeaxanthin': 2125, 'Vitamin B1 (Thiamine)': 0.045,
        'Vitamin B2 (Riboflavin)': 0.094, 'Vitamin B3 (Niacin)': 0.451, 'Vitamin B5 (Pantothenic Acid)': 0.204, 'Vitamin B6': 0.163,
        'Vitamin B7 (Biotin)': 1, 'Vitamin B9 (Folate DFE)': 24, 'Vitamin C': 17.9, 'Vitamin E Total': 0.12, 'Alpha-Tocopherol': 0.12,
        'Vitamin K1': 4.3, Choline: 9.5
    },
    minerals: {
        Calcium: 16, Iron: 0.37, Magnesium: 18, Phosphorus: 38, Potassium: 261, Sodium: 8, Zinc: 0.32, Copper: 0.053, Manganese: 0.177,
        Selenium: 0.2, Iodine: 1, Chromium: 1, Molybdenum: 2, Fluoride: 2, Boron: 0.2, Silicon: 2, Sulfur: 15, Chloride: 20,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.2, Strontium: 0.1, Nickel: 6, Germanium: 0.01, Rubidium: 50, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 10, 'Dietary Nitrate': 10 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 20, Saponins: 5, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 40, 'Total Flavonoids': 4, Quercetin: 0.5, Kaempferol: 0.2, Glutathione: 1 },
    contaminants: { Cadmium: 0.5, Lead: 0.3 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
