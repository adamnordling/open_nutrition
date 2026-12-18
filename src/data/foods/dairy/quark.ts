import type { SparseFoodProfile } from '../../../types/food.ts';

export const quark: SparseFoodProfile = {
    id: 'quark',
    displayName: 'Quark (Low Fat, 0.2%)',
    aliases: ['quark', 'kvarg', 'fromage frais', 'curd quark'],
    insights: {
        family: 'Fresh acid-set cow-milk cheese',
        tags: ['High Protein', 'Vitamin K2 (MK-9)', 'Low Fat'],
        superpower: 'High-protein fresh cheese with bacterial vitamin K2 (MK-9) produced by its starter cultures.',
        nuance: 'Moderately high in lactose and phosphorus relative to calcium.',
        prepTip: 'Eat with fruit, or use in baking and dips in place of cream cheese.'
    },
    general: {
        Calories: 67,
        Water: 80
    },
    carbohydrates: {
        'Total Carbohydrates': 3.8,
        'Total Sugars': 3.5,
        Lactose: 3.5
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
        'Total Protein': 12,
        Tryptophan: 0.168,
        Threonine: 0.54,
        Isoleucine: 0.72,
        Leucine: 1.2,
        Lysine: 0.96,
        Methionine: 0.312,
        Cystine: 0.108,
        Phenylalanine: 0.6,
        Tyrosine: 0.6,
        Valine: 0.828,
        Histidine: 0.336,
        Alanine: 0.42,
        Arginine: 0.444,
        'Aspartic Acid': 0.912,
        'Glutamic Acid': 2.52,
        Glycine: 0.252,
        Proline: 1.2,
        Serine: 0.672
    },
    organic_acids: {
        'Lactic Acid': 700,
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
        'Vitamin B3 (Niacin)': 0.1,
        'Vitamin B5 (Pantothenic Acid)': 0.4,
        'Vitamin B6': 0.06,
        'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 10,
        'Vitamin B12': 0.5,
        'Vitamin D Total': 0.1,
        'Vitamin D3 (Cholecalciferol)': 0.1,
        'Vitamin E Total': 0.01,
        'Alpha-Tocopherol': 0.01,
        'Vitamin K1': 0.1,
        'Vitamin K2 (MK-9)': 20,
        Choline: 18
    },
    minerals: {
        Calcium: 100,
        Iron: 0.1,
        Magnesium: 11,
        Phosphorus: 170,
        Potassium: 150,
        Sodium: 40,
        Zinc: 0.6,
        Copper: 0.01,
        Manganese: 0.01,
        Selenium: 8,
        Iodine: 20,
        Fluoride: 3,
        Sulfur: 114,
        Chloride: 80
    },
    absorption: { Calcium: 0.32 }
};
