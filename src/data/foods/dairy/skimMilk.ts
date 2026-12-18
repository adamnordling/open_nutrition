import type { SparseFoodProfile } from '../../../types/food.ts';

export const skimMilk: SparseFoodProfile = {
    id: 'skim_milk',
    displayName: 'Skim Milk (0.1% Fat)',
    aliases: ['skim milk', 'skimmed milk', 'fat free milk', 'lättmjölk', 'skummjölk', 'minimjölk'],
    insights: {
        family: 'Cow milk (Bos taurus)',
        tags: ['Calcium', 'Low Fat', 'B12', 'Riboflavin'],
        superpower: 'Same calcium, protein and B-vitamins as whole milk with almost no fat or fat-soluble vitamins.',
        nuance: 'Fat-soluble vitamins A, D and E are mostly removed unless fortified.',
        prepTip: 'Pair with a fat-containing meal to absorb the remaining carotenoids and vitamin K.'
    },
    general: {
        Calories: 34,
        Water: 90.8
    },
    carbohydrates: {
        'Total Carbohydrates': 4.9,
        'Total Sugars': 4.9,
        Lactose: 4.9
    },
    lipids: {
        'Total Fat': 0.1,
        'Saturated Fat': 0.06,
        'Butyric Acid (C4:0)': 3,
        'Caproic Acid (C6:0)': 2,
        'Caprylic Acid (C8:0)': 1,
        'Capric Acid (C10:0)': 3,
        'Lauric Acid (C12:0)': 3,
        'Myristic Acid (C14:0)': 11,
        'Pentadecanoic Acid (C15:0)': 1,
        'Palmitic Acid (C16:0)': 27,
        'Stearic Acid (C18:0)': 11,
        'Monounsaturated Fat': 0.03,
        'Oleic Acid (C18:1)': 0.026,
        'Palmitoleic Acid (C16:1)': 0.001,
        'Vaccenic Acid (C18:1)': 0.002,
        'Polyunsaturated Fat': 0.005,
        Cholesterol: 2,
        Phosphatidylcholine: 0.1,
        Phosphatidylethanolamine: 0.1,
        Sphingomyelin: 0.1,
        'Omega-3 Total': 0.001,
        ALA: 0.001,
        'Omega-6 Total': 0.004,
        LA: 0.004
    },
    proteins_and_aminos: {
        'Total Protein': 3.4,
        Tryptophan: 0.048,
        Threonine: 0.153,
        Isoleucine: 0.204,
        Leucine: 0.34,
        Lysine: 0.272,
        Methionine: 0.088,
        Cystine: 0.031,
        Phenylalanine: 0.17,
        Tyrosine: 0.17,
        Valine: 0.235,
        Histidine: 0.095,
        Alanine: 0.119,
        Arginine: 0.126,
        'Aspartic Acid': 0.258,
        'Glutamic Acid': 0.714,
        Glycine: 0.071,
        Proline: 0.34,
        Serine: 0.19
    },
    organic_acids: {
        'Citric Acid': 160
    },
    nucleic_acids_and_purines: {
        'Total Purines': 1
    },
    vitamins: {
        'Vitamin A Total': 2,
        Retinol: 2,
        'Vitamin B1 (Thiamine)': 0.045,
        'Vitamin B2 (Riboflavin)': 0.182,
        'Vitamin B3 (Niacin)': 0.09,
        'Vitamin B5 (Pantothenic Acid)': 0.38,
        'Vitamin B6': 0.04,
        'Vitamin B7 (Biotin)': 3.5,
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
        Calcium: 122,
        Iron: 0.03,
        Magnesium: 11,
        Phosphorus: 101,
        Potassium: 156,
        Sodium: 42,
        Zinc: 0.42,
        Copper: 0.01,
        Manganese: 0.003,
        Selenium: 3.1,
        Iodine: 15,
        Fluoride: 3,
        Sulfur: 32,
        Chloride: 100
    },
    cellular_bioactives: {
        Carnitine: 3,
        'Nicotinamide Riboside (NR)': 0.1
    },
    absorption: { Calcium: 0.32 }
};
