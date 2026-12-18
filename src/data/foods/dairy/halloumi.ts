import type { SparseFoodProfile } from '../../../types/food.ts';

export const halloumi: SparseFoodProfile = {
    id: 'halloumi',
    displayName: 'Halloumi',
    aliases: ['halloumi', 'halloumi cheese', 'grillost'],
    insights: {
        family: 'Brined semi-hard cheese',
        tags: ['Calcium', 'Protein', 'Grill Cheese'],
        superpower: 'High-protein cheese with a high melting point, so it can be grilled or fried.',
        nuance: 'Very salty and high in saturated fat.',
        prepTip: 'Grill in a dry pan for browned slices; no added oil needed.'
    },
    general: {
        Calories: 321,
        Water: 45
    },
    carbohydrates: {
        'Total Carbohydrates': 2.2,
        'Total Sugars': 1,
        Lactose: 1
    },
    lipids: {
        'Total Fat': 25,
        'Saturated Fat': 16,
        'Butyric Acid (C4:0)': 800,
        'Caproic Acid (C6:0)': 500,
        'Caprylic Acid (C8:0)': 300,
        'Capric Acid (C10:0)': 650,
        'Lauric Acid (C12:0)': 750,
        'Myristic Acid (C14:0)': 2675,
        'Pentadecanoic Acid (C15:0)': 275,
        'Palmitic Acid (C16:0)': 6800,
        'Stearic Acid (C18:0)': 2800,
        'Arachidic Acid (C20:0)': 40,
        'Monounsaturated Fat': 7,
        'Oleic Acid (C18:1)': 5.999,
        'Palmitoleic Acid (C16:1)': 0.34,
        'Vaccenic Acid (C18:1)': 0.462,
        'Polyunsaturated Fat': 0.7,
        'Conjugated Linoleic Acid (CLA)': 123,
        'Trans Fat': 1,
        Cholesterol: 85,
        Phosphatidylcholine: 15.5,
        Phosphatidylethanolamine: 15.5,
        Phosphatidylserine: 4.8,
        Sphingomyelin: 15.5,
        Plasmalogens: 2.5,
        'Omega-3 Total': 0.077,
        ALA: 0.077,
        'Omega-6 Total': 0.511,
        LA: 0.511
    },
    proteins_and_aminos: {
        'Total Protein': 22,
        Tryptophan: 0.308,
        Threonine: 0.99,
        Isoleucine: 1.32,
        Leucine: 2.2,
        Lysine: 1.76,
        Methionine: 0.572,
        Cystine: 0.198,
        Phenylalanine: 1.1,
        Tyrosine: 1.1,
        Valine: 1.518,
        Histidine: 0.616,
        Alanine: 0.77,
        Arginine: 0.814,
        'Aspartic Acid': 1.672,
        'Glutamic Acid': 4.62,
        Glycine: 0.462,
        Proline: 2.2,
        Serine: 1.232
    },
    organic_acids: {
        'Lactic Acid': 700,
        'Citric Acid': 250
    },
    biogenic_amines: {
        Histamine: 1,
        Tyramine: 1
    },
    nucleic_acids_and_purines: {
        'Total Purines': 8
    },
    vitamins: {
        'Vitamin A Total': 220,
        Retinol: 220,
        'Vitamin B1 (Thiamine)': 0.03,
        'Vitamin B2 (Riboflavin)': 0.3,
        'Vitamin B3 (Niacin)': 0.1,
        'Vitamin B5 (Pantothenic Acid)': 0.3,
        'Vitamin B6': 0.06,
        'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 10,
        'Vitamin B12': 1.5,
        'Vitamin D Total': 0.5,
        'Vitamin D3 (Cholecalciferol)': 0.5,
        'Vitamin E Total': 0.3,
        'Alpha-Tocopherol': 0.3,
        'Vitamin K1': 2,
        'Vitamin K2 (MK-4)': 7,
        Choline: 15
    },
    minerals: {
        Calcium: 700,
        Iron: 0.3,
        Magnesium: 25,
        Phosphorus: 450,
        Potassium: 80,
        Sodium: 1100,
        Zinc: 3,
        Copper: 0.02,
        Manganese: 0.01,
        Selenium: 14,
        Iodine: 25,
        Fluoride: 3,
        Sulfur: 209,
        Chloride: 1700
    },
    absorption: { Calcium: 0.32 }
};
