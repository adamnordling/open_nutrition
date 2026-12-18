import type { SparseFoodProfile } from '../../../types/food.ts';

export const lionsMane: SparseFoodProfile = {
    id: 'lions_mane',
    displayName: "Lion's Mane Mushroom (Raw)",
    aliases: ['lion mane', 'lions mane', "lion's mane", 'hericium', 'pom pom mushroom', 'igelkottssvamp'],
    insights: {
        family: 'Hericium erinaceus (Hericiaceae, Fungus)',
        tags: ['Hericenones', 'Nerve Growth Factor', 'Cognition'],
        superpower: 'Source of hericenones (fruiting body) that raised nerve growth factor in laboratory studies; seafood-like texture.',
        nuance: 'Cognitive claims rest on small human trials. Erinacines are found mostly in the mycelium, not the fruiting body.',
        prepTip: 'Sear in butter until golden; it crisps like crab cake.'
    },
    general: { Calories: 35, Water: 89 },
    carbohydrates: {
        'Total Carbohydrates': 7.5, 'Soluble Fiber': 0.8, 'Beta-Glucan': 0.5, 'Insoluble Fiber': 2.2, 'Total Sugars': 1, Trehalose: 0.5,
        'Total Sugar Alcohols': 0.5, Mannitol: 0.5
    },
    lipids: {
        'Total Fat': 0.3, 'Saturated Fat': 0.05, 'Monounsaturated Fat': 0.03, 'Polyunsaturated Fat': 0.15, 'Omega-6 Total': 0.15,
        LA: 0.15, Phytosterols: 20
    },
    proteins_and_aminos: {
        'Total Protein': 2.5, Tryptophan: 0.04, Threonine: 0.12, Isoleucine: 0.1, Leucine: 0.17, Lysine: 0.13, Methionine: 0.04,
        Cystine: 0.02, Phenylalanine: 0.1, Tyrosine: 0.08, Valine: 0.13, Histidine: 0.06, Alanine: 0.15, Arginine: 0.15,
        'Aspartic Acid': 0.22, 'Glutamic Acid': 0.4, Glycine: 0.1, Proline: 0.08, Serine: 0.1
    },
    organic_acids: { 'Citric Acid': 30, 'Malic Acid': 50 },
    biogenic_amines: { Histamine: 1, Tyramine: 1 },
    nucleic_acids_and_purines: { 'Total Purines': 70 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.07, 'Vitamin B2 (Riboflavin)': 0.2, 'Vitamin B3 (Niacin)': 4, 'Vitamin B5 (Pantothenic Acid)': 1,
        'Vitamin B6': 0.1, 'Vitamin B7 (Biotin)': 10, 'Vitamin B9 (Folate DFE)': 20, 'Vitamin D Total': 0, Choline: 30
    },
    minerals: {
        Calcium: 3, Iron: 0.5, Magnesium: 14, Phosphorus: 90, Potassium: 400, Sodium: 5, Zinc: 0.9, Copper: 0.3, Manganese: 0.1,
        Selenium: 5, Iodine: 3, Molybdenum: 2, Fluoride: 10, Boron: 0.2, Sulfur: 25, Chloride: 20, Rubidium: 80
    },
    cellular_bioactives: { Inositol: 15, Ergothioneine: 4, Spermidine: 9 },
    myconutrients_and_adaptogens: { 'Hericenones & Erinacines': 5 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 10, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 100, 'Total Flavonoids': 1, Glutathione: 6 },
    contaminants: { Cadmium: 1, Lead: 1 },
    absorption: { 'Total Protein': 0.7, Iron: 0.1 }
};
