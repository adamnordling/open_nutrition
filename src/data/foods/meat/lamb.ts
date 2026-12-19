import type { SparseFoodProfile } from '../../../types/food.ts';

export const lamb: SparseFoodProfile = {
    id: 'lamb',
    displayName: 'Lamb Leg (Roasted, Lean)',
    aliases: ['lamb', 'lamb leg', 'roast lamb', 'lamm', 'lammkött'],
    insights: {
        family: 'Ovis aries (red meat)',
        tags: ['Carnitine', 'Zinc', 'B12', 'Iron'],
        superpower:
            'The richest common food in carnitine (about 190 mg per 100 g), plus heme iron, zinc, B12 and selenium.',
        nuance: 'Higher in saturated fat and branched-chain fats than lean poultry; grass-fed lamb has more omega-3 and CLA.',
        prepTip: 'Cook leg to medium and rest; trim visible fat to cut saturated fat.'
    },
    general: {
        Calories: 191,
        Water: 63
    },
    lipids: {
        'Total Fat': 8,
        'Saturated Fat': 3.4,
        'Myristic Acid (C14:0)': 510,
        'Palmitic Acid (C16:0)': 1938,
        'Stearic Acid (C18:0)': 510,
        'Monounsaturated Fat': 3.3,
        'Oleic Acid (C18:1)': 1.98,
        'Palmitoleic Acid (C16:1)': 0.33,
        'Polyunsaturated Fat': 0.6,
        'Trans Fat': 0.08,
        Cholesterol: 90,
        Phosphatidylcholine: 360,
        Phosphatidylethanolamine: 155,
        Phosphatidylserine: 50,
        Sphingomyelin: 50,
        Plasmalogens: 25,
        'Omega-3 Total': 0.12,
        ALA: 0.1,
        EPA: 0.01,
        DHA: 0.01,
        'Omega-6 Total': 0.45,
        LA: 0.35,
        AA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 28,
        Tryptophan: 0.316,
        Threonine: 1.232,
        Isoleucine: 1.288,
        Leucine: 2.268,
        Lysine: 2.576,
        Methionine: 0.832,
        Cystine: 0.308,
        Phenylalanine: 1.092,
        Tyrosine: 0.952,
        Valine: 1.428,
        Histidine: 0.812,
        Alanine: 1.68,
        Arginine: 1.68,
        'Aspartic Acid': 2.856,
        'Glutamic Acid': 4.172,
        Glycine: 1.344,
        Proline: 0.98,
        Serine: 1.12
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 130
    },
    vitamins: {
        'Vitamin B2 (Riboflavin)': 0.25,
        'Vitamin B3 (Niacin)': 6,
        'Vitamin B5 (Pantothenic Acid)': 0.7,
        'Vitamin B6': 0.15,
        'Vitamin B12': 2.5,
        Choline: 90
    },
    minerals: {
        Iron: 1.8,
        Magnesium: 25,
        Phosphorus: 190,
        Potassium: 270,
        Sodium: 60,
        Zinc: 4.5,
        Selenium: 25,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 266,
        Chloride: 90
    },
    cellular_bioactives: {
        'Coenzyme Q10': 2,
        Creatine: 350,
        Carnosine: 150,
        Carnitine: 190,
        Inositol: 15
    },
    contaminants: {
        Mercury: 1,
        'Inorganic Arsenic': 0.5,
        Cadmium: 1,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.18,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
