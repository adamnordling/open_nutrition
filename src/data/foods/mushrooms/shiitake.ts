import type { SparseFoodProfile } from '../../../types/food.ts';

export const shiitake: SparseFoodProfile = {
    id: 'shiitake',
    displayName: 'Shiitake Mushroom (Raw)',
    aliases: ['shiitake', 'shiitake mushroom', 'shiitakesvamp'],
    insights: {
        family: 'Lentinula edodes (Omphalotaceae, Fungus)',
        tags: ['Copper', 'B-Vitamins', 'Ergothioneine', 'Beta-Glucan'],
        superpower: 'Outstanding copper and pantothenic acid, with the immune-active beta-glucan lentinan and ergothioneine.',
        nuance: 'Eaten raw or undercooked it can cause shiitake dermatitis in some people; cook thoroughly.',
        prepTip: 'Sun-dry gills-up for vitamin D2; remove the tough stems and use them in stock.'
    },
    general: { Calories: 34, Water: 89.7 },
    carbohydrates: {
        'Total Carbohydrates': 6.8, 'Soluble Fiber': 0.6, 'Beta-Glucan': 0.5, 'Insoluble Fiber': 1.9, 'Total Sugars': 2.4, Glucose: 0.9,
        Trehalose: 1.2, 'Total Sugar Alcohols': 0.4, Mannitol: 0.4
    },
    lipids: {
        'Total Fat': 0.49, 'Saturated Fat': 0.08, 'Monounsaturated Fat': 0.04, 'Polyunsaturated Fat': 0.19, 'Omega-6 Total': 0.19,
        LA: 0.19, Phytosterols: 20
    },
    proteins_and_aminos: {
        'Total Protein': 2.24, Tryptophan: 0.03, Threonine: 0.1, Isoleucine: 0.09, Leucine: 0.15, Lysine: 0.1, Methionine: 0.03,
        Cystine: 0.02, Phenylalanine: 0.09, Tyrosine: 0.07, Valine: 0.11, Histidine: 0.05, Alanine: 0.14, Arginine: 0.14,
        'Aspartic Acid': 0.2, 'Glutamic Acid': 0.4, Glycine: 0.1, Proline: 0.08, Serine: 0.09
    },
    organic_acids: { 'Citric Acid': 40, 'Malic Acid': 60 },
    biogenic_amines: { Histamine: 1, Tyramine: 1 },
    nucleic_acids_and_purines: { 'Total Purines': 100, RNA: 200, DNA: 20 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.015, 'Vitamin B2 (Riboflavin)': 0.217, 'Vitamin B3 (Niacin)': 3.877,
        'Vitamin B5 (Pantothenic Acid)': 1.5, 'Vitamin B6': 0.293, 'Vitamin B7 (Biotin)': 12, 'Vitamin B9 (Folate DFE)': 13,
        'Vitamin D Total': 0.4, 'Vitamin D2 (Ergocalciferol)': 0.4, Choline: 49
    },
    minerals: {
        Calcium: 2, Iron: 0.41, Magnesium: 20, Phosphorus: 29, Potassium: 304, Sodium: 9, Zinc: 1.03, Copper: 0.896, Manganese: 0.23,
        Selenium: 5.7, Iodine: 3, Molybdenum: 2, Fluoride: 10, Boron: 0.2, Sulfur: 25, Chloride: 20, Rubidium: 100, Germanium: 0.3
    },
    cellular_bioactives: { Inositol: 15, Ergothioneine: 13, Spermidine: 9 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 10, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 120, 'Total Flavonoids': 1, Glutathione: 10 },
    contaminants: { Cadmium: 4, Lead: 1 },
    absorption: { 'Total Protein': 0.7, Iron: 0.1 }
};
