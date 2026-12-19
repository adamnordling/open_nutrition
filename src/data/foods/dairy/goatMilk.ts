import type { SparseFoodProfile } from '../../../types/food.ts';

export const goatMilk: SparseFoodProfile = {
    id: 'goat_milk',
    displayName: 'Goat Milk (Whole)',
    aliases: ['goat milk', 'goats milk', 'getmjölk'],
    insights: {
        family: 'Goat milk (Capra hircus)',
        tags: ['Calcium', 'Medium-Chain Fats', 'Low B12'],
        superpower:
            'Richer than cow milk in calcium, potassium and medium-chain fats; smaller fat globules and a softer curd.',
        nuance: 'Still contains lactose and similar caseins; very low in folate and B12 unless supplemented.',
        prepTip: 'Often easier to digest than cow milk for some, but not safe for cow-milk protein allergy.'
    },
    general: {
        Calories: 69,
        Water: 87
    },
    carbohydrates: {
        'Total Carbohydrates': 4.5,
        'Total Sugars': 4.5,
        Lactose: 4.5
    },
    lipids: {
        'Total Fat': 4.1,
        'Saturated Fat': 2.7,
        'Butyric Acid (C4:0)': 82,
        'Caproic Acid (C6:0)': 131,
        'Caprylic Acid (C8:0)': 148,
        'Capric Acid (C10:0)': 471,
        'Lauric Acid (C12:0)': 205,
        'Myristic Acid (C14:0)': 471,
        'Pentadecanoic Acid (C15:0)': 41,
        'Palmitic Acid (C16:0)': 1004,
        'Stearic Acid (C18:0)': 348,
        'Arachidic Acid (C20:0)': 8,
        'Monounsaturated Fat': 1.1,
        'Oleic Acid (C18:1)': 0.943,
        'Palmitoleic Acid (C16:1)': 0.056,
        'Vaccenic Acid (C18:1)': 0.076,
        'Polyunsaturated Fat': 0.15,
        'Conjugated Linoleic Acid (CLA)': 20,
        'Trans Fat': 0.16,
        Cholesterol: 11,
        Phosphatidylcholine: 2.5,
        Phosphatidylethanolamine: 2.5,
        Phosphatidylserine: 0.8,
        Sphingomyelin: 2.5,
        Plasmalogens: 0.4,
        'Omega-3 Total': 0.017,
        ALA: 0.017,
        'Omega-6 Total': 0.11,
        LA: 0.11
    },
    proteins_and_aminos: {
        'Total Protein': 3.6,
        Tryptophan: 0.05,
        Threonine: 0.162,
        Isoleucine: 0.216,
        Leucine: 0.36,
        Lysine: 0.288,
        Methionine: 0.094,
        Cystine: 0.032,
        Phenylalanine: 0.18,
        Tyrosine: 0.18,
        Valine: 0.248,
        Histidine: 0.101,
        Alanine: 0.126,
        Arginine: 0.133,
        'Aspartic Acid': 0.274,
        'Glutamic Acid': 0.756,
        Glycine: 0.076,
        Proline: 0.36,
        Serine: 0.202
    },
    organic_acids: {
        'Citric Acid': 160
    },
    nucleic_acids_and_purines: {
        'Total Purines': 1
    },
    vitamins: {
        'Vitamin A Total': 57,
        Retinol: 57,
        'Vitamin B1 (Thiamine)': 0.048,
        'Vitamin B2 (Riboflavin)': 0.138,
        'Vitamin B3 (Niacin)': 0.28,
        'Vitamin B5 (Pantothenic Acid)': 0.31,
        'Vitamin B6': 0.046,
        'Vitamin B7 (Biotin)': 1.5,
        'Vitamin B9 (Folate DFE)': 1,
        'Vitamin B12': 0.07,
        'Vitamin D Total': 0.1,
        'Vitamin D3 (Cholecalciferol)': 0.1,
        'Vitamin E Total': 0.07,
        'Alpha-Tocopherol': 0.07,
        'Vitamin K1': 0.3,
        'Vitamin K2 (MK-4)': 0.5,
        Choline: 15
    },
    minerals: {
        Calcium: 134,
        Iron: 0.05,
        Magnesium: 14,
        Phosphorus: 111,
        Potassium: 204,
        Sodium: 50,
        Zinc: 0.3,
        Copper: 0.05,
        Manganese: 0.02,
        Selenium: 1.4,
        Iodine: 15,
        Fluoride: 3,
        Sulfur: 34,
        Chloride: 150
    },
    cellular_bioactives: {
        Carnitine: 4
    },
    absorption: { Calcium: 0.32 }
};
