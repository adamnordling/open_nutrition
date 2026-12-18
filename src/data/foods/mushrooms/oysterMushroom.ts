import type { SparseFoodProfile } from '../../../types/food.ts';

export const oysterMushroom: SparseFoodProfile = {
    id: 'oyster_mushroom',
    displayName: 'Oyster Mushroom (Raw)',
    aliases: ['oyster mushroom', 'oyster mushrooms', 'pleurotus', 'ostronskivling'],
    insights: {
        family: 'Pleurotus ostreatus (Pleurotaceae, Fungus)',
        tags: ['Ergothioneine', 'Niacin', 'Beta-Glucan', 'Lovastatin'],
        superpower: 'Highest common dietary ergothioneine, plus good niacin, riboflavin and potassium.',
        nuance: 'Always cook; may cause rare allergic reactions in spore-exposed workers.',
        prepTip: 'Sauté hot and dry first so they brown instead of steaming.'
    },
    general: { Calories: 33, Water: 89.2 },
    carbohydrates: {
        'Total Carbohydrates': 6.1, 'Soluble Fiber': 0.6, 'Beta-Glucan': 0.4, 'Insoluble Fiber': 1.4, 'Total Sugars': 1.1, Glucose: 0.3,
        Trehalose: 0.5, 'Total Sugar Alcohols': 0.5, Mannitol: 0.5
    },
    lipids: {
        'Total Fat': 0.41, 'Saturated Fat': 0.06, 'Monounsaturated Fat': 0.01, 'Polyunsaturated Fat': 0.17, 'Omega-6 Total': 0.17,
        LA: 0.17, Phytosterols: 25
    },
    proteins_and_aminos: {
        'Total Protein': 3.31, Tryptophan: 0.05, Threonine: 0.15, Isoleucine: 0.13, Leucine: 0.2, Lysine: 0.16, Methionine: 0.05,
        Cystine: 0.03, Phenylalanine: 0.14, Tyrosine: 0.1, Valine: 0.17, Histidine: 0.08, Alanine: 0.2, Arginine: 0.2,
        'Aspartic Acid': 0.3, 'Glutamic Acid': 0.55, Glycine: 0.15, Proline: 0.12, Serine: 0.14
    },
    organic_acids: { 'Citric Acid': 30, 'Malic Acid': 50 },
    biogenic_amines: { Histamine: 1, Tyramine: 1 },
    nucleic_acids_and_purines: { 'Total Purines': 80 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.125, 'Vitamin B2 (Riboflavin)': 0.349, 'Vitamin B3 (Niacin)': 4.96,
        'Vitamin B5 (Pantothenic Acid)': 1.3, 'Vitamin B6': 0.11, 'Vitamin B7 (Biotin)': 13, 'Vitamin B9 (Folate DFE)': 38,
        'Vitamin C': 0, 'Vitamin D Total': 0.7, 'Vitamin D2 (Ergocalciferol)': 0.7, Choline: 48.7
    },
    minerals: {
        Calcium: 3, Iron: 1.33, Magnesium: 18, Phosphorus: 120, Potassium: 420, Sodium: 18, Zinc: 0.77, Copper: 0.244, Manganese: 0.114,
        Selenium: 2.6, Iodine: 3, Molybdenum: 2, Fluoride: 10, Boron: 0.2, Sulfur: 25, Chloride: 20, Rubidium: 80
    },
    cellular_bioactives: { Inositol: 15, Ergothioneine: 25, Spermidine: 9 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 10, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 100, 'Total Flavonoids': 1, Glutathione: 8 },
    contaminants: { Cadmium: 2, Lead: 1 },
    absorption: { 'Total Protein': 0.7, Iron: 0.1 }
};
