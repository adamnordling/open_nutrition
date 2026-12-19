import type { SparseFoodProfile } from '../../../types/food.ts';

export const goatCheese: SparseFoodProfile = {
    id: 'goat_cheese',
    displayName: 'Goat Cheese (Soft)',
    aliases: ['goat cheese', 'chevre', 'chèvre', 'goats cheese', 'getost', 'fresh goat cheese'],
    insights: {
        family: 'Goat-milk cheese',
        tags: ['Medium-Chain Fats', 'Calcium', 'Copper'],
        superpower:
            'Rich in medium-chain fatty acids (caproic, caprylic, capric) that are absorbed quickly, plus copper and riboflavin.',
        nuance: 'Lower in calcium and B12 than cow-milk cheeses; still contains lactose in fresh styles.',
        prepTip: 'Crumble over salads or bake; it is tangier when younger.'
    },
    general: {
        Calories: 364,
        Water: 45.5
    },
    carbohydrates: {
        'Total Carbohydrates': 0.1,
        'Total Sugars': 0.1,
        Lactose: 0.1
    },
    lipids: {
        'Total Fat': 29.8,
        'Saturated Fat': 20.6,
        'Butyric Acid (C4:0)': 596,
        'Caproic Acid (C6:0)': 954,
        'Caprylic Acid (C8:0)': 1073,
        'Capric Acid (C10:0)': 3427,
        'Lauric Acid (C12:0)': 1490,
        'Myristic Acid (C14:0)': 3427,
        'Pentadecanoic Acid (C15:0)': 298,
        'Palmitic Acid (C16:0)': 7301,
        'Stearic Acid (C18:0)': 2533,
        'Arachidic Acid (C20:0)': 60,
        'Monounsaturated Fat': 7.7,
        'Oleic Acid (C18:1)': 6.599,
        'Palmitoleic Acid (C16:1)': 0.405,
        'Vaccenic Acid (C18:1)': 0.551,
        'Polyunsaturated Fat': 0.8,
        'Conjugated Linoleic Acid (CLA)': 146,
        'Trans Fat': 1.19,
        Cholesterol: 79,
        Phosphatidylcholine: 18.5,
        Phosphatidylethanolamine: 18.5,
        Phosphatidylserine: 5.7,
        Sphingomyelin: 18.5,
        Plasmalogens: 3,
        'Omega-3 Total': 0.088,
        ALA: 0.088,
        'Omega-6 Total': 0.584,
        LA: 0.584
    },
    proteins_and_aminos: {
        'Total Protein': 21.6,
        Tryptophan: 0.302,
        Threonine: 0.972,
        Isoleucine: 1.296,
        Leucine: 2.16,
        Lysine: 1.728,
        Methionine: 0.562,
        Cystine: 0.194,
        Phenylalanine: 1.08,
        Tyrosine: 1.08,
        Valine: 1.49,
        Histidine: 0.605,
        Alanine: 0.756,
        Arginine: 0.799,
        'Aspartic Acid': 1.642,
        'Glutamic Acid': 4.536,
        Glycine: 0.454,
        Proline: 2.16,
        Serine: 1.21
    },
    organic_acids: {
        'Lactic Acid': 600,
        'Citric Acid': 300
    },
    biogenic_amines: {
        Histamine: 1,
        Tyramine: 1
    },
    nucleic_acids_and_purines: {
        'Total Purines': 8
    },
    vitamins: {
        'Vitamin A Total': 288,
        Retinol: 288,
        'Vitamin B1 (Thiamine)': 0.07,
        'Vitamin B2 (Riboflavin)': 0.66,
        'Vitamin B3 (Niacin)': 0.5,
        'Vitamin B5 (Pantothenic Acid)': 0.43,
        'Vitamin B6': 0.07,
        'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 2,
        'Vitamin B12': 0.2,
        'Vitamin D Total': 0.5,
        'Vitamin D3 (Cholecalciferol)': 0.5,
        'Vitamin E Total': 0.3,
        'Alpha-Tocopherol': 0.3,
        'Vitamin K1': 1.9,
        'Vitamin K2 (MK-4)': 5,
        Choline: 15
    },
    minerals: {
        Calcium: 298,
        Iron: 1.62,
        Magnesium: 29,
        Phosphorus: 375,
        Potassium: 158,
        Sodium: 515,
        Zinc: 2.52,
        Copper: 0.25,
        Manganese: 0.1,
        Selenium: 14,
        Iodine: 25,
        Fluoride: 3,
        Sulfur: 205,
        Chloride: 800
    },
    cellular_bioactives: {
        Spermidine: 3
    },
    absorption: { Calcium: 0.32 }
};
