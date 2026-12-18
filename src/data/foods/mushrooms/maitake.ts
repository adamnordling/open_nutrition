import type { SparseFoodProfile } from '../../../types/food.ts';

export const maitake: SparseFoodProfile = {
    id: 'maitake',
    displayName: 'Maitake Mushroom (Raw)',
    aliases: ['maitake', 'hen of the woods', 'grifola', 'sheepshead mushroom'],
    insights: {
        family: 'Grifola frondosa (Meripilaceae, Fungus)',
        tags: ['Vitamin D2', 'Beta-Glucan', 'Potassium'],
        superpower: 'Among the richest natural vitamin D2 sources, even without UV treatment, plus the beta-glucan D-fraction.',
        nuance: 'Studied for blood-sugar effects; may add to glucose-lowering medication.',
        prepTip: 'Roast or sauté until crisp-edged; the frilly texture suits high heat.'
    },
    general: { Calories: 31, Water: 90.5 },
    carbohydrates: {
        'Total Carbohydrates': 6.97, 'Soluble Fiber': 0.6, 'Beta-Glucan': 0.4, 'Insoluble Fiber': 2, 'Total Sugars': 0.5, Trehalose: 0.3,
        'Total Sugar Alcohols': 0.5, Mannitol: 0.5
    },
    lipids: {
        'Total Fat': 0.19, 'Saturated Fat': 0.03, 'Monounsaturated Fat': 0.02, 'Polyunsaturated Fat': 0.1, 'Omega-6 Total': 0.1,
        LA: 0.1, Phytosterols: 20
    },
    proteins_and_aminos: {
        'Total Protein': 1.94, Tryptophan: 0.03, Threonine: 0.09, Isoleucine: 0.08, Leucine: 0.13, Lysine: 0.1, Methionine: 0.03,
        Cystine: 0.02, Phenylalanine: 0.08, Tyrosine: 0.06, Valine: 0.1, Histidine: 0.05, Alanine: 0.12, Arginine: 0.12,
        'Aspartic Acid': 0.17, 'Glutamic Acid': 0.3, Glycine: 0.08, Proline: 0.07, Serine: 0.08
    },
    organic_acids: { 'Citric Acid': 30, 'Malic Acid': 50 },
    biogenic_amines: { Histamine: 1, Tyramine: 1 },
    nucleic_acids_and_purines: { 'Total Purines': 60 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.1, 'Vitamin B2 (Riboflavin)': 0.2, 'Vitamin B3 (Niacin)': 6.6, 'Vitamin B5 (Pantothenic Acid)': 0.6,
        'Vitamin B6': 0.1, 'Vitamin B7 (Biotin)': 10, 'Vitamin B9 (Folate DFE)': 20, 'Vitamin D Total': 28, 'Vitamin D2 (Ergocalciferol)': 28,
        Choline: 30
    },
    minerals: {
        Calcium: 1, Iron: 0.3, Magnesium: 10, Phosphorus: 70, Potassium: 204, Sodium: 1, Zinc: 0.7, Copper: 0.25, Manganese: 0.1,
        Selenium: 3, Iodine: 3, Molybdenum: 2, Fluoride: 10, Boron: 0.2, Sulfur: 20, Chloride: 20, Rubidium: 60
    },
    cellular_bioactives: { Inositol: 15, Ergothioneine: 7, Spermidine: 9 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 10, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 90, 'Total Flavonoids': 1, Glutathione: 6 },
    contaminants: { Cadmium: 2, Lead: 1 },
    absorption: { 'Total Protein': 0.7, Iron: 0.1 }
};
