import type { SparseFoodProfile } from '../../../types/food.ts';

export const redBellPepper: SparseFoodProfile = {
    id: 'red_bell_pepper',
    displayName: 'Red Bell Pepper (Raw)',
    aliases: ['red bell pepper', 'bell pepper', 'paprika', 'red pepper', 'sweet pepper'],
    insights: {
        family: 'Capsicum annuum (Solanaceae, Nightshade Family)',
        tags: ['Vitamin C', 'Carotenoids', 'Vitamin B6'],
        superpower: 'Roughly 2-3x the vitamin C of an orange by weight, plus abundant capsanthin and beta-carotene.',
        nuance: 'A nightshade; capsaicin is essentially absent in sweet varieties.',
        prepTip: 'Eat raw for vitamin C; roast or sauté in oil for better carotenoid absorption.'
    },
    general: { Calories: 31, Water: 92 },
    carbohydrates: {
        'Total Carbohydrates': 6, 'Soluble Fiber': 0.5, 'Insoluble Fiber': 1.5, 'Total Sugars': 4.2, Glucose: 2.0, Fructose: 2.1, Sucrose: 0.1
    },
    lipids: {
        'Total Fat': 0.3, 'Saturated Fat': 0.027, 'Monounsaturated Fat': 0.034, 'Polyunsaturated Fat': 0.098, 'Omega-6 Total': 0.067,
        LA: 0.067, 'Omega-3 Total': 0.031, ALA: 0.031, Phytosterols: 12, 'Beta-Sitosterol': 9, Campesterol: 2, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 1, Tryptophan: 0.01, Threonine: 0.036, Isoleucine: 0.033, Leucine: 0.052, Lysine: 0.045, Methionine: 0.011,
        Cystine: 0.011, Phenylalanine: 0.033, Tyrosine: 0.024, Valine: 0.043, Histidine: 0.019, Alanine: 0.043, Arginine: 0.06,
        'Aspartic Acid': 0.17, 'Glutamic Acid': 0.16, Glycine: 0.04, Proline: 0.05, Serine: 0.04
    },
    organic_acids: { 'Citric Acid': 120, 'Malic Acid': 80 },
    biogenic_amines: { Histamine: 0.5 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 157, 'Alpha-Carotene': 21, 'Beta-Carotene': 1624, 'Beta-Cryptoxanthin': 490, 'Lutein & Zeaxanthin': 51,
        'Vitamin B1 (Thiamine)': 0.054, 'Vitamin B2 (Riboflavin)': 0.085, 'Vitamin B3 (Niacin)': 0.979,
        'Vitamin B5 (Pantothenic Acid)': 0.317, 'Vitamin B6': 0.291, 'Vitamin B7 (Biotin)': 2, 'Vitamin B9 (Folate DFE)': 46,
        'Vitamin C': 127.7, 'Vitamin E Total': 1.58, 'Alpha-Tocopherol': 1.58, 'Vitamin K1': 4.9, Choline: 5.6
    },
    minerals: {
        Calcium: 7, Iron: 0.43, Magnesium: 12, Phosphorus: 26, Potassium: 211, Sodium: 4, Zinc: 0.25, Copper: 0.017, Manganese: 0.112,
        Selenium: 0.1, Iodine: 1, Chromium: 1, Molybdenum: 3, Fluoride: 2, Boron: 0.2, Silicon: 1, Sulfur: 10, Chloride: 20,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.2, Strontium: 0.1, Nickel: 8, Germanium: 0.01, Rubidium: 60, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 10, 'Dietary Nitrate': 10 },
    antinutrients: { 'Phytic Acid': 10, 'Oxalic Acid': 10, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 120, 'Total Flavonoids': 12, Quercetin: 3, Kaempferol: 0.2, Apigenin: 0.1, Capsaicin: 0.1 },
    contaminants: { Cadmium: 0.4, Lead: 0.3 },
    absorption: { 'Total Protein': 0.75, Iron: 0.08 }
};
