import type { SparseFoodProfile } from '../../../types/food.ts';

export const kefir: SparseFoodProfile = {
    id: 'kefir',
    displayName: 'Kefir (Whole Milk)',
    aliases: ['kefir', 'milk kefir'],
    insights: {
        family: 'Fermented cow milk',
        tags: ['Probiotic', 'Calcium', 'B12'],
        superpower:
            'Fermented with a diverse mix of bacteria and yeasts, delivering far more probiotic strains than most yoghurts.',
        nuance: 'Contains some lactose and small amounts of alcohol and carbon dioxide from the yeast.',
        prepTip: 'Shake before pouring; add fruit for a lower-sugar drinkable yoghurt.'
    },
    general: {
        Calories: 62,
        Water: 88
    },
    carbohydrates: {
        'Total Carbohydrates': 4.5,
        'Total Sugars': 3.5,
        Lactose: 3.5
    },
    lipids: {
        'Total Fat': 3.5,
        'Saturated Fat': 2.2,
        'Butyric Acid (C4:0)': 112,
        'Caproic Acid (C6:0)': 70,
        'Caprylic Acid (C8:0)': 42,
        'Capric Acid (C10:0)': 91,
        'Lauric Acid (C12:0)': 105,
        'Myristic Acid (C14:0)': 375,
        'Pentadecanoic Acid (C15:0)': 39,
        'Palmitic Acid (C16:0)': 952,
        'Stearic Acid (C18:0)': 392,
        'Arachidic Acid (C20:0)': 6,
        'Monounsaturated Fat': 0.9,
        'Oleic Acid (C18:1)': 0.771,
        'Palmitoleic Acid (C16:1)': 0.048,
        'Vaccenic Acid (C18:1)': 0.065,
        'Polyunsaturated Fat': 0.15,
        'Conjugated Linoleic Acid (CLA)': 17,
        'Trans Fat': 0.14,
        Cholesterol: 12,
        Phosphatidylcholine: 2.2,
        Phosphatidylethanolamine: 2.2,
        Phosphatidylserine: 0.7,
        Sphingomyelin: 2.2,
        Plasmalogens: 0.4,
        'Omega-3 Total': 0.017,
        ALA: 0.017,
        'Omega-6 Total': 0.11,
        LA: 0.11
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
        'Lactic Acid': 600,
        'Citric Acid': 160
    },
    nucleic_acids_and_purines: {
        'Total Purines': 2
    },
    vitamins: {
        'Vitamin A Total': 42,
        Retinol: 40,
        'Beta-Carotene': 20,
        'Vitamin B1 (Thiamine)': 0.04,
        'Vitamin B2 (Riboflavin)': 0.17,
        'Vitamin B3 (Niacin)': 0.1,
        'Vitamin B5 (Pantothenic Acid)': 0.37,
        'Vitamin B6': 0.04,
        'Vitamin B7 (Biotin)': 3.5,
        'Vitamin B9 (Folate DFE)': 8,
        'Vitamin B12': 0.4,
        'Vitamin D Total': 0.1,
        'Vitamin D3 (Cholecalciferol)': 0.1,
        'Vitamin E Total': 0.07,
        'Alpha-Tocopherol': 0.07,
        'Vitamin K1': 0.5,
        'Vitamin K2 (MK-4)': 0.5,
        Choline: 16
    },
    minerals: {
        Calcium: 120,
        Iron: 0.03,
        Magnesium: 12,
        Phosphorus: 93,
        Potassium: 150,
        Sodium: 40,
        Zinc: 0.4,
        Copper: 0.01,
        Manganese: 0.003,
        Selenium: 3,
        Iodine: 15,
        Fluoride: 3,
        Sulfur: 32,
        Chloride: 100
    },
    cellular_bioactives: {
        Carnitine: 3
    },
    absorption: { Calcium: 0.32 }
};
