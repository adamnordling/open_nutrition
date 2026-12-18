import type { SparseFoodProfile } from '../../../types/food.ts';

export const pike: SparseFoodProfile = {
    id: 'pike',
    displayName: 'Northern Pike (Cooked)',
    aliases: ['pike', 'northern pike', 'gädda'],
    insights: {
        family: 'Esox lucius (freshwater predatory fish)',
        tags: ['Lean Protein', 'High Mercury', 'Freshwater'],
        superpower: 'A very lean, high-protein freshwater fish.',
        nuance: 'Long-lived predator that accumulates mercury (about 40 mcg per 100 g) and other contaminants; limit intake.',
        prepTip: 'Poach or bake whole fish; watch for fine bones.'
    },
    general: {
        Calories: 113,
        Water: 73
    },
    lipids: {
        'Total Fat': 1,
        'Saturated Fat': 0.2,
        'Myristic Acid (C14:0)': 30,
        'Palmitic Acid (C16:0)': 114,
        'Stearic Acid (C18:0)': 30,
        'Monounsaturated Fat': 0.2,
        'Oleic Acid (C18:1)': 0.12,
        'Palmitoleic Acid (C16:1)': 0.02,
        'Polyunsaturated Fat': 0.3,
        'Trans Fat': 0.01,
        Cholesterol: 75,
        Phosphatidylcholine: 115,
        Phosphatidylethanolamine: 49,
        Phosphatidylserine: 16,
        Sphingomyelin: 16,
        Plasmalogens: 8,
        'Omega-3 Total': 0.18,
        ALA: 0.01,
        EPA: 0.05,
        DHA: 0.1,
        DPA: 0.02,
        'Omega-6 Total': 0.06,
        LA: 0.02,
        AA: 0.04
    },
    proteins_and_aminos: {
        'Total Protein': 24.6,
        Tryptophan: 0.278,
        Threonine: 1.082,
        Isoleucine: 1.132,
        Leucine: 1.993,
        Lysine: 2.263,
        Methionine: 0.731,
        Cystine: 0.271,
        Phenylalanine: 0.959,
        Tyrosine: 0.836,
        Valine: 1.255,
        Histidine: 0.713,
        Alanine: 1.476,
        Arginine: 1.476,
        'Aspartic Acid': 2.509,
        'Glutamic Acid': 3.665,
        Glycine: 1.181,
        Proline: 0.861,
        Serine: 0.984
    },
    biogenic_amines: {
        Histamine: 1,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 150
    },
    vitamins: {
        'Vitamin B12': 3
    },
    minerals: {
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 234,
        Chloride: 75
    },
    cellular_bioactives: {
        Inositol: 15
    },
    contaminants: {
        Mercury: 40,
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
