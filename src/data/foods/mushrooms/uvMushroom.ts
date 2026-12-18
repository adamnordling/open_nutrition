import type { SparseFoodProfile } from '../../../types/food.ts';

export const uvMushroom: SparseFoodProfile = {
    id: 'uv_mushroom',
    displayName: 'UV-Exposed White Mushroom (Raw)',
    aliases: ['uv mushroom', 'uv-exposed mushroom', 'vitamin d mushroom', 'vitamin d mushrooms'],
    insights: {
        family: 'Agaricus bisporus (Agaricaceae, Fungus)',
        tags: ['Vitamin D2', 'Plant-Based D', 'B-Vitamins'],
        superpower: 'The best plant-based vitamin D source: UV light converts ergosterol into about 10 mcg of D2 per 100 g.',
        nuance: 'D2 raises blood 25(OH)D less efficiently than D3; D2 content drops with long storage.',
        prepTip: 'Place sliced mushrooms gills-up in midday sun for 15–60 minutes, then cook or store briefly.'
    },
    general: { Calories: 22, Water: 92.4 },
    carbohydrates: {
        'Total Carbohydrates': 3.3, 'Soluble Fiber': 0.3, 'Insoluble Fiber': 0.7, 'Total Sugars': 2, Glucose: 0.3, Fructose: 0.1, Mannitol: 0.9
    },
    lipids: {
        'Total Fat': 0.34, 'Saturated Fat': 0.05, 'Monounsaturated Fat': 0.005, 'Polyunsaturated Fat': 0.156, 'Omega-6 Total': 0.156,
        LA: 0.156, Phytosterols: 60
    },
    proteins_and_aminos: {
        'Total Protein': 3.09, Tryptophan: 0.054, Threonine: 0.134, Isoleucine: 0.1, Leucine: 0.168, Lysine: 0.127, Methionine: 0.03,
        Cystine: 0.015, Phenylalanine: 0.115, Tyrosine: 0.062, Valine: 0.115, Histidine: 0.069, Alanine: 0.177, Arginine: 0.133,
        'Aspartic Acid': 0.2, 'Glutamic Acid': 0.5, Glycine: 0.1, Proline: 0.1, Serine: 0.12
    },
    organic_acids: { 'Citric Acid': 20, 'Malic Acid': 30 },
    biogenic_amines: { Histamine: 1, Tyramine: 1 },
    nucleic_acids_and_purines: { 'Total Purines': 58 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.081, 'Vitamin B2 (Riboflavin)': 0.402, 'Vitamin B3 (Niacin)': 3.607,
        'Vitamin B5 (Pantothenic Acid)': 1.497, 'Vitamin B6': 0.104, 'Vitamin B7 (Biotin)': 16, 'Vitamin B9 (Folate DFE)': 17,
        'Vitamin C': 2.1, 'Vitamin D Total': 10, 'Vitamin D2 (Ergocalciferol)': 10, Choline: 17.3
    },
    minerals: {
        Calcium: 3, Iron: 0.5, Magnesium: 9, Phosphorus: 86, Potassium: 318, Sodium: 5, Zinc: 0.52, Copper: 0.318, Manganese: 0.047,
        Selenium: 9.3, Iodine: 3, Molybdenum: 2, Fluoride: 10, Boron: 0.2, Sulfur: 15, Chloride: 20, Rubidium: 80
    },
    cellular_bioactives: { Inositol: 15, Ergothioneine: 3, Spermidine: 9 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 10, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 100, 'Total Flavonoids': 1, Glutathione: 10 },
    contaminants: { Cadmium: 3, Lead: 1 },
    absorption: { 'Total Protein': 0.7, Iron: 0.1 }
};
