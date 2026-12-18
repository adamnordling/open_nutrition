import type { SparseFoodProfile } from '../../../types/food.ts';

export const sweetCorn: SparseFoodProfile = {
    id: 'sweet_corn',
    displayName: 'Sweet Corn (Raw Kernels)',
    aliases: ['sweet corn', 'corn', 'maize', 'corn kernels', 'majs'],
    insights: {
        family: 'Zea mays var. saccharata (Poaceae)',
        tags: ['Lutein', 'Fiber', 'Thiamine'],
        superpower: 'Whole-grain-like vegetable with lutein and zeaxanthin for eye health plus B vitamins.',
        nuance: 'Higher in sugar and starch than most vegetables; moderate FODMAP (sorbitol) in large portions.',
        prepTip: 'Cooking increases ferulic acid availability; eat with the whole kernel for the most fiber.'
    },
    general: { Calories: 86, Water: 76 },
    carbohydrates: {
        'Total Carbohydrates': 18.7, 'Soluble Fiber': 0.4, 'Insoluble Fiber': 1.9, 'Total Sugars': 6.3, Sucrose: 3.2, Glucose: 1.9,
        Fructose: 1.9, Starch: 5.7, 'Resistant Starch': 0.7
    },
    lipids: {
        'Total Fat': 1.35, 'Saturated Fat': 0.18, 'Monounsaturated Fat': 0.37, 'Polyunsaturated Fat': 0.6, 'Omega-3 Total': 0.02,
        ALA: 0.02, 'Omega-6 Total': 0.58, LA: 0.58, Phytosterols: 70, 'Beta-Sitosterol': 50, Campesterol: 10, Stigmasterol: 8
    },
    proteins_and_aminos: {
        'Total Protein': 3.27, Tryptophan: 0.023, Threonine: 0.129, Isoleucine: 0.129, Leucine: 0.348, Lysine: 0.137, Methionine: 0.067,
        Cystine: 0.026, Phenylalanine: 0.15, Tyrosine: 0.12, Valine: 0.185, Histidine: 0.089, Alanine: 0.295, Arginine: 0.131,
        'Aspartic Acid': 0.244, 'Glutamic Acid': 0.636, Glycine: 0.124, Proline: 0.292, Serine: 0.153
    },
    organic_acids: { 'Citric Acid': 100, 'Malic Acid': 150 },
    biogenic_amines: { Histamine: 0.3, Tyramine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 52 },
    vitamins: {
        'Vitamin A Total': 9, 'Beta-Carotene': 47, 'Beta-Cryptoxanthin': 115, 'Lutein & Zeaxanthin': 764, 'Vitamin B1 (Thiamine)': 0.155,
        'Vitamin B2 (Riboflavin)': 0.055, 'Vitamin B3 (Niacin)': 1.77, 'Vitamin B5 (Pantothenic Acid)': 0.717, 'Vitamin B6': 0.093,
        'Vitamin B7 (Biotin)': 6, 'Vitamin B9 (Folate DFE)': 42, 'Vitamin C': 6.8, 'Vitamin E Total': 0.07, 'Alpha-Tocopherol': 0.07,
        'Vitamin K1': 0.3, Choline: 23.6, Betaine: 0.5
    },
    minerals: {
        Calcium: 2, Iron: 0.52, Magnesium: 37, Phosphorus: 89, Potassium: 270, Sodium: 15, Zinc: 0.46, Copper: 0.054, Manganese: 0.163,
        Selenium: 0.6, Iodine: 1, Chromium: 1, Molybdenum: 5, Fluoride: 20, Boron: 0.3, Silicon: 5, Sulfur: 30, Chloride: 30,
        Lithium: 0.5, Vanadium: 0.3, Cobalt: 0.4, Strontium: 0.1, Nickel: 15, Germanium: 0.01, Rubidium: 60, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 20, 'Dietary Nitrate': 5 },
    antinutrients: { 'Phytic Acid': 250, 'Oxalic Acid': 10, Lectins: 2, Tannins: 5, 'Trypsin Inhibitors': 1 },
    antioxidants: { 'Total Polyphenols': 70, 'Total Flavonoids': 1, Quercetin: 0.1, 'Chlorogenic Acid': 1, Glutathione: 2 },
    contaminants: { Cadmium: 0.3, Lead: 0.3, 'Inorganic Arsenic': 0.3 },
    absorption: { 'Total Protein': 0.7, Iron: 0.05, Zinc: 0.2, 'Vitamin B3 (Niacin)': 0.3 }
};
