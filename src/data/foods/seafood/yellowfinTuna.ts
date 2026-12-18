import type { SparseFoodProfile } from '../../../types/food.ts';

export const yellowfinTuna: SparseFoodProfile = {
    id: 'yellowfin_tuna',
    displayName: 'Yellowfin Tuna (Cooked)',
    aliases: ['yellowfin tuna', 'ahi tuna', 'ahi', 'fresh tuna', 'tuna steak'],
    insights: {
        family: 'Thunnus albacares (large predatory fish)',
        tags: ['Niacin', 'Selenium', 'Lean Protein', 'Moderate Mercury'],
        superpower: 'Very lean, high-protein fish with exceptional niacin (about 18 mg) and selenium.',
        nuance: 'Moderate mercury (about 35 mcg per 100 g); limit frequent large servings.',
        prepTip: 'Sear briefly and keep the center rare to retain moisture.'
    },
    general: {
        Calories: 139,
        Water: 70
    },
    lipids: {
        'Total Fat': 1.1,
        'Saturated Fat': 0.3,
        'Myristic Acid (C14:0)': 45,
        'Palmitic Acid (C16:0)': 171,
        'Stearic Acid (C18:0)': 45,
        'Monounsaturated Fat': 0.2,
        'Oleic Acid (C18:1)': 0.12,
        'Palmitoleic Acid (C16:1)': 0.02,
        'Polyunsaturated Fat': 0.4,
        'Trans Fat': 0.01,
        Cholesterol: 49,
        Phosphatidylcholine: 119,
        Phosphatidylethanolamine: 51,
        Phosphatidylserine: 17,
        Sphingomyelin: 17,
        Plasmalogens: 8,
        'Omega-3 Total': 0.33,
        ALA: 0.01,
        EPA: 0.1,
        DHA: 0.2,
        DPA: 0.02,
        'Omega-6 Total': 0.07,
        LA: 0.02,
        AA: 0.05
    },
    proteins_and_aminos: {
        'Total Protein': 29.1,
        Tryptophan: 0.329,
        Threonine: 1.28,
        Isoleucine: 1.339,
        Leucine: 2.357,
        Lysine: 2.677,
        Methionine: 0.864,
        Cystine: 0.32,
        Phenylalanine: 1.135,
        Tyrosine: 0.989,
        Valine: 1.484,
        Histidine: 0.844,
        Alanine: 1.746,
        Arginine: 1.746,
        'Aspartic Acid': 2.968,
        'Glutamic Acid': 4.336,
        Glycine: 1.397,
        Proline: 1.019,
        Serine: 1.164
    },
    biogenic_amines: {
        Histamine: 2,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 160
    },
    vitamins: {
        'Vitamin B3 (Niacin)': 18,
        'Vitamin B12': 2.2,
        'Vitamin D Total': 5,
        'Vitamin D3 (Cholecalciferol)': 5
    },
    minerals: {
        Selenium: 108,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 276,
        Chloride: 75
    },
    cellular_bioactives: {
        Inositol: 15
    },
    contaminants: {
        Mercury: 35,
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
