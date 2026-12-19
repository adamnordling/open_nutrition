import type { SparseFoodProfile } from '../../../types/food.ts';

export const skyr: SparseFoodProfile = {
    id: 'skyr',
    displayName: 'Skyr (Plain, 0.2% Fat)',
    aliases: ['skyr', 'icelandic skyr'],
    insights: {
        family: 'Strained fermented skim milk',
        tags: ['High Protein', 'Low Fat', 'Probiotic'],
        superpower:
            'Very high in slowly digested protein (about 11 g per 100 g) with almost no fat and lots of calcium.',
        nuance: 'Flavored skyr often has substantial added sugar.',
        prepTip: 'Mix with berries and nuts for a high-protein breakfast.'
    },
    general: {
        Calories: 63,
        Water: 81
    },
    carbohydrates: {
        'Total Carbohydrates': 4,
        'Total Sugars': 3.7,
        Lactose: 3.7
    },
    lipids: {
        'Total Fat': 0.2,
        'Saturated Fat': 0.1,
        'Butyric Acid (C4:0)': 6,
        'Caproic Acid (C6:0)': 4,
        'Caprylic Acid (C8:0)': 2,
        'Capric Acid (C10:0)': 5,
        'Lauric Acid (C12:0)': 6,
        'Myristic Acid (C14:0)': 21,
        'Pentadecanoic Acid (C15:0)': 2,
        'Palmitic Acid (C16:0)': 54,
        'Stearic Acid (C18:0)': 22,
        'Monounsaturated Fat': 0.05,
        'Oleic Acid (C18:1)': 0.043,
        'Palmitoleic Acid (C16:1)': 0.003,
        'Vaccenic Acid (C18:1)': 0.004,
        'Polyunsaturated Fat': 0.01,
        'Conjugated Linoleic Acid (CLA)': 1,
        'Trans Fat': 0.01,
        Cholesterol: 3,
        Phosphatidylcholine: 0.1,
        Phosphatidylethanolamine: 0.1,
        Sphingomyelin: 0.1,
        'Omega-3 Total': 0.001,
        ALA: 0.001,
        'Omega-6 Total': 0.007,
        LA: 0.007
    },
    proteins_and_aminos: {
        'Total Protein': 11,
        Tryptophan: 0.154,
        Threonine: 0.495,
        Isoleucine: 0.66,
        Leucine: 1.1,
        Lysine: 0.88,
        Methionine: 0.286,
        Cystine: 0.099,
        Phenylalanine: 0.55,
        Tyrosine: 0.55,
        Valine: 0.759,
        Histidine: 0.308,
        Alanine: 0.385,
        Arginine: 0.407,
        'Aspartic Acid': 0.836,
        'Glutamic Acid': 2.31,
        Glycine: 0.231,
        Proline: 1.1,
        Serine: 0.616
    },
    organic_acids: {
        'Lactic Acid': 900,
        'Citric Acid': 150
    },
    nucleic_acids_and_purines: {
        'Total Purines': 3
    },
    vitamins: {
        'Vitamin A Total': 3,
        Retinol: 3,
        'Vitamin B1 (Thiamine)': 0.04,
        'Vitamin B2 (Riboflavin)': 0.25,
        'Vitamin B3 (Niacin)': 0.2,
        'Vitamin B5 (Pantothenic Acid)': 0.3,
        'Vitamin B6': 0.06,
        'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 5,
        'Vitamin B12': 0.5,
        'Vitamin D Total': 0.1,
        'Vitamin D3 (Cholecalciferol)': 0.1,
        'Vitamin E Total': 0.01,
        'Alpha-Tocopherol': 0.01,
        'Vitamin K1': 0.1,
        Choline: 17
    },
    minerals: {
        Calcium: 120,
        Iron: 0.05,
        Magnesium: 12,
        Phosphorus: 160,
        Potassium: 150,
        Sodium: 40,
        Zinc: 0.6,
        Copper: 0.01,
        Manganese: 0.01,
        Selenium: 9,
        Iodine: 25,
        Fluoride: 3,
        Sulfur: 105,
        Chloride: 80
    },
    cellular_bioactives: {
        Carnitine: 3
    },
    absorption: { Calcium: 0.32 }
};
