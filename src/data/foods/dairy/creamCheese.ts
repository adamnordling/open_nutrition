import type { SparseFoodProfile } from '../../../types/food.ts';

export const creamCheese: SparseFoodProfile = {
    id: 'cream_cheese',
    displayName: 'Cream Cheese',
    aliases: ['cream cheese', 'philadelphia', 'färskost', 'farskost'],
    insights: {
        family: 'Fresh cow-milk cheese',
        tags: ['Vitamin A', 'Low Protein', 'Spread'],
        superpower:
            'A fat-rich spread supplying vitamin A and riboflavin, but much less protein and calcium than cheese.',
        nuance: 'High in saturated fat; mostly spread, not a protein or calcium source.',
        prepTip: 'Whipped or reduced-fat versions cut calories substantially.'
    },
    general: {
        Calories: 342,
        Water: 54
    },
    carbohydrates: {
        'Total Carbohydrates': 4.1,
        'Total Sugars': 3.2,
        Lactose: 3.2
    },
    lipids: {
        'Total Fat': 34.2,
        'Saturated Fat': 19.3,
        'Butyric Acid (C4:0)': 1094,
        'Caproic Acid (C6:0)': 684,
        'Caprylic Acid (C8:0)': 410,
        'Capric Acid (C10:0)': 889,
        'Lauric Acid (C12:0)': 1026,
        'Myristic Acid (C14:0)': 3659,
        'Pentadecanoic Acid (C15:0)': 376,
        'Palmitic Acid (C16:0)': 9302,
        'Stearic Acid (C18:0)': 3830,
        'Arachidic Acid (C20:0)': 55,
        'Monounsaturated Fat': 9.9,
        'Oleic Acid (C18:1)': 8.484,
        'Palmitoleic Acid (C16:1)': 0.465,
        'Vaccenic Acid (C18:1)': 0.633,
        'Polyunsaturated Fat': 1.4,
        'Conjugated Linoleic Acid (CLA)': 168,
        'Trans Fat': 1.37,
        Cholesterol: 110,
        Phosphatidylcholine: 21.2,
        Phosphatidylethanolamine: 21.2,
        Phosphatidylserine: 6.5,
        Sphingomyelin: 21.2,
        Plasmalogens: 3.4,
        'Omega-3 Total': 0.154,
        ALA: 0.154,
        'Omega-6 Total': 1.022,
        LA: 1.022
    },
    proteins_and_aminos: {
        'Total Protein': 5.9,
        Tryptophan: 0.083,
        Threonine: 0.266,
        Isoleucine: 0.354,
        Leucine: 0.59,
        Lysine: 0.472,
        Methionine: 0.153,
        Cystine: 0.053,
        Phenylalanine: 0.295,
        Tyrosine: 0.295,
        Valine: 0.407,
        Histidine: 0.165,
        Alanine: 0.207,
        Arginine: 0.218,
        'Aspartic Acid': 0.448,
        'Glutamic Acid': 1.239,
        Glycine: 0.124,
        Proline: 0.59,
        Serine: 0.33
    },
    organic_acids: {
        'Lactic Acid': 400,
        'Citric Acid': 200
    },
    nucleic_acids_and_purines: {
        'Total Purines': 3
    },
    vitamins: {
        'Vitamin A Total': 307,
        Retinol: 290,
        'Beta-Carotene': 200,
        'Vitamin B1 (Thiamine)': 0.02,
        'Vitamin B2 (Riboflavin)': 0.14,
        'Vitamin B3 (Niacin)': 0.1,
        'Vitamin B5 (Pantothenic Acid)': 0.3,
        'Vitamin B6': 0.05,
        'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 11,
        'Vitamin B12': 0.22,
        'Vitamin D Total': 0.3,
        'Vitamin D3 (Cholecalciferol)': 0.3,
        'Vitamin E Total': 0.29,
        'Alpha-Tocopherol': 0.29,
        'Vitamin K1': 2.6,
        'Vitamin K2 (MK-4)': 6,
        Choline: 27
    },
    minerals: {
        Calcium: 98,
        Iron: 0.38,
        Magnesium: 9,
        Phosphorus: 106,
        Potassium: 138,
        Sodium: 321,
        Zinc: 0.51,
        Copper: 0.02,
        Manganese: 0.01,
        Selenium: 2.4,
        Iodine: 15,
        Fluoride: 3,
        Sulfur: 56,
        Chloride: 500
    },
    absorption: { Calcium: 0.32 }
};
