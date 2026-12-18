import type { SparseFoodProfile } from '../../../types/food.ts';

export const crab: SparseFoodProfile = {
    id: 'crab',
    displayName: 'Crab (Cooked)',
    aliases: ['crab', 'crab meat', 'blue crab', 'krabba', 'krabbkött'],
    insights: {
        family: 'Brachyura (crustacean)',
        tags: ['Zinc', 'B12', 'Copper', 'Lean Protein'],
        superpower: 'Lean shellfish with zinc, copper, B12 and selenium, low in fat.',
        nuance: 'Brown crab meat is higher in cadmium; shellfish allergen.',
        prepTip: 'Pick fresh white claw meat for the lowest cadmium and fat.'
    },
    general: {
        Calories: 102,
        Water: 77.4
    },
    lipids: {
        'Total Fat': 1.1,
        'Saturated Fat': 0.2,
        'Myristic Acid (C14:0)': 30,
        'Palmitic Acid (C16:0)': 114,
        'Stearic Acid (C18:0)': 30,
        'Monounsaturated Fat': 0.2,
        'Oleic Acid (C18:1)': 0.12,
        'Palmitoleic Acid (C16:1)': 0.02,
        'Polyunsaturated Fat': 0.5,
        'Trans Fat': 0.01,
        Cholesterol: 97,
        Phosphatidylcholine: 119,
        Phosphatidylethanolamine: 51,
        Phosphatidylserine: 17,
        Sphingomyelin: 17,
        Plasmalogens: 8,
        'Omega-3 Total': 0.34,
        ALA: 0.02,
        EPA: 0.2,
        DHA: 0.1,
        DPA: 0.02,
        'Omega-6 Total': 0.06,
        LA: 0.02,
        AA: 0.04
    },
    proteins_and_aminos: {
        'Total Protein': 20.2,
        Tryptophan: 0.228,
        Threonine: 0.889,
        Isoleucine: 0.929,
        Leucine: 1.636,
        Lysine: 1.858,
        Methionine: 0.6,
        Cystine: 0.222,
        Phenylalanine: 0.788,
        Tyrosine: 0.687,
        Valine: 1.03,
        Histidine: 0.586,
        Alanine: 1.212,
        Arginine: 1.212,
        'Aspartic Acid': 2.06,
        'Glutamic Acid': 3.01,
        Glycine: 0.97,
        Proline: 0.707,
        Serine: 0.808,
        Taurine: 0.2
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 150
    },
    vitamins: {
        'Vitamin A Total': 2,
        Retinol: 2,
        'Vitamin B1 (Thiamine)': 0.1,
        'Vitamin B2 (Riboflavin)': 0.1,
        'Vitamin B3 (Niacin)': 3,
        'Vitamin B5 (Pantothenic Acid)': 0.6,
        'Vitamin B6': 0.2,
        'Vitamin B9 (Folate DFE)': 50,
        'Vitamin B12': 10,
        'Vitamin C': 3,
        'Vitamin E Total': 2,
        'Alpha-Tocopherol': 2,
        Choline: 78
    },
    minerals: {
        Calcium: 89,
        Iron: 0.8,
        Magnesium: 41,
        Phosphorus: 229,
        Potassium: 329,
        Sodium: 395,
        Zinc: 4.3,
        Copper: 0.7,
        Manganese: 0.1,
        Selenium: 40,
        Iodine: 40,
        Molybdenum: 2,
        Fluoride: 50,
        Sulfur: 192,
        Chloride: 593
    },
    cellular_bioactives: {
        'Coenzyme Q10': 1,
        Creatine: 30,
        Carnitine: 3,
        Inositol: 15
    },
    contaminants: {
        Mercury: 8,
        'Inorganic Arsenic': 0.5,
        Cadmium: 20,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.18,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
