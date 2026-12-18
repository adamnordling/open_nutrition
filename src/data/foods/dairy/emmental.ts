import type { SparseFoodProfile } from '../../../types/food.ts';

export const emmental: SparseFoodProfile = {
    id: 'emmental',
    displayName: 'Emmental (Swiss)',
    aliases: ['emmental', 'emmenthal', 'swiss cheese', 'swiss', 'schweizerost'],
    insights: {
        family: 'Swiss-style cow-milk cheese',
        tags: ['Calcium', 'B12', 'Low Sodium Cheese'],
        superpower: 'One of the best cheese sources of B12 and calcium, with unusually low sodium for a hard cheese.',
        nuance: 'High in saturated fat. Propionic bacteria create the holes and some vitamin K2.',
        prepTip: 'Melts well; use in fondue and gratins.'
    },
    general: {
        Calories: 393,
        Water: 37
    },
    carbohydrates: {
        'Total Carbohydrates': 1.4,
        'Total Sugars': 0.2,
        Lactose: 0.2
    },
    lipids: {
        'Total Fat': 31,
        'Saturated Fat': 19.2,
        'Butyric Acid (C4:0)': 992,
        'Caproic Acid (C6:0)': 620,
        'Caprylic Acid (C8:0)': 372,
        'Capric Acid (C10:0)': 806,
        'Lauric Acid (C12:0)': 930,
        'Myristic Acid (C14:0)': 3317,
        'Pentadecanoic Acid (C15:0)': 341,
        'Palmitic Acid (C16:0)': 8432,
        'Stearic Acid (C18:0)': 3472,
        'Arachidic Acid (C20:0)': 50,
        'Monounsaturated Fat': 8.7,
        'Oleic Acid (C18:1)': 7.456,
        'Palmitoleic Acid (C16:1)': 0.422,
        'Vaccenic Acid (C18:1)': 0.574,
        'Polyunsaturated Fat': 1.2,
        'Conjugated Linoleic Acid (CLA)': 152,
        'Trans Fat': 1.24,
        Cholesterol: 92,
        Phosphatidylcholine: 19.2,
        Phosphatidylethanolamine: 19.2,
        Phosphatidylserine: 5.9,
        Sphingomyelin: 19.2,
        Plasmalogens: 3.1,
        'Omega-3 Total': 0.132,
        ALA: 0.132,
        'Omega-6 Total': 0.876,
        LA: 0.876
    },
    proteins_and_aminos: {
        'Total Protein': 27,
        Tryptophan: 0.378,
        Threonine: 1.215,
        Isoleucine: 1.62,
        Leucine: 2.7,
        Lysine: 2.16,
        Methionine: 0.702,
        Cystine: 0.243,
        Phenylalanine: 1.35,
        Tyrosine: 1.35,
        Valine: 1.863,
        Histidine: 0.756,
        Alanine: 0.945,
        Arginine: 0.999,
        'Aspartic Acid': 2.052,
        'Glutamic Acid': 5.67,
        Glycine: 0.567,
        Proline: 2.7,
        Serine: 1.512
    },
    organic_acids: {
        'Lactic Acid': 600,
        'Citric Acid': 300
    },
    biogenic_amines: {
        Histamine: 1,
        Tyramine: 2
    },
    nucleic_acids_and_purines: {
        'Total Purines': 9
    },
    vitamins: {
        'Vitamin A Total': 266,
        Retinol: 253,
        'Beta-Carotene': 150,
        'Vitamin B1 (Thiamine)': 0.05,
        'Vitamin B2 (Riboflavin)': 0.28,
        'Vitamin B3 (Niacin)': 0.1,
        'Vitamin B5 (Pantothenic Acid)': 0.5,
        'Vitamin B6': 0.08,
        'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 6,
        'Vitamin B12': 3.3,
        'Vitamin D Total': 0.5,
        'Vitamin D3 (Cholecalciferol)': 0.5,
        'Vitamin E Total': 0.5,
        'Alpha-Tocopherol': 0.5,
        'Vitamin K1': 2.5,
        'Vitamin K2 (MK-4)': 7,
        Choline: 15
    },
    minerals: {
        Calcium: 961,
        Iron: 0.2,
        Magnesium: 38,
        Phosphorus: 605,
        Potassium: 77,
        Sodium: 200,
        Zinc: 4.4,
        Copper: 0.04,
        Manganese: 0.01,
        Selenium: 17,
        Iodine: 25,
        Fluoride: 3,
        Sulfur: 257,
        Chloride: 300
    },
    cellular_bioactives: {
        Spermidine: 10
    },
    absorption: { Calcium: 0.32 }
};
