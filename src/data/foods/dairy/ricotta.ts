import type { SparseFoodProfile } from '../../../types/food.ts';

export const ricotta: SparseFoodProfile = {
    id: 'ricotta',
    displayName: 'Ricotta (Whole Milk)',
    aliases: ['ricotta', 'ricotta cheese'],
    insights: {
        family: 'Whey-based fresh cheese',
        tags: ['Whey Protein', 'Calcium', 'Low Sodium'],
        superpower:
            'Made from whey, so it is rich in whey proteins (leucine-rich) and low in sodium compared with most cheeses.',
        nuance: 'Contains some lactose and is perishable.',
        prepTip: 'Use in place of cream cheese in dishes, or spread on toast with fruit.'
    },
    general: {
        Calories: 174,
        Water: 71.8
    },
    carbohydrates: {
        'Total Carbohydrates': 3,
        'Total Sugars': 0.4,
        Lactose: 0.4
    },
    lipids: {
        'Total Fat': 13,
        'Saturated Fat': 8.3,
        'Butyric Acid (C4:0)': 416,
        'Caproic Acid (C6:0)': 260,
        'Caprylic Acid (C8:0)': 156,
        'Capric Acid (C10:0)': 338,
        'Lauric Acid (C12:0)': 390,
        'Myristic Acid (C14:0)': 1391,
        'Pentadecanoic Acid (C15:0)': 143,
        'Palmitic Acid (C16:0)': 3536,
        'Stearic Acid (C18:0)': 1456,
        'Arachidic Acid (C20:0)': 21,
        'Monounsaturated Fat': 3.7,
        'Oleic Acid (C18:1)': 3.171,
        'Palmitoleic Acid (C16:1)': 0.177,
        'Vaccenic Acid (C18:1)': 0.24,
        'Polyunsaturated Fat': 0.5,
        'Conjugated Linoleic Acid (CLA)': 64,
        'Trans Fat': 0.52,
        Cholesterol: 51,
        Phosphatidylcholine: 8.1,
        Phosphatidylethanolamine: 8.1,
        Phosphatidylserine: 2.5,
        Sphingomyelin: 8.1,
        Plasmalogens: 1.3,
        'Omega-3 Total': 0.055,
        ALA: 0.055,
        'Omega-6 Total': 0.365,
        LA: 0.365
    },
    proteins_and_aminos: {
        'Total Protein': 11.3,
        Tryptophan: 0.158,
        Threonine: 0.509,
        Isoleucine: 0.678,
        Leucine: 1.13,
        Lysine: 0.904,
        Methionine: 0.294,
        Cystine: 0.102,
        Phenylalanine: 0.565,
        Tyrosine: 0.565,
        Valine: 0.78,
        Histidine: 0.316,
        Alanine: 0.396,
        Arginine: 0.418,
        'Aspartic Acid': 0.859,
        'Glutamic Acid': 2.373,
        Glycine: 0.237,
        Proline: 1.13,
        Serine: 0.633
    },
    organic_acids: {
        'Lactic Acid': 400,
        'Citric Acid': 200
    },
    nucleic_acids_and_purines: {
        'Total Purines': 5
    },
    vitamins: {
        'Vitamin A Total': 108,
        Retinol: 108,
        'Vitamin B1 (Thiamine)': 0.01,
        'Vitamin B2 (Riboflavin)': 0.2,
        'Vitamin B3 (Niacin)': 0.1,
        'Vitamin B5 (Pantothenic Acid)': 0.22,
        'Vitamin B6': 0.04,
        'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 12,
        'Vitamin B12': 0.34,
        'Vitamin D Total': 0.1,
        'Vitamin D3 (Cholecalciferol)': 0.1,
        'Vitamin E Total': 0.16,
        'Alpha-Tocopherol': 0.16,
        'Vitamin K1': 0.2,
        'Vitamin K2 (MK-4)': 3,
        Choline: 17
    },
    minerals: {
        Calcium: 207,
        Iron: 0.38,
        Magnesium: 11,
        Phosphorus: 158,
        Potassium: 105,
        Sodium: 84,
        Zinc: 1.16,
        Copper: 0.03,
        Manganese: 0.01,
        Selenium: 14.5,
        Iodine: 15,
        Fluoride: 3,
        Sulfur: 107,
        Chloride: 130
    },
    absorption: { Calcium: 0.32 }
};
