import type { SparseFoodProfile } from '../../../types/food.ts';

export const beefHeart: SparseFoodProfile = {
    id: 'beef_heart',
    displayName: 'Beef Heart (Cooked)',
    aliases: ['beef heart', 'ox heart', 'nötthjärta', 'hjärta'],
    insights: {
        family: 'Bos taurus (organ meat)',
        tags: ['CoQ10', 'B12', 'Iron', 'Plasmalogens'],
        superpower:
            'A lean muscle organ with the highest coenzyme Q10 of common foods, plus B12, heme iron, riboflavin and plasmalogens.',
        nuance: 'High in cholesterol and purines; tougher than most meat if overcooked.',
        prepTip: 'Slice thin and sear, or slow-cook; trim the hard fat and valves.'
    },
    general: {
        Calories: 165,
        Water: 67
    },
    lipids: {
        'Total Fat': 4.7,
        'Saturated Fat': 1.5,
        'Myristic Acid (C14:0)': 45,
        'Palmitic Acid (C16:0)': 600,
        'Stearic Acid (C18:0)': 675,
        'Monounsaturated Fat': 1,
        'Oleic Acid (C18:1)': 0.6,
        'Palmitoleic Acid (C16:1)': 0.1,
        'Polyunsaturated Fat': 1,
        'Trans Fat': 0.05,
        Cholesterol: 212,
        Phosphatidylcholine: 1500,
        Phosphatidylethanolamine: 645,
        Phosphatidylserine: 210,
        Sphingomyelin: 210,
        Plasmalogens: 105,
        'Omega-3 Total': 0.08,
        ALA: 0.04,
        EPA: 0.01,
        DHA: 0.03,
        'Omega-6 Total': 0.9,
        LA: 0.7,
        AA: 0.2
    },
    proteins_and_aminos: {
        'Total Protein': 28.5,
        Tryptophan: 0.37,
        Threonine: 1.225,
        Isoleucine: 1.368,
        Leucine: 2.679,
        Lysine: 2.195,
        Methionine: 0.741,
        Cystine: 0.456,
        Phenylalanine: 1.51,
        Tyrosine: 1.14,
        Valine: 1.738,
        Histidine: 0.769,
        Alanine: 1.681,
        Arginine: 1.738,
        'Aspartic Acid': 2.679,
        'Glutamic Acid': 3.676,
        Glycine: 1.653,
        Proline: 1.425,
        Serine: 1.339
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 150
    },
    vitamins: {
        'Vitamin A Total': 9,
        Retinol: 9,
        'Vitamin B2 (Riboflavin)': 1.1,
        'Vitamin B3 (Niacin)': 7.5,
        'Vitamin B5 (Pantothenic Acid)': 2.5,
        'Vitamin B6': 0.3,
        'Vitamin B9 (Folate DFE)': 3,
        'Vitamin B12': 10,
        'Vitamin C': 4,
        Choline: 190
    },
    minerals: {
        Iron: 6.4,
        Magnesium: 22,
        Phosphorus: 230,
        Potassium: 280,
        Sodium: 70,
        Zinc: 3,
        Selenium: 36,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 271,
        Chloride: 105
    },
    cellular_bioactives: {
        'Coenzyme Q10': 11,
        Creatine: 250,
        Carnitine: 20,
        Inositol: 40
    },
    antioxidants: {
        Glutathione: 20
    },
    contaminants: {
        Mercury: 1,
        'Inorganic Arsenic': 0.5,
        Cadmium: 5,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.2,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
