import type { SparseFoodProfile } from '../../../types/food.ts';

export const greekYoghurt: SparseFoodProfile = {
    id: 'greek_yoghurt',
    displayName: 'Greek Yoghurt (5% Fat)',
    aliases: ['greek yoghurt', 'greek yogurt', 'strained yoghurt', 'grekisk yoghurt'],
    insights: {
        family: 'Strained fermented cow milk',
        tags: ['High Protein', 'Probiotic', 'Low Lactose'],
        superpower: 'Straining removes whey, concentrating protein to about 9 g per 100 g and lowering lactose.',
        nuance: 'Straining also removes some calcium and potassium compared with regular yoghurt.',
        prepTip: 'Use in place of sour cream or mayonnaise to add protein.'
    },
    general: {
        Calories: 97,
        Water: 81.6
    },
    carbohydrates: {
        'Total Carbohydrates': 4,
        'Total Sugars': 3.3,
        Lactose: 3.3
    },
    lipids: {
        'Total Fat': 5,
        'Saturated Fat': 3.2,
        'Butyric Acid (C4:0)': 160,
        'Caproic Acid (C6:0)': 100,
        'Caprylic Acid (C8:0)': 60,
        'Capric Acid (C10:0)': 130,
        'Lauric Acid (C12:0)': 150,
        'Myristic Acid (C14:0)': 535,
        'Pentadecanoic Acid (C15:0)': 55,
        'Palmitic Acid (C16:0)': 1360,
        'Stearic Acid (C18:0)': 560,
        'Arachidic Acid (C20:0)': 8,
        'Monounsaturated Fat': 1.3,
        'Oleic Acid (C18:1)': 1.114,
        'Palmitoleic Acid (C16:1)': 0.068,
        'Vaccenic Acid (C18:1)': 0.092,
        'Polyunsaturated Fat': 0.15,
        'Conjugated Linoleic Acid (CLA)': 25,
        'Trans Fat': 0.2,
        Cholesterol: 17,
        Phosphatidylcholine: 3.1,
        Phosphatidylethanolamine: 3.1,
        Phosphatidylserine: 0.9,
        Sphingomyelin: 3.1,
        Plasmalogens: 0.5,
        'Omega-3 Total': 0.017,
        ALA: 0.017,
        'Omega-6 Total': 0.11,
        LA: 0.11
    },
    proteins_and_aminos: {
        'Total Protein': 9,
        Tryptophan: 0.126,
        Threonine: 0.405,
        Isoleucine: 0.54,
        Leucine: 0.9,
        Lysine: 0.72,
        Methionine: 0.234,
        Cystine: 0.081,
        Phenylalanine: 0.45,
        Tyrosine: 0.45,
        Valine: 0.621,
        Histidine: 0.252,
        Alanine: 0.315,
        Arginine: 0.333,
        'Aspartic Acid': 0.684,
        'Glutamic Acid': 1.89,
        Glycine: 0.189,
        Proline: 0.9,
        Serine: 0.504
    },
    organic_acids: {
        'Lactic Acid': 1000,
        'Citric Acid': 150
    },
    nucleic_acids_and_purines: {
        'Total Purines': 3
    },
    vitamins: {
        'Vitamin A Total': 27,
        Retinol: 26,
        'Beta-Carotene': 10,
        'Vitamin B1 (Thiamine)': 0.04,
        'Vitamin B2 (Riboflavin)': 0.27,
        'Vitamin B3 (Niacin)': 0.2,
        'Vitamin B5 (Pantothenic Acid)': 0.3,
        'Vitamin B6': 0.06,
        'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 5,
        'Vitamin B12': 0.75,
        'Vitamin D Total': 0.1,
        'Vitamin D3 (Cholecalciferol)': 0.1,
        'Vitamin E Total': 0.08,
        'Alpha-Tocopherol': 0.08,
        'Vitamin K1': 0.3,
        'Vitamin K2 (MK-4)': 0.7,
        Choline: 16
    },
    minerals: {
        Calcium: 100,
        Iron: 0.04,
        Magnesium: 11,
        Phosphorus: 135,
        Potassium: 141,
        Sodium: 35,
        Zinc: 0.5,
        Copper: 0.01,
        Manganese: 0.01,
        Selenium: 8,
        Iodine: 25,
        Fluoride: 3,
        Sulfur: 86,
        Chloride: 80
    },
    cellular_bioactives: {
        Carnitine: 3
    },
    absorption: { Calcium: 0.32 }
};
