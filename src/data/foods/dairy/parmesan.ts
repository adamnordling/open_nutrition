import type { SparseFoodProfile } from '../../../types/food.ts';

export const parmesan: SparseFoodProfile = {
    id: 'parmesan',
    displayName: 'Parmesan (Aged, Hard)',
    aliases: ['parmesan', 'parmigiano reggiano', 'parmigiano', 'grana padano', 'parmesanost'],
    insights: {
        family: 'Aged hard cow-milk cheese',
        tags: ['Calcium', 'Protein', 'Aged', 'Low Lactose'],
        superpower:
            'The most calcium-dense common food (about 1180 mg) and one of the most protein-dense, at roughly 36 g per 100 g.',
        nuance: 'Very high in sodium; aged cheeses contain tyramine and histamine, which can trigger migraines or interact with MAO inhibitors.',
        prepTip: 'Grate over meals; the rind can simmer in soups to release flavor and minerals.'
    },
    general: {
        Calories: 392,
        Water: 29
    },
    carbohydrates: {
        'Total Carbohydrates': 0.9,
        'Total Sugars': 0.1,
        Lactose: 0.1
    },
    lipids: {
        'Total Fat': 25.8,
        'Saturated Fat': 16.4,
        'Butyric Acid (C4:0)': 826,
        'Caproic Acid (C6:0)': 516,
        'Caprylic Acid (C8:0)': 310,
        'Capric Acid (C10:0)': 671,
        'Lauric Acid (C12:0)': 774,
        'Myristic Acid (C14:0)': 2761,
        'Pentadecanoic Acid (C15:0)': 284,
        'Palmitic Acid (C16:0)': 7018,
        'Stearic Acid (C18:0)': 2890,
        'Arachidic Acid (C20:0)': 41,
        'Monounsaturated Fat': 7.3,
        'Oleic Acid (C18:1)': 6.256,
        'Palmitoleic Acid (C16:1)': 0.351,
        'Vaccenic Acid (C18:1)': 0.477,
        'Polyunsaturated Fat': 0.5,
        'Conjugated Linoleic Acid (CLA)': 126,
        'Trans Fat': 1.03,
        Cholesterol: 88,
        Phosphatidylcholine: 16,
        Phosphatidylethanolamine: 16,
        Phosphatidylserine: 4.9,
        Sphingomyelin: 16,
        Plasmalogens: 2.6,
        'Omega-3 Total': 0.055,
        ALA: 0.055,
        'Omega-6 Total': 0.365,
        LA: 0.365
    },
    proteins_and_aminos: {
        'Total Protein': 35.8,
        Tryptophan: 0.501,
        Threonine: 1.611,
        Isoleucine: 2.148,
        Leucine: 3.58,
        Lysine: 2.864,
        Methionine: 0.931,
        Cystine: 0.322,
        Phenylalanine: 1.79,
        Tyrosine: 1.79,
        Valine: 2.47,
        Histidine: 1.002,
        Alanine: 1.253,
        Arginine: 1.325,
        'Aspartic Acid': 2.721,
        'Glutamic Acid': 7.518,
        Glycine: 0.752,
        Proline: 3.58,
        Serine: 2.005
    },
    organic_acids: {
        'Lactic Acid': 1000,
        'Citric Acid': 300
    },
    biogenic_amines: {
        Histamine: 3,
        Tyramine: 6
    },
    nucleic_acids_and_purines: {
        'Total Purines': 10
    },
    vitamins: {
        'Vitamin A Total': 207,
        Retinol: 190,
        'Beta-Carotene': 200,
        'Vitamin B1 (Thiamine)': 0.05,
        'Vitamin B2 (Riboflavin)': 0.33,
        'Vitamin B3 (Niacin)': 0.27,
        'Vitamin B5 (Pantothenic Acid)': 0.32,
        'Vitamin B6': 0.09,
        'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 7,
        'Vitamin B12': 1.2,
        'Vitamin D Total': 0.5,
        'Vitamin D3 (Cholecalciferol)': 0.5,
        'Vitamin E Total': 0.22,
        'Alpha-Tocopherol': 0.22,
        'Vitamin K1': 1.7,
        'Vitamin K2 (MK-4)': 5,
        Choline: 15.4
    },
    minerals: {
        Calcium: 1180,
        Iron: 0.82,
        Magnesium: 44,
        Phosphorus: 690,
        Potassium: 92,
        Sodium: 1530,
        Zinc: 2.75,
        Copper: 0.03,
        Manganese: 0.02,
        Selenium: 22.5,
        Iodine: 30,
        Fluoride: 3,
        Sulfur: 340,
        Chloride: 2300
    },
    cellular_bioactives: {
        Spermidine: 15
    },
    absorption: { Calcium: 0.32 }
};
