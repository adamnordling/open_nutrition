import type { SparseFoodProfile } from '../../../types/food.ts';

export const jarlsberg: SparseFoodProfile = {
    id: 'jarlsberg',
    displayName: 'Jarlsberg',
    aliases: ['jarlsberg', 'jarlsberg cheese', 'jarlsbergost'],
    insights: {
        family: 'Swiss-style cow-milk cheese',
        tags: ['Vitamin K2', 'Calcium', 'Mild'],
        superpower:
            'A mild Norwegian Swiss-type cheese with calcium, B12 and bacterial vitamin K2 (about 20 mcg MK-9).',
        nuance: 'Moderately high in sodium and saturated fat.',
        prepTip: 'Melts smoothly; good in sandwiches and gratins.'
    },
    general: {
        Calories: 350,
        Water: 41
    },
    carbohydrates: {
        'Total Carbohydrates': 1,
        'Total Sugars': 0.2,
        Lactose: 0.2
    },
    lipids: {
        'Total Fat': 27,
        'Saturated Fat': 17,
        'Butyric Acid (C4:0)': 864,
        'Caproic Acid (C6:0)': 540,
        'Caprylic Acid (C8:0)': 324,
        'Capric Acid (C10:0)': 702,
        'Lauric Acid (C12:0)': 810,
        'Myristic Acid (C14:0)': 2889,
        'Pentadecanoic Acid (C15:0)': 297,
        'Palmitic Acid (C16:0)': 7344,
        'Stearic Acid (C18:0)': 3024,
        'Arachidic Acid (C20:0)': 43,
        'Monounsaturated Fat': 7.5,
        'Oleic Acid (C18:1)': 6.428,
        'Palmitoleic Acid (C16:1)': 0.367,
        'Vaccenic Acid (C18:1)': 0.499,
        'Polyunsaturated Fat': 0.6,
        'Conjugated Linoleic Acid (CLA)': 132,
        'Trans Fat': 1.08,
        Cholesterol: 90,
        Phosphatidylcholine: 16.7,
        Phosphatidylethanolamine: 16.7,
        Phosphatidylserine: 5.1,
        Sphingomyelin: 16.7,
        Plasmalogens: 2.7,
        'Omega-3 Total': 0.066,
        ALA: 0.066,
        'Omega-6 Total': 0.438,
        LA: 0.438
    },
    proteins_and_aminos: {
        'Total Protein': 26,
        Tryptophan: 0.364,
        Threonine: 1.17,
        Isoleucine: 1.56,
        Leucine: 2.6,
        Lysine: 2.08,
        Methionine: 0.676,
        Cystine: 0.234,
        Phenylalanine: 1.3,
        Tyrosine: 1.3,
        Valine: 1.794,
        Histidine: 0.728,
        Alanine: 0.91,
        Arginine: 0.962,
        'Aspartic Acid': 1.976,
        'Glutamic Acid': 5.46,
        Glycine: 0.546,
        Proline: 2.6,
        Serine: 1.456
    },
    organic_acids: {
        'Lactic Acid': 700,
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
        'Vitamin A Total': 247,
        Retinol: 230,
        'Beta-Carotene': 200,
        'Vitamin B1 (Thiamine)': 0.03,
        'Vitamin B2 (Riboflavin)': 0.35,
        'Vitamin B3 (Niacin)': 0.08,
        'Vitamin B5 (Pantothenic Acid)': 0.4,
        'Vitamin B6': 0.07,
        'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 8,
        'Vitamin B12': 2,
        'Vitamin D Total': 0.5,
        'Vitamin D3 (Cholecalciferol)': 0.5,
        'Vitamin E Total': 0.5,
        'Alpha-Tocopherol': 0.5,
        'Vitamin K1': 2.3,
        'Vitamin K2 (MK-4)': 8,
        'Vitamin K2 (MK-9)': 20,
        Choline: 15
    },
    minerals: {
        Calcium: 800,
        Iron: 0.2,
        Magnesium: 40,
        Phosphorus: 560,
        Potassium: 90,
        Sodium: 650,
        Zinc: 3.5,
        Copper: 0.03,
        Manganese: 0.01,
        Selenium: 14,
        Iodine: 25,
        Fluoride: 3,
        Sulfur: 247,
        Chloride: 1000
    },
    cellular_bioactives: {
        Spermidine: 8
    },
    absorption: { Calcium: 0.32 }
};
