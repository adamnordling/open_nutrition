import type { SparseFoodProfile } from '../../../types/food.ts';

export const avocado: SparseFoodProfile = {
    id: 'avocado',
    displayName: 'Avocado (Raw)',
    aliases: ['avocado', 'avokado'],
    insights: {
        family: 'Persea americana (fruit)',
        tags: ['Monounsaturated fat', 'Fiber', 'Potassium'],
        superpower: 'Mostly oleic acid with a lot of fiber, potassium and folate. It also helps you absorb carotenoids from the same meal.',
        nuance: 'Calorie-dense, and higher in FODMAPs in large portions.',
        prepTip: 'Scrape close to the skin: the dark green flesh holds the most carotenoids.'
    },
    general: { Calories: 160, Water: 73.2 },
    carbohydrates: { 'Total Carbohydrates': 8.5, 'Soluble Fiber': 2.1, 'Insoluble Fiber': 4.6, Pectin: 1, Starch: 0.1, 'Total Sugars': 0.66, Glucose: 0.37, Fructose: 0.12, Sucrose: 0.06, Galactose: 0.1, 'Total Sugar Alcohols': 0.5, Sorbitol: 0.1 },
    lipids: {
        'Total Fat': 14.7, 'Saturated Fat': 2.13, 'Palmitic Acid (C16:0)': 2075, 'Stearic Acid (C18:0)': 49,
        'Monounsaturated Fat': 9.8, 'Oleic Acid (C18:1)': 9.07, 'Palmitoleic Acid (C16:1)': 0.7, 'Polyunsaturated Fat': 1.82,
        Phytosterols: 83, 'Beta-Sitosterol': 76, Campesterol: 5, Stigmasterol: 2, Phosphatidylcholine: 80,
        'Omega-3 Total': 0.11, ALA: 0.11, 'Omega-6 Total': 1.69, LA: 1.67
    },
    proteins_and_aminos: {
        'Total Protein': 2, Tryptophan: 0.025, Threonine: 0.073, Isoleucine: 0.084, Leucine: 0.143, Lysine: 0.132, Methionine: 0.038, Cystine: 0.027,
        Phenylalanine: 0.097, Tyrosine: 0.049, Valine: 0.107, Histidine: 0.049, Alanine: 0.109, Arginine: 0.088, 'Aspartic Acid': 0.236,
        'Glutamic Acid': 0.207, Glycine: 0.104, Proline: 0.098, Serine: 0.114
    },
    organic_acids: { 'Malic Acid': 60, 'Citric Acid': 30, 'Salicylic Acid': 0.5 },
    biogenic_amines: { Tyramine: 2 },
    nucleic_acids_and_purines: { 'Total Purines': 18, RNA: 30, DNA: 8 },
    vitamins: {
        'Vitamin A Total': 7, 'Alpha-Carotene': 24, 'Beta-Carotene': 62, 'Beta-Cryptoxanthin': 28, 'Lutein & Zeaxanthin': 271,
        'Vitamin B1 (Thiamine)': 0.067, 'Vitamin B2 (Riboflavin)': 0.13, 'Vitamin B3 (Niacin)': 1.74, 'Vitamin B5 (Pantothenic Acid)': 1.39,
        'Vitamin B6': 0.257, 'Vitamin B7 (Biotin)': 3.6, 'Vitamin B9 (Folate DFE)': 81, 'Vitamin C': 10, 'Vitamin E Total': 2.07,
        'Alpha-Tocopherol': 2.07, 'Gamma-Tocopherol': 0.32, 'Vitamin K1': 21, Choline: 14.2, Betaine: 0.7
    },
    minerals: {
        Calcium: 12, Iron: 0.55, Magnesium: 29, Phosphorus: 52, Potassium: 485, Sodium: 7, Zinc: 0.64, Copper: 0.19, Manganese: 0.142,
        Selenium: 0.4, Iodine: 2, Chromium: 1, Molybdenum: 2, Fluoride: 7, Boron: 1.4, Silicon: 1, Sulfur: 25, Chloride: 6,
        Lithium: 1, Vanadium: 0.1, Cobalt: 1, Strontium: 0.2, Nickel: 15, Germanium: 0.02, Rubidium: 200, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 40, 'Coenzyme Q10': 0.95, Spermidine: 0.5 },
    antinutrients: { 'Phytic Acid': 30, 'Oxalic Acid': 19, Tannins: 5, 'Trypsin Inhibitors': 0.1 },
    antioxidants: { 'Total Polyphenols': 100, Glutathione: 18, Lignans: 0.07 },
    contaminants: { Cadmium: 0.5, Lead: 0.2 },
    absorption: { 'Total Protein': 0.8, Iron: 0.08 }
};
