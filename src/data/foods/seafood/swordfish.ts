import type { SparseFoodProfile } from '../../../types/food.ts';

export const swordfish: SparseFoodProfile = {
    id: 'swordfish',
    displayName: 'Swordfish (Cooked)',
    aliases: ['swordfish', 'svärdfisk'],
    insights: {
        family: 'Xiphias gladius (large predatory fish)',
        tags: ['Selenium', 'Lean Protein', 'High Mercury'],
        superpower: 'High in selenium, protein and vitamin D.',
        nuance: 'One of the highest-mercury fish (about 100 mcg per 100 g); pregnant people and children should avoid it.',
        prepTip: 'Limit to occasional servings and avoid it in pregnancy.'
    },
    general: {
        Calories: 172,
        Water: 65
    },
    lipids: {
        'Total Fat': 6,
        'Saturated Fat': 1.6,
        'Myristic Acid (C14:0)': 240,
        'Palmitic Acid (C16:0)': 912,
        'Stearic Acid (C18:0)': 240,
        'Monounsaturated Fat': 2.4,
        'Oleic Acid (C18:1)': 1.44,
        'Palmitoleic Acid (C16:1)': 0.24,
        'Polyunsaturated Fat': 1.3,
        'Trans Fat': 0.06,
        Cholesterol: 66,
        Phosphatidylcholine: 290,
        Phosphatidylethanolamine: 125,
        Phosphatidylserine: 41,
        Sphingomyelin: 41,
        Plasmalogens: 20,
        'Omega-3 Total': 0.55,
        ALA: 0.05,
        EPA: 0.1,
        DHA: 0.3,
        DPA: 0.1,
        'Omega-6 Total': 0.2,
        LA: 0.1,
        AA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 27,
        Tryptophan: 0.305,
        Threonine: 1.188,
        Isoleucine: 1.242,
        Leucine: 2.187,
        Lysine: 2.484,
        Methionine: 0.802,
        Cystine: 0.297,
        Phenylalanine: 1.053,
        Tyrosine: 0.918,
        Valine: 1.377,
        Histidine: 0.783,
        Alanine: 1.62,
        Arginine: 1.62,
        'Aspartic Acid': 2.754,
        'Glutamic Acid': 4.023,
        Glycine: 1.296,
        Proline: 0.945,
        Serine: 1.08
    },
    biogenic_amines: {
        Histamine: 1,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 150
    },
    vitamins: {
        'Vitamin B12': 2,
        'Vitamin D Total': 14,
        'Vitamin D3 (Cholecalciferol)': 14
    },
    minerals: {
        Selenium: 63,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 257,
        Chloride: 75
    },
    cellular_bioactives: {
        Inositol: 15
    },
    contaminants: {
        Mercury: 100,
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
