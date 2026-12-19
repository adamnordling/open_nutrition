import type { SparseFoodProfile } from '../../../types/food.ts';

export const feta: SparseFoodProfile = {
    id: 'feta',
    displayName: 'Feta (Brined)',
    aliases: ['feta', 'feta cheese', 'fetaost'],
    insights: {
        family: 'Brined sheep/goat-milk cheese',
        tags: ['Calcium', 'Riboflavin', 'High Sodium'],
        superpower:
            'Lower in fat and calories than hard cheeses while still offering calcium, riboflavin, B12 and phosphorus.',
        nuance: 'Among the saltiest cheeses (about 1100 mg sodium per 100 g).',
        prepTip: 'Rinse in water briefly to remove some surface salt.'
    },
    general: {
        Calories: 264,
        Water: 55.2
    },
    carbohydrates: {
        'Total Carbohydrates': 4.1,
        'Total Sugars': 1.5,
        Lactose: 1.5
    },
    lipids: {
        'Total Fat': 21.3,
        'Saturated Fat': 14.9,
        'Butyric Acid (C4:0)': 682,
        'Caproic Acid (C6:0)': 426,
        'Caprylic Acid (C8:0)': 256,
        'Capric Acid (C10:0)': 554,
        'Lauric Acid (C12:0)': 639,
        'Myristic Acid (C14:0)': 2279,
        'Pentadecanoic Acid (C15:0)': 234,
        'Palmitic Acid (C16:0)': 5794,
        'Stearic Acid (C18:0)': 2386,
        'Arachidic Acid (C20:0)': 34,
        'Monounsaturated Fat': 4.6,
        'Oleic Acid (C18:1)': 3.942,
        'Palmitoleic Acid (C16:1)': 0.29,
        'Vaccenic Acid (C18:1)': 0.394,
        'Polyunsaturated Fat': 0.6,
        'Conjugated Linoleic Acid (CLA)': 104,
        'Trans Fat': 0.85,
        Cholesterol: 89,
        Phosphatidylcholine: 13.2,
        Phosphatidylethanolamine: 13.2,
        Phosphatidylserine: 4,
        Sphingomyelin: 13.2,
        Plasmalogens: 2.1,
        'Omega-3 Total': 0.066,
        ALA: 0.066,
        'Omega-6 Total': 0.438,
        LA: 0.438
    },
    proteins_and_aminos: {
        'Total Protein': 14.2,
        Tryptophan: 0.199,
        Threonine: 0.639,
        Isoleucine: 0.852,
        Leucine: 1.42,
        Lysine: 1.136,
        Methionine: 0.369,
        Cystine: 0.128,
        Phenylalanine: 0.71,
        Tyrosine: 0.71,
        Valine: 0.98,
        Histidine: 0.398,
        Alanine: 0.497,
        Arginine: 0.525,
        'Aspartic Acid': 1.079,
        'Glutamic Acid': 2.982,
        Glycine: 0.298,
        Proline: 1.42,
        Serine: 0.795
    },
    organic_acids: {
        'Lactic Acid': 900,
        'Citric Acid': 300
    },
    biogenic_amines: {
        Histamine: 1.5,
        Tyramine: 1
    },
    nucleic_acids_and_purines: {
        'Total Purines': 8
    },
    vitamins: {
        'Vitamin A Total': 125,
        Retinol: 125,
        'Vitamin B1 (Thiamine)': 0.15,
        'Vitamin B2 (Riboflavin)': 0.84,
        'Vitamin B3 (Niacin)': 0.99,
        'Vitamin B5 (Pantothenic Acid)': 0.97,
        'Vitamin B6': 0.42,
        'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 23,
        'Vitamin B12': 1.69,
        'Vitamin D Total': 0.4,
        'Vitamin D3 (Cholecalciferol)': 0.4,
        'Vitamin E Total': 0.18,
        'Alpha-Tocopherol': 0.18,
        'Vitamin K1': 1.8,
        'Vitamin K2 (MK-4)': 3,
        Choline: 15.4
    },
    minerals: {
        Calcium: 493,
        Iron: 0.65,
        Magnesium: 19,
        Phosphorus: 337,
        Potassium: 62,
        Sodium: 1100,
        Zinc: 2.9,
        Copper: 0.04,
        Manganese: 0.03,
        Selenium: 15,
        Iodine: 25,
        Fluoride: 3,
        Sulfur: 135,
        Chloride: 1700
    },
    cellular_bioactives: {
        Spermidine: 3
    },
    absorption: { Calcium: 0.32 }
};
