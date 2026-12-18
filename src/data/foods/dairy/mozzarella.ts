import type { SparseFoodProfile } from '../../../types/food.ts';

export const mozzarella: SparseFoodProfile = {
    id: 'mozzarella',
    displayName: 'Mozzarella (Whole Milk)',
    aliases: ['mozzarella', 'mozzarella cheese', 'fresh mozzarella', 'buffalo mozzarella'],
    insights: {
        family: 'Fresh pasta-filata cow-milk cheese',
        tags: ['Protein', 'Calcium', 'Mild'],
        superpower: 'A mild, moist cheese lower in sodium and fat than aged cheeses, with solid protein and B12.',
        nuance: 'Lower in vitamin K2 and calcium than hard cheeses; fresh styles have more lactose.',
        prepTip: 'Best fresh within days; pair with tomato and olive oil for lycopene absorption.'
    },
    general: {
        Calories: 300,
        Water: 50
    },
    carbohydrates: {
        'Total Carbohydrates': 2.2,
        'Total Sugars': 1,
        Lactose: 1
    },
    lipids: {
        'Total Fat': 22.4,
        'Saturated Fat': 13.2,
        'Butyric Acid (C4:0)': 717,
        'Caproic Acid (C6:0)': 448,
        'Caprylic Acid (C8:0)': 269,
        'Capric Acid (C10:0)': 582,
        'Lauric Acid (C12:0)': 672,
        'Myristic Acid (C14:0)': 2397,
        'Pentadecanoic Acid (C15:0)': 246,
        'Palmitic Acid (C16:0)': 6093,
        'Stearic Acid (C18:0)': 2509,
        'Arachidic Acid (C20:0)': 36,
        'Monounsaturated Fat': 6.6,
        'Oleic Acid (C18:1)': 5.656,
        'Palmitoleic Acid (C16:1)': 0.305,
        'Vaccenic Acid (C18:1)': 0.414,
        'Polyunsaturated Fat': 0.8,
        'Conjugated Linoleic Acid (CLA)': 110,
        'Trans Fat': 0.9,
        Cholesterol: 79,
        Phosphatidylcholine: 13.9,
        Phosphatidylethanolamine: 13.9,
        Phosphatidylserine: 4.3,
        Sphingomyelin: 13.9,
        Plasmalogens: 2.2,
        'Omega-3 Total': 0.088,
        ALA: 0.088,
        'Omega-6 Total': 0.584,
        LA: 0.584
    },
    proteins_and_aminos: {
        'Total Protein': 22.2,
        Tryptophan: 0.311,
        Threonine: 0.999,
        Isoleucine: 1.332,
        Leucine: 2.22,
        Lysine: 1.776,
        Methionine: 0.577,
        Cystine: 0.2,
        Phenylalanine: 1.11,
        Tyrosine: 1.11,
        Valine: 1.532,
        Histidine: 0.622,
        Alanine: 0.777,
        Arginine: 0.821,
        'Aspartic Acid': 1.687,
        'Glutamic Acid': 4.662,
        Glycine: 0.466,
        Proline: 2.22,
        Serine: 1.243
    },
    organic_acids: {
        'Lactic Acid': 400,
        'Citric Acid': 250
    },
    biogenic_amines: {
        Histamine: 0.3,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 7
    },
    vitamins: {
        'Vitamin A Total': 178,
        Retinol: 174,
        'Beta-Carotene': 50,
        'Vitamin B1 (Thiamine)': 0.03,
        'Vitamin B2 (Riboflavin)': 0.28,
        'Vitamin B3 (Niacin)': 0.1,
        'Vitamin B5 (Pantothenic Acid)': 0.13,
        'Vitamin B6': 0.04,
        'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 7,
        'Vitamin B12': 2.28,
        'Vitamin D Total': 0.3,
        'Vitamin D3 (Cholecalciferol)': 0.3,
        'Vitamin E Total': 0.19,
        'Alpha-Tocopherol': 0.19,
        'Vitamin K1': 2.3,
        'Vitamin K2 (MK-4)': 7,
        Choline: 15
    },
    minerals: {
        Calcium: 505,
        Iron: 0.44,
        Magnesium: 20,
        Phosphorus: 354,
        Potassium: 76,
        Sodium: 627,
        Zinc: 2.9,
        Copper: 0.01,
        Manganese: 0.03,
        Selenium: 17,
        Iodine: 20,
        Fluoride: 3,
        Sulfur: 211,
        Chloride: 950
    },
    absorption: { Calcium: 0.32 }
};
