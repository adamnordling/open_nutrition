import type { SparseFoodProfile } from '../../../types/food.ts';

export const chickenHeart: SparseFoodProfile = {
    id: 'chicken_heart',
    displayName: 'Chicken Heart (Cooked)',
    aliases: ['chicken heart', 'chicken hearts', 'kycklinghjärta'],
    insights: {
        family: 'Gallus gallus (organ meat)',
        tags: ['CoQ10', 'B12', 'Iron', 'Zinc'],
        superpower: 'Inexpensive muscle organ with iron, zinc, B12 and coenzyme Q10.',
        nuance: 'High in cholesterol and purines.',
        prepTip: 'Pan-fry or grill on skewers; trim the top vessels.'
    },
    general: {
        Calories: 185,
        Water: 66
    },
    lipids: {
        'Total Fat': 7.9,
        'Saturated Fat': 2.5,
        'Myristic Acid (C14:0)': 75,
        'Palmitic Acid (C16:0)': 1000,
        'Stearic Acid (C18:0)': 1125,
        'Monounsaturated Fat': 2.7,
        'Oleic Acid (C18:1)': 1.62,
        'Palmitoleic Acid (C16:1)': 0.27,
        'Polyunsaturated Fat': 1.8,
        'Trans Fat': 0.08,
        Cholesterol: 242,
        Phosphatidylcholine: 1500,
        Phosphatidylethanolamine: 645,
        Phosphatidylserine: 210,
        Sphingomyelin: 210,
        Plasmalogens: 105,
        'Omega-3 Total': 0.14,
        ALA: 0.1,
        EPA: 0.01,
        DHA: 0.03,
        'Omega-6 Total': 1.7,
        LA: 1.5,
        AA: 0.2
    },
    proteins_and_aminos: {
        'Total Protein': 26,
        Tryptophan: 0.338,
        Threonine: 1.118,
        Isoleucine: 1.248,
        Leucine: 2.444,
        Lysine: 2.002,
        Methionine: 0.676,
        Cystine: 0.416,
        Phenylalanine: 1.378,
        Tyrosine: 1.04,
        Valine: 1.586,
        Histidine: 0.702,
        Alanine: 1.534,
        Arginine: 1.586,
        'Aspartic Acid': 2.444,
        'Glutamic Acid': 3.354,
        Glycine: 1.508,
        Proline: 1.3,
        Serine: 1.222
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 200
    },
    vitamins: {
        'Vitamin A Total': 11,
        Retinol: 11,
        'Vitamin B2 (Riboflavin)': 1.1,
        'Vitamin B3 (Niacin)': 5.2,
        'Vitamin B5 (Pantothenic Acid)': 2.5,
        'Vitamin B6': 0.3,
        'Vitamin B9 (Folate DFE)': 80,
        'Vitamin B12': 7.3,
        'Vitamin C': 3,
        Choline: 130
    },
    minerals: {
        Iron: 6,
        Magnesium: 20,
        Phosphorus: 200,
        Potassium: 200,
        Sodium: 60,
        Zinc: 7.3,
        Selenium: 30,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 247,
        Chloride: 90
    },
    cellular_bioactives: {
        'Coenzyme Q10': 9,
        Creatine: 200,
        Carnitine: 15,
        Inositol: 40
    },
    antioxidants: {
        Glutathione: 20
    },
    contaminants: {
        Mercury: 1,
        'Inorganic Arsenic': 0.5,
        Cadmium: 2,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.2,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
