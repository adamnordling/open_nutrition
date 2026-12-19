import type { SparseFoodProfile } from '../../../types/food.ts';

export const blueCheese: SparseFoodProfile = {
    id: 'blue_cheese',
    displayName: 'Blue Cheese',
    aliases: ['blue cheese', 'roquefort', 'gorgonzola', 'stilton', 'ädelost', 'adelost'],
    insights: {
        family: 'Mold-ripened cow-milk cheese',
        tags: ['Calcium', 'Pantothenic Acid', 'High Sodium'],
        superpower:
            'Penicillium roqueforti ripening yields strong flavor plus good calcium, pantothenic acid and potassium.',
        nuance: 'Very high in sodium and among the higher-tyramine cheeses; avoid with MAO inhibitors.',
        prepTip: 'A small crumble goes a long way in salads and sauces.'
    },
    general: {
        Calories: 353,
        Water: 42.4
    },
    carbohydrates: {
        'Total Carbohydrates': 2.3,
        'Total Sugars': 0.5,
        Lactose: 0.5
    },
    lipids: {
        'Total Fat': 28.7,
        'Saturated Fat': 18.7,
        'Butyric Acid (C4:0)': 918,
        'Caproic Acid (C6:0)': 574,
        'Caprylic Acid (C8:0)': 344,
        'Capric Acid (C10:0)': 746,
        'Lauric Acid (C12:0)': 861,
        'Myristic Acid (C14:0)': 3071,
        'Pentadecanoic Acid (C15:0)': 316,
        'Palmitic Acid (C16:0)': 7806,
        'Stearic Acid (C18:0)': 3214,
        'Arachidic Acid (C20:0)': 46,
        'Monounsaturated Fat': 7.4,
        'Oleic Acid (C18:1)': 6.342,
        'Palmitoleic Acid (C16:1)': 0.39,
        'Vaccenic Acid (C18:1)': 0.531,
        'Polyunsaturated Fat': 0.8,
        'Conjugated Linoleic Acid (CLA)': 141,
        'Trans Fat': 1.15,
        Cholesterol: 75,
        Phosphatidylcholine: 17.8,
        Phosphatidylethanolamine: 17.8,
        Phosphatidylserine: 5.5,
        Sphingomyelin: 17.8,
        Plasmalogens: 2.9,
        'Omega-3 Total': 0.088,
        ALA: 0.088,
        'Omega-6 Total': 0.584,
        LA: 0.584
    },
    proteins_and_aminos: {
        'Total Protein': 21.4,
        Tryptophan: 0.3,
        Threonine: 0.963,
        Isoleucine: 1.284,
        Leucine: 2.14,
        Lysine: 1.712,
        Methionine: 0.556,
        Cystine: 0.193,
        Phenylalanine: 1.07,
        Tyrosine: 1.07,
        Valine: 1.477,
        Histidine: 0.599,
        Alanine: 0.749,
        Arginine: 0.792,
        'Aspartic Acid': 1.626,
        'Glutamic Acid': 4.494,
        Glycine: 0.449,
        Proline: 2.14,
        Serine: 1.198
    },
    organic_acids: {
        'Lactic Acid': 1000,
        'Citric Acid': 300
    },
    biogenic_amines: {
        Histamine: 3,
        Tyramine: 5
    },
    nucleic_acids_and_purines: {
        'Total Purines': 9
    },
    vitamins: {
        'Vitamin A Total': 198,
        Retinol: 198,
        'Vitamin B1 (Thiamine)': 0.03,
        'Vitamin B2 (Riboflavin)': 0.38,
        'Vitamin B3 (Niacin)': 1,
        'Vitamin B5 (Pantothenic Acid)': 1.73,
        'Vitamin B6': 0.17,
        'Vitamin B7 (Biotin)': 3,
        'Vitamin B9 (Folate DFE)': 36,
        'Vitamin B12': 1.22,
        'Vitamin D Total': 0.5,
        'Vitamin D3 (Cholecalciferol)': 0.5,
        'Vitamin E Total': 0.25,
        'Alpha-Tocopherol': 0.25,
        'Vitamin K1': 2.4,
        'Vitamin K2 (MK-4)': 8,
        Choline: 15
    },
    minerals: {
        Calcium: 528,
        Iron: 0.31,
        Magnesium: 23,
        Phosphorus: 387,
        Potassium: 256,
        Sodium: 1395,
        Zinc: 2.66,
        Copper: 0.04,
        Manganese: 0.01,
        Selenium: 14.5,
        Iodine: 25,
        Fluoride: 3,
        Sulfur: 203,
        Chloride: 2100
    },
    cellular_bioactives: {
        Spermidine: 12
    },
    absorption: { Calcium: 0.32 }
};
