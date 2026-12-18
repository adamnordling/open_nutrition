import type { SparseFoodProfile } from '../../../types/food.ts';

export const leek: SparseFoodProfile = {
    id: 'leek',
    displayName: 'Leek (Raw)',
    aliases: ['leek', 'leeks', 'purjolök', 'purjolok'],
    insights: {
        family: 'Allium ampeloprasum (Amaryllidaceae)',
        tags: ['Vitamin K', 'Prebiotic', 'Kaempferol', 'High FODMAP'],
        superpower: 'Milder cousin of onion and garlic with inulin, vitamin K1 and the flavonol kaempferol.',
        nuance: 'The white part is high in fructans; the green tops are lower FODMAP.',
        prepTip: 'Slice and rinse thoroughly, as soil hides between the layers.'
    },
    general: { Calories: 61, Water: 83 },
    carbohydrates: {
        'Total Carbohydrates': 14.2, 'Soluble Fiber': 0.7, 'Insoluble Fiber': 1.1, 'Total Sugars': 3.9, Glucose: 1.5, Fructose: 1.2, Sucrose: 1.2
    },
    lipids: {
        'Total Fat': 0.3, 'Saturated Fat': 0.04, 'Monounsaturated Fat': 0.006, 'Polyunsaturated Fat': 0.17, 'Omega-3 Total': 0.1,
        ALA: 0.1, 'Omega-6 Total': 0.07, LA: 0.07, Phytosterols: 20, 'Beta-Sitosterol': 15, Campesterol: 3, Stigmasterol: 2
    },
    proteins_and_aminos: {
        'Total Protein': 1.5, Tryptophan: 0.016, Threonine: 0.05, Isoleucine: 0.05, Leucine: 0.08, Lysine: 0.07, Methionine: 0.016,
        Cystine: 0.02, Phenylalanine: 0.05, Tyrosine: 0.03, Valine: 0.06, Histidine: 0.03, Alanine: 0.06, Arginine: 0.1,
        'Aspartic Acid': 0.15, 'Glutamic Acid': 0.3, Glycine: 0.05, Proline: 0.05, Serine: 0.05
    },
    organic_acids: { 'Citric Acid': 100, 'Malic Acid': 100 },
    biogenic_amines: { Histamine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 25 },
    vitamins: {
        'Vitamin A Total': 83, 'Beta-Carotene': 1000, 'Lutein & Zeaxanthin': 1900, 'Vitamin B1 (Thiamine)': 0.06,
        'Vitamin B2 (Riboflavin)': 0.03, 'Vitamin B3 (Niacin)': 0.4, 'Vitamin B5 (Pantothenic Acid)': 0.14, 'Vitamin B6': 0.233,
        'Vitamin B7 (Biotin)': 1, 'Vitamin B9 (Folate DFE)': 64, 'Vitamin C': 12, 'Vitamin E Total': 0.92, 'Alpha-Tocopherol': 0.92,
        'Vitamin K1': 47, Choline: 12.3
    },
    minerals: {
        Calcium: 59, Iron: 2.1, Magnesium: 28, Phosphorus: 35, Potassium: 180, Sodium: 20, Zinc: 0.12, Copper: 0.12, Manganese: 0.48,
        Selenium: 1, Iodine: 2, Chromium: 1, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 2, Sulfur: 40, Chloride: 30,
        Lithium: 0.5, Vanadium: 0.3, Cobalt: 0.3, Strontium: 0.3, Nickel: 6, Germanium: 0.01, Rubidium: 60, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 15, 'Dietary Nitrate': 20 },
    antinutrients: { 'Phytic Acid': 30, 'Oxalic Acid': 15, Saponins: 10, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 100, 'Total Flavonoids': 12, Kaempferol: 11, Quercetin: 0.5, Allicin: 1, Glutathione: 3 },
    contaminants: { Cadmium: 0.6, Lead: 0.4 },
    absorption: { 'Total Protein': 0.75, Iron: 0.08 }
};
