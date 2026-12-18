import type { SparseFoodProfile } from '../../../types/food.ts';

export const pumpkin: SparseFoodProfile = {
    id: 'pumpkin',
    displayName: 'Pumpkin (Raw)',
    aliases: ['pumpkin', 'winter squash', 'butternut squash', 'pumpa'],
    insights: {
        family: 'Cucurbita pepo / moschata (Cucurbitaceae)',
        tags: ['Beta-Carotene', 'Vitamin A', 'Potassium'],
        superpower: 'Dense in provitamin A carotenoids, giving over 100% of a day\'s vitamin A in a typical serving.',
        nuance: 'Canned pumpkin purée is more concentrated than raw by weight.',
        prepTip: 'Roast with a little oil to improve carotenoid absorption.'
    },
    general: { Calories: 26, Water: 91.6 },
    carbohydrates: {
        'Total Carbohydrates': 6.5, 'Soluble Fiber': 0.3, 'Insoluble Fiber': 0.8, 'Total Sugars': 2.8, Sucrose: 0.5, Glucose: 1.1,
        Fructose: 1.2, Starch: 1.5
    },
    lipids: {
        'Total Fat': 0.1, 'Saturated Fat': 0.052, 'Monounsaturated Fat': 0.013, 'Polyunsaturated Fat': 0.005, 'Omega-3 Total': 0.001,
        ALA: 0.001, 'Omega-6 Total': 0.004, LA: 0.004, Phytosterols: 12, 'Beta-Sitosterol': 9, Campesterol: 2, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 1, Tryptophan: 0.012, Threonine: 0.034, Isoleucine: 0.032, Leucine: 0.062, Lysine: 0.052, Methionine: 0.012,
        Cystine: 0.006, Phenylalanine: 0.038, Tyrosine: 0.027, Valine: 0.043, Histidine: 0.019, Alanine: 0.041, Arginine: 0.07,
        'Aspartic Acid': 0.15, 'Glutamic Acid': 0.22, Glycine: 0.04, Proline: 0.03, Serine: 0.04
    },
    organic_acids: { 'Citric Acid': 50, 'Malic Acid': 80 },
    biogenic_amines: { Histamine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 20 },
    vitamins: {
        'Vitamin A Total': 426, 'Alpha-Carotene': 515, 'Beta-Carotene': 3100, 'Beta-Cryptoxanthin': 2145, 'Lutein & Zeaxanthin': 1500,
        'Vitamin B1 (Thiamine)': 0.05, 'Vitamin B2 (Riboflavin)': 0.11, 'Vitamin B3 (Niacin)': 0.6, 'Vitamin B5 (Pantothenic Acid)': 0.298,
        'Vitamin B6': 0.061, 'Vitamin B7 (Biotin)': 0.5, 'Vitamin B9 (Folate DFE)': 16, 'Vitamin C': 9, 'Vitamin E Total': 0.44,
        'Alpha-Tocopherol': 0.44, 'Vitamin K1': 1.1, Choline: 8.2
    },
    minerals: {
        Calcium: 21, Iron: 0.8, Magnesium: 12, Phosphorus: 44, Potassium: 340, Sodium: 1, Zinc: 0.32, Copper: 0.127, Manganese: 0.125,
        Selenium: 0.3, Iodine: 1, Chromium: 1, Molybdenum: 2, Fluoride: 2, Boron: 0.2, Silicon: 2, Sulfur: 10, Chloride: 10,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.2, Strontium: 0.1, Nickel: 5, Germanium: 0.01, Rubidium: 60, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 10, 'Dietary Nitrate': 10 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 20, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 50, 'Total Flavonoids': 2, Quercetin: 0.2, Glutathione: 1 },
    contaminants: { Cadmium: 0.5, Lead: 0.3 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1, 'Beta-Carotene': 0.1, 'Alpha-Carotene': 0.1 }
};
