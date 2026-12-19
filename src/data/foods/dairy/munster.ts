import type { SparseFoodProfile } from '../../../types/food.ts';

export const munster: SparseFoodProfile = {
    id: 'munster',
    displayName: 'Munster',
    aliases: ['munster', 'muenster', 'munster cheese'],
    insights: {
        family: 'Washed-rind cow-milk cheese',
        tags: ['Vitamin K2', 'Calcium', 'Aged'],
        superpower:
            'A washed-rind cheese with the highest bacterial vitamin K2 among common cheeses (MK-9, about 50 mcg per 100 g).',
        nuance: 'Strong, aged and high in sodium; contains tyramine and histamine.',
        prepTip: 'Serve at room temperature; the rind is edible but intense.'
    },
    general: {
        Calories: 368,
        Water: 41.8
    },
    carbohydrates: {
        'Total Carbohydrates': 1.1,
        'Total Sugars': 0.5,
        Lactose: 0.5
    },
    lipids: {
        'Total Fat': 30,
        'Saturated Fat': 19,
        'Butyric Acid (C4:0)': 960,
        'Caproic Acid (C6:0)': 600,
        'Caprylic Acid (C8:0)': 360,
        'Capric Acid (C10:0)': 780,
        'Lauric Acid (C12:0)': 900,
        'Myristic Acid (C14:0)': 3210,
        'Pentadecanoic Acid (C15:0)': 330,
        'Palmitic Acid (C16:0)': 8160,
        'Stearic Acid (C18:0)': 3360,
        'Arachidic Acid (C20:0)': 48,
        'Monounsaturated Fat': 8.7,
        'Oleic Acid (C18:1)': 7.456,
        'Palmitoleic Acid (C16:1)': 0.408,
        'Vaccenic Acid (C18:1)': 0.555,
        'Polyunsaturated Fat': 0.7,
        'Conjugated Linoleic Acid (CLA)': 147,
        'Trans Fat': 1.2,
        Cholesterol: 96,
        Phosphatidylcholine: 18.6,
        Phosphatidylethanolamine: 18.6,
        Phosphatidylserine: 5.7,
        Sphingomyelin: 18.6,
        Plasmalogens: 3,
        'Omega-3 Total': 0.077,
        ALA: 0.077,
        'Omega-6 Total': 0.511,
        LA: 0.511
    },
    proteins_and_aminos: {
        'Total Protein': 23.4,
        Tryptophan: 0.328,
        Threonine: 1.053,
        Isoleucine: 1.404,
        Leucine: 2.34,
        Lysine: 1.872,
        Methionine: 0.608,
        Cystine: 0.211,
        Phenylalanine: 1.17,
        Tyrosine: 1.17,
        Valine: 1.615,
        Histidine: 0.655,
        Alanine: 0.819,
        Arginine: 0.866,
        'Aspartic Acid': 1.778,
        'Glutamic Acid': 4.914,
        Glycine: 0.491,
        Proline: 2.34,
        Serine: 1.31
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
        'Total Purines': 9
    },
    vitamins: {
        'Vitamin A Total': 326,
        Retinol: 318,
        'Beta-Carotene': 100,
        'Vitamin B1 (Thiamine)': 0.03,
        'Vitamin B2 (Riboflavin)': 0.31,
        'Vitamin B3 (Niacin)': 0.1,
        'Vitamin B5 (Pantothenic Acid)': 0.3,
        'Vitamin B6': 0.07,
        'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 20,
        'Vitamin B12': 1.5,
        'Vitamin D Total': 0.6,
        'Vitamin D3 (Cholecalciferol)': 0.6,
        'Vitamin E Total': 0.3,
        'Alpha-Tocopherol': 0.3,
        'Vitamin K1': 2,
        'Vitamin K2 (MK-4)': 12,
        'Vitamin K2 (MK-9)': 50,
        Choline: 15
    },
    minerals: {
        Calcium: 717,
        Iron: 0.41,
        Magnesium: 27,
        Phosphorus: 468,
        Potassium: 134,
        Sodium: 628,
        Zinc: 2.8,
        Copper: 0.01,
        Manganese: 0.01,
        Selenium: 14.5,
        Iodine: 25,
        Fluoride: 3,
        Sulfur: 222,
        Chloride: 970
    },
    cellular_bioactives: {
        Spermidine: 8
    },
    absorption: { Calcium: 0.32 }
};
