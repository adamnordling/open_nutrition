import type { SparseFoodProfile } from '../../../types/food.ts';

export const gouda: SparseFoodProfile = {
    id: 'gouda',
    displayName: 'Gouda',
    aliases: ['gouda', 'gouda cheese', 'goudaost'],
    insights: {
        family: 'Semi-hard cow-milk cheese',
        tags: ['Vitamin K2', 'Calcium', 'Protein'],
        superpower:
            'One of the best sources of bacterial vitamin K2 (MK-9, about 45 mcg per 100 g) alongside calcium and B12.',
        nuance: 'High in sodium and saturated fat; older Gouda has more tyramine and histamine.',
        prepTip: 'Aged Gouda has deeper flavor and drier texture; slice thin.'
    },
    general: {
        Calories: 356,
        Water: 41.5
    },
    carbohydrates: {
        'Total Carbohydrates': 2.2,
        'Total Sugars': 0.5,
        Lactose: 0.5
    },
    lipids: {
        'Total Fat': 27.4,
        'Saturated Fat': 17.6,
        'Butyric Acid (C4:0)': 877,
        'Caproic Acid (C6:0)': 548,
        'Caprylic Acid (C8:0)': 329,
        'Capric Acid (C10:0)': 712,
        'Lauric Acid (C12:0)': 822,
        'Myristic Acid (C14:0)': 2932,
        'Pentadecanoic Acid (C15:0)': 301,
        'Palmitic Acid (C16:0)': 7453,
        'Stearic Acid (C18:0)': 3069,
        'Arachidic Acid (C20:0)': 44,
        'Monounsaturated Fat': 7.7,
        'Oleic Acid (C18:1)': 6.599,
        'Palmitoleic Acid (C16:1)': 0.373,
        'Vaccenic Acid (C18:1)': 0.507,
        'Polyunsaturated Fat': 0.7,
        'Conjugated Linoleic Acid (CLA)': 134,
        'Trans Fat': 1.1,
        Cholesterol: 114,
        Phosphatidylcholine: 17,
        Phosphatidylethanolamine: 17,
        Phosphatidylserine: 5.2,
        Sphingomyelin: 17,
        Plasmalogens: 2.7,
        'Omega-3 Total': 0.077,
        ALA: 0.077,
        'Omega-6 Total': 0.511,
        LA: 0.511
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
        Histamine: 1.5,
        Tyramine: 3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 9
    },
    vitamins: {
        'Vitamin A Total': 173,
        Retinol: 165,
        'Beta-Carotene': 100,
        'Vitamin B1 (Thiamine)': 0.03,
        'Vitamin B2 (Riboflavin)': 0.33,
        'Vitamin B3 (Niacin)': 0.06,
        'Vitamin B5 (Pantothenic Acid)': 0.33,
        'Vitamin B6': 0.08,
        'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 21,
        'Vitamin B12': 1.54,
        'Vitamin D Total': 0.5,
        'Vitamin D3 (Cholecalciferol)': 0.5,
        'Vitamin E Total': 0.24,
        'Alpha-Tocopherol': 0.24,
        'Vitamin K1': 2.3,
        'Vitamin K2 (MK-4)': 15,
        'Vitamin K2 (MK-7)': 2,
        'Vitamin K2 (MK-9)': 45,
        Choline: 15.4
    },
    minerals: {
        Calcium: 700,
        Iron: 0.24,
        Magnesium: 29,
        Phosphorus: 546,
        Potassium: 121,
        Sodium: 819,
        Zinc: 4,
        Copper: 0.04,
        Manganese: 0.02,
        Selenium: 14.5,
        Iodine: 25,
        Fluoride: 3,
        Sulfur: 237,
        Chloride: 1270
    },
    cellular_bioactives: {
        Spermidine: 10
    },
    absorption: { Calcium: 0.32 }
};
