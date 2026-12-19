import type { SparseFoodProfile } from '../../../types/food.ts';

export const edam: SparseFoodProfile = {
    id: 'edam',
    displayName: 'Edam',
    aliases: ['edam', 'edam cheese', 'edamerost'],
    insights: {
        family: 'Semi-hard cow-milk cheese',
        tags: ['Vitamin K2', 'Calcium', 'Protein'],
        superpower:
            'A lower-fat cousin of Gouda with solid calcium, B12 and vitamin K2 (MK-9, about 30 mcg per 100 g).',
        nuance: 'High in sodium; Edam is stored wax-coated, so check the rind is not eaten.',
        prepTip: 'Good for sandwiches and snacks; keep wrapped to avoid drying.'
    },
    general: {
        Calories: 357,
        Water: 41.4
    },
    carbohydrates: {
        'Total Carbohydrates': 1.4,
        'Total Sugars': 0.5,
        Lactose: 0.5
    },
    lipids: {
        'Total Fat': 27.8,
        'Saturated Fat': 17.6,
        'Butyric Acid (C4:0)': 890,
        'Caproic Acid (C6:0)': 556,
        'Caprylic Acid (C8:0)': 334,
        'Capric Acid (C10:0)': 723,
        'Lauric Acid (C12:0)': 834,
        'Myristic Acid (C14:0)': 2975,
        'Pentadecanoic Acid (C15:0)': 306,
        'Palmitic Acid (C16:0)': 7562,
        'Stearic Acid (C18:0)': 3114,
        'Arachidic Acid (C20:0)': 44,
        'Monounsaturated Fat': 8.1,
        'Oleic Acid (C18:1)': 6.942,
        'Palmitoleic Acid (C16:1)': 0.378,
        'Vaccenic Acid (C18:1)': 0.514,
        'Polyunsaturated Fat': 0.7,
        'Conjugated Linoleic Acid (CLA)': 136,
        'Trans Fat': 1.11,
        Cholesterol: 89,
        Phosphatidylcholine: 17.2,
        Phosphatidylethanolamine: 17.2,
        Phosphatidylserine: 5.3,
        Sphingomyelin: 17.2,
        Plasmalogens: 2.8,
        'Omega-3 Total': 0.077,
        ALA: 0.077,
        'Omega-6 Total': 0.511,
        LA: 0.511
    },
    proteins_and_aminos: {
        'Total Protein': 25,
        Tryptophan: 0.35,
        Threonine: 1.125,
        Isoleucine: 1.5,
        Leucine: 2.5,
        Lysine: 2,
        Methionine: 0.65,
        Cystine: 0.225,
        Phenylalanine: 1.25,
        Tyrosine: 1.25,
        Valine: 1.725,
        Histidine: 0.7,
        Alanine: 0.875,
        Arginine: 0.925,
        'Aspartic Acid': 1.9,
        'Glutamic Acid': 5.25,
        Glycine: 0.525,
        Proline: 2.5,
        Serine: 1.4
    },
    organic_acids: {
        'Lactic Acid': 800,
        'Citric Acid': 300
    },
    biogenic_amines: {
        Histamine: 1.5,
        Tyramine: 3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 9
    },
    vitamins: {
        'Vitamin A Total': 256,
        Retinol: 243,
        'Beta-Carotene': 150,
        'Vitamin B1 (Thiamine)': 0.04,
        'Vitamin B2 (Riboflavin)': 0.39,
        'Vitamin B3 (Niacin)': 0.08,
        'Vitamin B5 (Pantothenic Acid)': 0.32,
        'Vitamin B6': 0.07,
        'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 16,
        'Vitamin B12': 1.54,
        'Vitamin D Total': 0.5,
        'Vitamin D3 (Cholecalciferol)': 0.5,
        'Vitamin E Total': 0.24,
        'Alpha-Tocopherol': 0.24,
        'Vitamin K1': 2.3,
        'Vitamin K2 (MK-4)': 12,
        'Vitamin K2 (MK-9)': 30,
        Choline: 15.4
    },
    minerals: {
        Calcium: 731,
        Iron: 0.44,
        Magnesium: 30,
        Phosphorus: 536,
        Potassium: 188,
        Sodium: 965,
        Zinc: 3.75,
        Copper: 0.04,
        Manganese: 0.01,
        Selenium: 14.5,
        Iodine: 25,
        Fluoride: 3,
        Sulfur: 238,
        Chloride: 1500
    },
    cellular_bioactives: {
        Spermidine: 8
    },
    absorption: { Calcium: 0.32 }
};
