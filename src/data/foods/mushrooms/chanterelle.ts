import type { SparseFoodProfile } from '../../../types/food.ts';

export const chanterelle: SparseFoodProfile = {
    id: 'chanterelle',
    displayName: 'Chanterelle (Raw)',
    aliases: ['chanterelle', 'chanterelles', 'cantharellus', 'kantarell', 'kantareller'],
    insights: {
        family: 'Cantharellus cibarius (Cantharellaceae, Fungus)',
        tags: ['Vitamin D2', 'Potassium', 'Copper', 'Low Calorie'],
        superpower: 'Wild-grown mushroom with naturally high vitamin D2, potassium and copper.',
        nuance: 'Wild-foraged; mistaken for look-alikes can be poisonous. Wild fungi can accumulate cadmium and cesium.',
        prepTip: 'Dry-sauté first to cook off water, then add butter; avoid washing in water.'
    },
    general: { Calories: 32, Water: 90.9 },
    carbohydrates: {
        'Total Carbohydrates': 6.9, 'Soluble Fiber': 0.8, 'Insoluble Fiber': 4.4, 'Total Sugars': 1, Trehalose: 0.6, 'Total Sugar Alcohols': 0.3,
        Mannitol: 0.3
    },
    lipids: {
        'Total Fat': 0.53, 'Saturated Fat': 0.07, 'Monounsaturated Fat': 0.06, 'Polyunsaturated Fat': 0.22, 'Omega-6 Total': 0.22,
        LA: 0.22, Phytosterols: 20
    },
    proteins_and_aminos: {
        'Total Protein': 1.49, Tryptophan: 0.02, Threonine: 0.07, Isoleucine: 0.06, Leucine: 0.1, Lysine: 0.08, Methionine: 0.02,
        Cystine: 0.01, Phenylalanine: 0.06, Tyrosine: 0.05, Valine: 0.07, Histidine: 0.03, Alanine: 0.09, Arginine: 0.09,
        'Aspartic Acid': 0.13, 'Glutamic Acid': 0.22, Glycine: 0.06, Proline: 0.05, Serine: 0.06
    },
    organic_acids: { 'Citric Acid': 30, 'Malic Acid': 50 },
    biogenic_amines: { Histamine: 1, Tyramine: 1 },
    nucleic_acids_and_purines: { 'Total Purines': 60 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.015, 'Vitamin B2 (Riboflavin)': 0.21, 'Vitamin B3 (Niacin)': 4.08, 'Vitamin B5 (Pantothenic Acid)': 1.1,
        'Vitamin B6': 0.044, 'Vitamin B7 (Biotin)': 10, 'Vitamin B9 (Folate DFE)': 2, 'Vitamin C': 0.2, 'Vitamin D Total': 5,
        'Vitamin D2 (Ergocalciferol)': 5, Choline: 30
    },
    minerals: {
        Calcium: 15, Iron: 3.47, Magnesium: 13, Phosphorus: 44, Potassium: 506, Sodium: 9, Zinc: 0.71, Copper: 0.353, Manganese: 0.29,
        Selenium: 2.2, Iodine: 3, Molybdenum: 2, Fluoride: 10, Boron: 0.2, Sulfur: 20, Chloride: 20, Rubidium: 200
    },
    cellular_bioactives: { Inositol: 15, Ergothioneine: 3, Spermidine: 9 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 10, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 90, 'Total Flavonoids': 1, Glutathione: 5 },
    contaminants: { Cadmium: 8, Lead: 2, Mercury: 3 },
    absorption: { 'Total Protein': 0.7, Iron: 0.1 }
};
