import type { SparseFoodProfile } from '../../../types/food.ts';

export const wholeMilk: SparseFoodProfile = {
    id: 'whole_milk',
    displayName: 'Whole Milk (3.5% Fat)',
    aliases: ['whole milk', 'milk', 'cow milk', 'mjölk', 'standardmjölk'],
    insights: {
        family: 'Cow milk (Bos taurus)',
        tags: ['Calcium', 'B12', 'Riboflavin', 'Complete Protein'],
        superpower:
            'A balanced source of calcium, phosphorus, iodine, riboflavin and vitamin B12 with complete casein and whey protein.',
        nuance: 'Contains lactose; lactase persistence varies. Naturally low in vitamin D unless fortified.',
        prepTip: 'Keep in opaque packaging: light destroys riboflavin.'
    },
    general: {
        Calories: 61,
        Water: 88.1
    },
    carbohydrates: {
        'Total Carbohydrates': 4.8,
        'Total Sugars': 4.8,
        Lactose: 4.8
    },
    lipids: {
        'Total Fat': 3.5,
        'Saturated Fat': 2.2,
        'Butyric Acid (C4:0)': 112,
        'Caproic Acid (C6:0)': 70,
        'Caprylic Acid (C8:0)': 42,
        'Capric Acid (C10:0)': 91,
        'Lauric Acid (C12:0)': 105,
        'Myristic Acid (C14:0)': 375,
        'Pentadecanoic Acid (C15:0)': 39,
        'Palmitic Acid (C16:0)': 952,
        'Stearic Acid (C18:0)': 392,
        'Arachidic Acid (C20:0)': 6,
        'Monounsaturated Fat': 0.9,
        'Oleic Acid (C18:1)': 0.771,
        'Palmitoleic Acid (C16:1)': 0.048,
        'Vaccenic Acid (C18:1)': 0.065,
        'Polyunsaturated Fat': 0.15,
        'Conjugated Linoleic Acid (CLA)': 17,
        'Trans Fat': 0.14,
        Cholesterol: 12,
        Phosphatidylcholine: 2.2,
        Phosphatidylethanolamine: 2.2,
        Phosphatidylserine: 0.7,
        Sphingomyelin: 2.2,
        Plasmalogens: 0.4,
        'Omega-3 Total': 0.017,
        ALA: 0.017,
        'Omega-6 Total': 0.11,
        LA: 0.11
    },
    proteins_and_aminos: {
        'Total Protein': 3.2,
        Tryptophan: 0.045,
        Threonine: 0.144,
        Isoleucine: 0.192,
        Leucine: 0.32,
        Lysine: 0.256,
        Methionine: 0.083,
        Cystine: 0.029,
        Phenylalanine: 0.16,
        Tyrosine: 0.16,
        Valine: 0.221,
        Histidine: 0.09,
        Alanine: 0.112,
        Arginine: 0.118,
        'Aspartic Acid': 0.243,
        'Glutamic Acid': 0.672,
        Glycine: 0.067,
        Proline: 0.32,
        Serine: 0.179
    },
    organic_acids: {
        'Citric Acid': 160
    },
    nucleic_acids_and_purines: {
        'Total Purines': 1
    },
    vitamins: {
        'Vitamin A Total': 48,
        Retinol: 46,
        'Beta-Carotene': 20,
        'Vitamin B1 (Thiamine)': 0.046,
        'Vitamin B2 (Riboflavin)': 0.169,
        'Vitamin B3 (Niacin)': 0.09,
        'Vitamin B5 (Pantothenic Acid)': 0.37,
        'Vitamin B6': 0.036,
        'Vitamin B7 (Biotin)': 3.5,
        'Vitamin B9 (Folate DFE)': 5,
        'Vitamin B12': 0.45,
        'Vitamin D Total': 0.1,
        'Vitamin D3 (Cholecalciferol)': 0.1,
        'Vitamin E Total': 0.07,
        'Alpha-Tocopherol': 0.07,
        'Vitamin K1': 0.3,
        'Vitamin K2 (MK-4)': 0.5,
        Choline: 16,
        Betaine: 0.6
    },
    minerals: {
        Calcium: 120,
        Iron: 0.03,
        Magnesium: 11,
        Phosphorus: 93,
        Potassium: 150,
        Sodium: 43,
        Zinc: 0.4,
        Copper: 0.01,
        Manganese: 0.003,
        Selenium: 3.7,
        Iodine: 15,
        Fluoride: 3,
        Sulfur: 30,
        Chloride: 100
    },
    cellular_bioactives: {
        Carnitine: 3,
        'Nicotinamide Riboside (NR)': 0.1
    },
    absorption: { Calcium: 0.32 }
};
