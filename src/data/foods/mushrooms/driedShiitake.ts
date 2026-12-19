import type { SparseFoodProfile } from '../../../types/food.ts';

export const driedShiitake: SparseFoodProfile = {
    id: 'dried_shiitake',
    displayName: 'Dried Shiitake Mushroom',
    aliases: ['dried shiitake', 'shiitake dried', 'torkad shiitake'],
    insights: {
        family: 'Lentinula edodes (Omphalotaceae, Fungus)',
        tags: ['Concentrated', 'Vitamin D2', 'Beta-Glucan', 'Copper'],
        superpower:
            'Water removal concentrates minerals, B-vitamins, ergothioneine and fiber roughly tenfold; sun-drying boosts vitamin D2.',
        nuance: 'Typical servings are 5-10 g dry; high purine and mannitol density per gram.',
        prepTip:
            'Soak in warm water for 30 minutes and use the soaking liquid, which holds much of the flavor and nutrients.'
    },
    general: { Calories: 296, Water: 9.5 },
    carbohydrates: {
        'Total Carbohydrates': 75.4,
        'Soluble Fiber': 5,
        'Beta-Glucan': 4,
        'Insoluble Fiber': 6.5,
        'Total Sugars': 2.1,
        Glucose: 1,
        Trehalose: 15,
        'Total Sugar Alcohols': 10,
        Mannitol: 10
    },
    lipids: {
        'Total Fat': 0.99,
        'Saturated Fat': 0.22,
        'Monounsaturated Fat': 0.11,
        'Polyunsaturated Fat': 0.43,
        'Omega-6 Total': 0.43,
        LA: 0.43,
        Phytosterols: 150
    },
    proteins_and_aminos: {
        'Total Protein': 9.58,
        Tryptophan: 0.13,
        Threonine: 0.43,
        Isoleucine: 0.38,
        Leucine: 0.64,
        Lysine: 0.43,
        Methionine: 0.13,
        Cystine: 0.09,
        Phenylalanine: 0.38,
        Tyrosine: 0.3,
        Valine: 0.47,
        Histidine: 0.21,
        Alanine: 0.6,
        Arginine: 0.6,
        'Aspartic Acid': 0.85,
        'Glutamic Acid': 1.7,
        Glycine: 0.43,
        Proline: 0.34,
        Serine: 0.38
    },
    organic_acids: { 'Citric Acid': 300, 'Malic Acid': 400 },
    biogenic_amines: { Histamine: 6, Tyramine: 6 },
    nucleic_acids_and_purines: { 'Total Purines': 500, RNA: 1000, DNA: 100 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.3,
        'Vitamin B2 (Riboflavin)': 1.27,
        'Vitamin B3 (Niacin)': 14.1,
        'Vitamin B5 (Pantothenic Acid)': 21.9,
        'Vitamin B6': 0.96,
        'Vitamin B7 (Biotin)': 50,
        'Vitamin B9 (Folate DFE)': 163,
        'Vitamin D Total': 3.9,
        'Vitamin D2 (Ergocalciferol)': 3.9,
        Choline: 100
    },
    minerals: {
        Calcium: 11,
        Iron: 1.72,
        Magnesium: 132,
        Phosphorus: 294,
        Potassium: 1534,
        Sodium: 13,
        Zinc: 7.66,
        Copper: 5.16,
        Manganese: 1.18,
        Selenium: 46,
        Iodine: 15,
        Molybdenum: 10,
        Fluoride: 50,
        Boron: 1,
        Sulfur: 150,
        Chloride: 100,
        Rubidium: 500,
        Germanium: 2
    },
    cellular_bioactives: { Inositol: 80, Ergothioneine: 100, Spermidine: 60 },
    antinutrients: { 'Phytic Acid': 100, 'Oxalic Acid': 50, Lectins: 2 },
    antioxidants: { 'Total Polyphenols': 600, 'Total Flavonoids': 5, Glutathione: 40 },
    contaminants: { Cadmium: 25, Lead: 5 },
    absorption: { 'Total Protein': 0.7, Iron: 0.1 }
};
