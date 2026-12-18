import type { SparseFoodProfile } from '../../../types/food.ts';

export const cheddar: SparseFoodProfile = {
    id: 'cheddar',
    displayName: 'Cheddar (Aged)',
    aliases: ['cheddar', 'cheddar cheese', 'aged cheddar', 'cheddarost'],
    insights: {
        family: 'Aged hard cow-milk cheese',
        tags: ['Calcium', 'Protein', 'Vitamin A', 'Zinc'],
        superpower: 'Dense in calcium, protein, vitamin A, zinc and bacterial vitamin K2, with negligible lactose.',
        nuance: 'High in saturated fat and sodium; aged cheddar carries histamine and tyramine.',
        prepTip: 'Eat in modest portions; melts well into cooked dishes.'
    },
    general: {
        Calories: 403,
        Water: 37
    },
    carbohydrates: {
        'Total Carbohydrates': 1.3,
        'Total Sugars': 0.5,
        Lactose: 0.5
    },
    lipids: {
        'Total Fat': 33.3,
        'Saturated Fat': 18.9,
        'Butyric Acid (C4:0)': 1066,
        'Caproic Acid (C6:0)': 666,
        'Caprylic Acid (C8:0)': 400,
        'Capric Acid (C10:0)': 866,
        'Lauric Acid (C12:0)': 999,
        'Myristic Acid (C14:0)': 3563,
        'Pentadecanoic Acid (C15:0)': 366,
        'Palmitic Acid (C16:0)': 9058,
        'Stearic Acid (C18:0)': 3730,
        'Arachidic Acid (C20:0)': 53,
        'Monounsaturated Fat': 9.4,
        'Oleic Acid (C18:1)': 8.056,
        'Palmitoleic Acid (C16:1)': 0.453,
        'Vaccenic Acid (C18:1)': 0.616,
        'Polyunsaturated Fat': 1,
        'Conjugated Linoleic Acid (CLA)': 163,
        'Trans Fat': 1.33,
        Cholesterol: 105,
        Phosphatidylcholine: 20.6,
        Phosphatidylethanolamine: 20.6,
        Phosphatidylserine: 6.3,
        Sphingomyelin: 20.6,
        Plasmalogens: 3.3,
        'Omega-3 Total': 0.11,
        ALA: 0.11,
        'Omega-6 Total': 0.73,
        LA: 0.73
    },
    proteins_and_aminos: {
        'Total Protein': 24.9,
        Tryptophan: 0.349,
        Threonine: 1.12,
        Isoleucine: 1.494,
        Leucine: 2.49,
        Lysine: 1.992,
        Methionine: 0.647,
        Cystine: 0.224,
        Phenylalanine: 1.245,
        Tyrosine: 1.245,
        Valine: 1.718,
        Histidine: 0.697,
        Alanine: 0.872,
        Arginine: 0.921,
        'Aspartic Acid': 1.892,
        'Glutamic Acid': 5.229,
        Glycine: 0.523,
        Proline: 2.49,
        Serine: 1.394
    },
    organic_acids: {
        'Lactic Acid': 800,
        'Citric Acid': 300
    },
    biogenic_amines: {
        Histamine: 2,
        Tyramine: 4
    },
    nucleic_acids_and_purines: {
        'Total Purines': 10
    },
    vitamins: {
        'Vitamin A Total': 328,
        Retinol: 300,
        'Beta-Carotene': 340,
        'Vitamin B1 (Thiamine)': 0.03,
        'Vitamin B2 (Riboflavin)': 0.43,
        'Vitamin B3 (Niacin)': 0.06,
        'Vitamin B5 (Pantothenic Acid)': 0.36,
        'Vitamin B6': 0.07,
        'Vitamin B7 (Biotin)': 2.5,
        'Vitamin B9 (Folate DFE)': 27,
        'Vitamin B12': 1.1,
        'Vitamin D Total': 0.6,
        'Vitamin D3 (Cholecalciferol)': 0.6,
        'Vitamin E Total': 0.71,
        'Alpha-Tocopherol': 0.71,
        'Vitamin K1': 2.8,
        'Vitamin K2 (MK-4)': 10,
        Choline: 16.5
    },
    minerals: {
        Calcium: 710,
        Iron: 0.14,
        Magnesium: 28,
        Phosphorus: 460,
        Potassium: 98,
        Sodium: 653,
        Zinc: 3.64,
        Copper: 0.03,
        Manganese: 0.01,
        Selenium: 28.4,
        Iodine: 40,
        Fluoride: 3,
        Sulfur: 237,
        Chloride: 1000
    },
    cellular_bioactives: {
        Spermidine: 20
    },
    absorption: { Calcium: 0.32 }
};
