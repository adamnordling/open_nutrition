import type { SparseFoodProfile } from '../../../types/food.ts';

export const trout: SparseFoodProfile = {
    id: 'trout',
    displayName: 'Rainbow Trout, Farmed (Cooked)',
    aliases: ['trout', 'rainbow trout', 'öring', 'regnbågslax', 'forell'],
    insights: {
        family: 'Oncorhynchus mykiss (freshwater fish)',
        tags: ['EPA and DHA', 'B12', 'Vitamin D', 'Potassium'],
        superpower: 'A milder oily fish with solid omega-3, B12, vitamin D and potassium.',
        nuance: 'Farmed fish omega-3 depends on feed; contaminants are generally low.',
        prepTip: 'Bake or pan-fry with skin on; do not overcook.'
    },
    general: {
        Calories: 168,
        Water: 66
    },
    lipids: {
        'Total Fat': 7.2,
        'Saturated Fat': 1.9,
        'Myristic Acid (C14:0)': 285,
        'Palmitic Acid (C16:0)': 1083,
        'Stearic Acid (C18:0)': 285,
        'Monounsaturated Fat': 2,
        'Oleic Acid (C18:1)': 1.2,
        'Palmitoleic Acid (C16:1)': 0.2,
        'Polyunsaturated Fat': 2.4,
        'Trans Fat': 0.07,
        Cholesterol: 73,
        Phosphatidylcholine: 332,
        Phosphatidylethanolamine: 143,
        Phosphatidylserine: 46,
        Sphingomyelin: 46,
        Plasmalogens: 23,
        'Omega-3 Total': 1.4,
        ALA: 0.2,
        EPA: 0.2,
        DHA: 0.8,
        DPA: 0.2,
        'Omega-6 Total': 0.7,
        LA: 0.6,
        AA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 23.8,
        Tryptophan: 0.269,
        Threonine: 1.047,
        Isoleucine: 1.095,
        Leucine: 1.928,
        Lysine: 2.19,
        Methionine: 0.707,
        Cystine: 0.262,
        Phenylalanine: 0.928,
        Tyrosine: 0.809,
        Valine: 1.214,
        Histidine: 0.69,
        Alanine: 1.428,
        Arginine: 1.428,
        'Aspartic Acid': 2.428,
        'Glutamic Acid': 3.546,
        Glycine: 1.142,
        Proline: 0.833,
        Serine: 0.952
    },
    biogenic_amines: {
        Histamine: 1,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 300
    },
    vitamins: {
        'Vitamin B3 (Niacin)': 7,
        'Vitamin B12': 4.5,
        'Vitamin D Total': 4,
        'Vitamin D3 (Cholecalciferol)': 4
    },
    minerals: {
        Iron: 0.3,
        Magnesium: 30,
        Phosphorus: 260,
        Potassium: 480,
        Sodium: 60,
        Selenium: 13,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 226,
        Chloride: 90
    },
    cellular_bioactives: {
        Inositol: 15
    },
    contaminants: {
        Mercury: 7,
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
