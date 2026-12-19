import type { SparseFoodProfile } from '../../../types/food.ts';

export const brie: SparseFoodProfile = {
    id: 'brie',
    displayName: 'Brie',
    aliases: ['brie', 'brie cheese', 'camembert', 'vitmögelost'],
    insights: {
        family: 'Bloomy-rind cow-milk cheese',
        tags: ['Riboflavin', 'Folate', 'Pantothenic Acid'],
        superpower:
            'A soft cheese with notable riboflavin, pantothenic acid and folate from its mold-ripening cultures.',
        nuance: 'Pregnant people are advised to avoid unpasteurized soft cheeses because of Listeria risk.',
        prepTip: 'Serve at room temperature; the rind is edible.'
    },
    general: {
        Calories: 334,
        Water: 48.4
    },
    carbohydrates: {
        'Total Carbohydrates': 0.5,
        'Total Sugars': 0.5,
        Lactose: 0.5
    },
    lipids: {
        'Total Fat': 27.7,
        'Saturated Fat': 17.4,
        'Butyric Acid (C4:0)': 886,
        'Caproic Acid (C6:0)': 554,
        'Caprylic Acid (C8:0)': 332,
        'Capric Acid (C10:0)': 720,
        'Lauric Acid (C12:0)': 831,
        'Myristic Acid (C14:0)': 2964,
        'Pentadecanoic Acid (C15:0)': 305,
        'Palmitic Acid (C16:0)': 7534,
        'Stearic Acid (C18:0)': 3102,
        'Arachidic Acid (C20:0)': 44,
        'Monounsaturated Fat': 8,
        'Oleic Acid (C18:1)': 6.856,
        'Palmitoleic Acid (C16:1)': 0.377,
        'Vaccenic Acid (C18:1)': 0.512,
        'Polyunsaturated Fat': 0.8,
        'Conjugated Linoleic Acid (CLA)': 136,
        'Trans Fat': 1.11,
        Cholesterol: 100,
        Phosphatidylcholine: 17.2,
        Phosphatidylethanolamine: 17.2,
        Phosphatidylserine: 5.3,
        Sphingomyelin: 17.2,
        Plasmalogens: 2.8,
        'Omega-3 Total': 0.088,
        ALA: 0.088,
        'Omega-6 Total': 0.584,
        LA: 0.584
    },
    proteins_and_aminos: {
        'Total Protein': 20.8,
        Tryptophan: 0.291,
        Threonine: 0.936,
        Isoleucine: 1.248,
        Leucine: 2.08,
        Lysine: 1.664,
        Methionine: 0.541,
        Cystine: 0.187,
        Phenylalanine: 1.04,
        Tyrosine: 1.04,
        Valine: 1.435,
        Histidine: 0.582,
        Alanine: 0.728,
        Arginine: 0.77,
        'Aspartic Acid': 1.581,
        'Glutamic Acid': 4.368,
        Glycine: 0.437,
        Proline: 2.08,
        Serine: 1.165
    },
    organic_acids: {
        'Lactic Acid': 600,
        'Citric Acid': 250
    },
    biogenic_amines: {
        Histamine: 1,
        Tyramine: 1
    },
    nucleic_acids_and_purines: {
        'Total Purines': 8
    },
    vitamins: {
        'Vitamin A Total': 173,
        Retinol: 173,
        'Vitamin B1 (Thiamine)': 0.07,
        'Vitamin B2 (Riboflavin)': 0.52,
        'Vitamin B3 (Niacin)': 0.38,
        'Vitamin B5 (Pantothenic Acid)': 1.36,
        'Vitamin B6': 0.23,
        'Vitamin B7 (Biotin)': 5,
        'Vitamin B9 (Folate DFE)': 65,
        'Vitamin B12': 1.65,
        'Vitamin D Total': 0.5,
        'Vitamin D3 (Cholecalciferol)': 0.5,
        'Vitamin E Total': 0.24,
        'Alpha-Tocopherol': 0.24,
        'Vitamin K1': 2,
        'Vitamin K2 (MK-4)': 8,
        Choline: 15
    },
    minerals: {
        Calcium: 184,
        Iron: 0.5,
        Magnesium: 20,
        Phosphorus: 188,
        Potassium: 152,
        Sodium: 629,
        Zinc: 2.38,
        Copper: 0.02,
        Manganese: 0.03,
        Selenium: 14.5,
        Iodine: 25,
        Fluoride: 3,
        Sulfur: 198,
        Chloride: 970
    },
    cellular_bioactives: {
        Spermidine: 6
    },
    absorption: { Calcium: 0.32 }
};
