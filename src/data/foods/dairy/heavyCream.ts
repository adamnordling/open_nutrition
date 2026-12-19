import type { SparseFoodProfile } from '../../../types/food.ts';

export const heavyCream: SparseFoodProfile = {
    id: 'heavy_cream',
    displayName: 'Heavy Cream (36% Fat)',
    aliases: ['heavy cream', 'whipping cream', 'cream', 'double cream', 'grädde', 'vispgrädde'],
    insights: {
        family: 'Cow milk fat concentrate',
        tags: ['Fat-Soluble Vitamins', 'Butyrate', 'Low Lactose'],
        superpower:
            'Mostly milk fat, delivering vitamin A, vitamin K2 and short-chain fats with very little lactose or protein.',
        nuance: 'Very energy dense; high in saturated fat.',
        prepTip: 'Whip or add to sauces; fat helps absorb carotenoids from vegetables.'
    },
    general: {
        Calories: 340,
        Water: 57
    },
    carbohydrates: {
        'Total Carbohydrates': 2.8,
        'Total Sugars': 2.8,
        Lactose: 2.8
    },
    lipids: {
        'Total Fat': 36,
        'Saturated Fat': 23,
        'Butyric Acid (C4:0)': 1152,
        'Caproic Acid (C6:0)': 720,
        'Caprylic Acid (C8:0)': 432,
        'Capric Acid (C10:0)': 936,
        'Lauric Acid (C12:0)': 1080,
        'Myristic Acid (C14:0)': 3852,
        'Pentadecanoic Acid (C15:0)': 396,
        'Palmitic Acid (C16:0)': 9792,
        'Stearic Acid (C18:0)': 4032,
        'Arachidic Acid (C20:0)': 58,
        'Monounsaturated Fat': 10,
        'Oleic Acid (C18:1)': 8.57,
        'Palmitoleic Acid (C16:1)': 0.49,
        'Vaccenic Acid (C18:1)': 0.666,
        'Polyunsaturated Fat': 1.3,
        'Conjugated Linoleic Acid (CLA)': 176,
        'Trans Fat': 1.44,
        Cholesterol: 137,
        Phosphatidylcholine: 22.3,
        Phosphatidylethanolamine: 22.3,
        Phosphatidylserine: 6.8,
        Sphingomyelin: 22.3,
        Plasmalogens: 3.6,
        'Omega-3 Total': 0.143,
        ALA: 0.143,
        'Omega-6 Total': 0.949,
        LA: 0.949
    },
    proteins_and_aminos: {
        'Total Protein': 2.1,
        Tryptophan: 0.029,
        Threonine: 0.095,
        Isoleucine: 0.126,
        Leucine: 0.21,
        Lysine: 0.168,
        Methionine: 0.055,
        Cystine: 0.019,
        Phenylalanine: 0.105,
        Tyrosine: 0.105,
        Valine: 0.145,
        Histidine: 0.059,
        Alanine: 0.074,
        Arginine: 0.078,
        'Aspartic Acid': 0.16,
        'Glutamic Acid': 0.441,
        Glycine: 0.044,
        Proline: 0.21,
        Serine: 0.118
    },
    organic_acids: {
        'Citric Acid': 150
    },
    nucleic_acids_and_purines: {
        'Total Purines': 1
    },
    vitamins: {
        'Vitamin A Total': 413,
        Retinol: 380,
        'Beta-Carotene': 400,
        'Vitamin B1 (Thiamine)': 0.03,
        'Vitamin B2 (Riboflavin)': 0.12,
        'Vitamin B3 (Niacin)': 0.07,
        'Vitamin B5 (Pantothenic Acid)': 0.3,
        'Vitamin B6': 0.03,
        'Vitamin B7 (Biotin)': 2.5,
        'Vitamin B9 (Folate DFE)': 3,
        'Vitamin B12': 0.22,
        'Vitamin D Total': 0.5,
        'Vitamin D3 (Cholecalciferol)': 0.5,
        'Vitamin E Total': 0.9,
        'Alpha-Tocopherol': 0.9,
        'Vitamin K1': 2.7,
        'Vitamin K2 (MK-4)': 6,
        Choline: 27
    },
    minerals: {
        Calcium: 65,
        Iron: 0.03,
        Magnesium: 7,
        Phosphorus: 62,
        Potassium: 75,
        Sodium: 38,
        Zinc: 0.2,
        Copper: 0.01,
        Manganese: 0.01,
        Selenium: 1.2,
        Iodine: 12,
        Fluoride: 3,
        Sulfur: 20,
        Chloride: 90
    },
    absorption: { Calcium: 0.32 }
};
