import type { SparseFoodProfile } from '../../../types/food.ts';

export const greenPeas: SparseFoodProfile = {
    id: 'green_peas',
    displayName: 'Green Peas (Raw)',
    aliases: ['green peas', 'peas', 'garden peas', 'ärtor', 'gröna ärtor', 'frozen peas'],
    insights: {
        family: 'Pisum sativum (Fabaceae, Legume)',
        tags: ['Plant Protein', 'Fiber', 'Vitamin K', 'Folate'],
        superpower: 'A starchy vegetable with notable protein, fiber, and vitamins C, K, and thiamine.',
        nuance: 'Contains raffinose-type sugars and moderate FODMAPs (GOS); large portions cause gas in some.',
        prepTip: 'Frozen peas are picked and frozen at peak, retaining nutrients; cook briefly.'
    },
    general: { Calories: 81, Water: 78.9 },
    carbohydrates: {
        'Total Carbohydrates': 14.5, 'Soluble Fiber': 1.1, 'Insoluble Fiber': 4.1, 'Total Sugars': 5.7, Sucrose: 4.9, Glucose: 0.4,
        Fructose: 0.2, Starch: 4, 'Resistant Starch': 1
    },
    lipids: {
        'Total Fat': 0.4, 'Saturated Fat': 0.071, 'Monounsaturated Fat': 0.036, 'Polyunsaturated Fat': 0.187, 'Omega-3 Total': 0.034,
        ALA: 0.034, 'Omega-6 Total': 0.153, LA: 0.153, Phytosterols: 135, 'Beta-Sitosterol': 90, Campesterol: 15, Stigmasterol: 30
    },
    proteins_and_aminos: {
        'Total Protein': 5.42, Tryptophan: 0.037, Threonine: 0.203, Isoleucine: 0.195, Leucine: 0.323, Lysine: 0.317, Methionine: 0.082,
        Cystine: 0.025, Phenylalanine: 0.2, Tyrosine: 0.117, Valine: 0.235, Histidine: 0.105, Alanine: 0.24, Arginine: 0.49,
        'Aspartic Acid': 0.54, 'Glutamic Acid': 0.7, Glycine: 0.21, Proline: 0.17, Serine: 0.19
    },
    organic_acids: { 'Citric Acid': 200, 'Malic Acid': 300 },
    biogenic_amines: { Histamine: 0.5, Tyramine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 85 },
    vitamins: {
        'Vitamin A Total': 38, 'Beta-Carotene': 449, 'Lutein & Zeaxanthin': 2477, 'Vitamin B1 (Thiamine)': 0.266,
        'Vitamin B2 (Riboflavin)': 0.132, 'Vitamin B3 (Niacin)': 2.09, 'Vitamin B5 (Pantothenic Acid)': 0.104, 'Vitamin B6': 0.169,
        'Vitamin B7 (Biotin)': 0.5, 'Vitamin B9 (Folate DFE)': 65, 'Vitamin C': 40, 'Vitamin E Total': 0.13, 'Alpha-Tocopherol': 0.13,
        'Vitamin K1': 24.8, Choline: 28.4
    },
    minerals: {
        Calcium: 25, Iron: 1.47, Magnesium: 33, Phosphorus: 108, Potassium: 244, Sodium: 5, Zinc: 1.24, Copper: 0.176, Manganese: 0.41,
        Selenium: 1.8, Iodine: 2, Chromium: 2, Molybdenum: 15, Fluoride: 10, Boron: 0.4, Silicon: 3, Sulfur: 40, Chloride: 20,
        Lithium: 0.5, Vanadium: 0.3, Cobalt: 0.5, Strontium: 0.2, Nickel: 20, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 30, 'Dietary Nitrate': 5, Spermidine: 0.4 },
    antinutrients: { 'Phytic Acid': 250, 'Oxalic Acid': 10, Lectins: 3, Saponins: 30, Tannins: 5, 'Trypsin Inhibitors': 1 },
    antioxidants: { 'Total Polyphenols': 90, 'Total Flavonoids': 4, Quercetin: 0.3, Kaempferol: 0.2, Glutathione: 2 },
    contaminants: { Cadmium: 1, Lead: 0.5 },
    absorption: { 'Total Protein': 0.8, Iron: 0.06, Zinc: 0.2 }
};
