import type { SparseFoodProfile } from '../../../types/food.ts';

export const yoghurt: SparseFoodProfile = {
    id: 'yoghurt',
    displayName: 'Plain Whole Yoghurt',
    aliases: ['yoghurt', 'yogurt', 'plain yoghurt', 'natural yoghurt', 'naturell yoghurt'],
    insights: {
        family: 'Fermented cow milk',
        tags: ['Probiotic', 'Calcium', 'B12'],
        superpower:
            'Live cultures partly pre-digest lactose, giving a calcium- and iodine-rich food that many lactose-sensitive people tolerate.',
        nuance: 'Flavored versions often carry large amounts of added sugar; heat-treated yoghurt has no live cultures.',
        prepTip: 'Choose "live cultures" on the label and plain varieties.'
    },
    general: {
        Calories: 61,
        Water: 88
    },
    carbohydrates: {
        'Total Carbohydrates': 4.7,
        'Total Sugars': 4,
        Lactose: 4
    },
    lipids: {
        'Total Fat': 3.3,
        'Saturated Fat': 2.1,
        'Butyric Acid (C4:0)': 106,
        'Caproic Acid (C6:0)': 66,
        'Caprylic Acid (C8:0)': 40,
        'Capric Acid (C10:0)': 86,
        'Lauric Acid (C12:0)': 99,
        'Myristic Acid (C14:0)': 353,
        'Pentadecanoic Acid (C15:0)': 36,
        'Palmitic Acid (C16:0)': 898,
        'Stearic Acid (C18:0)': 370,
        'Arachidic Acid (C20:0)': 5,
        'Monounsaturated Fat': 0.9,
        'Oleic Acid (C18:1)': 0.771,
        'Palmitoleic Acid (C16:1)': 0.045,
        'Vaccenic Acid (C18:1)': 0.061,
        'Polyunsaturated Fat': 0.1,
        'Conjugated Linoleic Acid (CLA)': 16,
        'Trans Fat': 0.13,
        Cholesterol: 13,
        Phosphatidylcholine: 2,
        Phosphatidylethanolamine: 2,
        Phosphatidylserine: 0.6,
        Sphingomyelin: 2,
        Plasmalogens: 0.3,
        'Omega-3 Total': 0.011,
        ALA: 0.011,
        'Omega-6 Total': 0.073,
        LA: 0.073
    },
    proteins_and_aminos: {
        'Total Protein': 3.5,
        Tryptophan: 0.049,
        Threonine: 0.158,
        Isoleucine: 0.21,
        Leucine: 0.35,
        Lysine: 0.28,
        Methionine: 0.091,
        Cystine: 0.032,
        Phenylalanine: 0.175,
        Tyrosine: 0.175,
        Valine: 0.242,
        Histidine: 0.098,
        Alanine: 0.123,
        Arginine: 0.13,
        'Aspartic Acid': 0.266,
        'Glutamic Acid': 0.735,
        Glycine: 0.074,
        Proline: 0.35,
        Serine: 0.196
    },
    organic_acids: {
        'Lactic Acid': 900,
        'Citric Acid': 150
    },
    nucleic_acids_and_purines: {
        'Total Purines': 2
    },
    vitamins: {
        'Vitamin A Total': 28,
        Retinol: 27,
        'Beta-Carotene': 10,
        'Vitamin B1 (Thiamine)': 0.04,
        'Vitamin B2 (Riboflavin)': 0.14,
        'Vitamin B3 (Niacin)': 0.1,
        'Vitamin B5 (Pantothenic Acid)': 0.59,
        'Vitamin B6': 0.06,
        'Vitamin B7 (Biotin)': 3.5,
        'Vitamin B9 (Folate DFE)': 7,
        'Vitamin B12': 0.37,
        'Vitamin D Total': 0.1,
        'Vitamin D3 (Cholecalciferol)': 0.1,
        'Vitamin E Total': 0.06,
        'Alpha-Tocopherol': 0.06,
        'Vitamin K1': 0.2,
        'Vitamin K2 (MK-4)': 0.5,
        Choline: 15
    },
    minerals: {
        Calcium: 121,
        Iron: 0.05,
        Magnesium: 12,
        Phosphorus: 95,
        Potassium: 155,
        Sodium: 46,
        Zinc: 0.59,
        Copper: 0.01,
        Manganese: 0.01,
        Selenium: 2.2,
        Iodine: 20,
        Fluoride: 3,
        Sulfur: 33,
        Chloride: 100
    },
    cellular_bioactives: {
        Carnitine: 3
    },
    absorption: { Calcium: 0.32 }
};
