import type { SparseFoodProfile } from '../../../types/food.ts';

export const sardines: SparseFoodProfile = {
    id: 'sardines',
    displayName: 'Sardines (Canned in Oil, With Bones)',
    aliases: ['sardines', 'sardine', 'canned sardines', 'sardiner'],
    insights: {
        family: 'Sardina pilchardus (small oily fish)',
        tags: ['EPA and DHA', 'Calcium', 'B12', 'Vitamin D'],
        superpower:
            'Eaten whole with soft bones, they supply calcium (about 380 mg), B12, selenium, vitamin D and marine omega-3 for little mercury.',
        nuance: 'High in purines and sodium when canned; histamine builds up if the fish is not kept cold.',
        prepTip: 'Choose sardines packed in olive oil or water and eat the bones for the calcium.'
    },
    general: {
        Calories: 208,
        Water: 59.6
    },
    lipids: {
        'Total Fat': 11.5,
        'Saturated Fat': 1.5,
        'Myristic Acid (C14:0)': 225,
        'Palmitic Acid (C16:0)': 855,
        'Stearic Acid (C18:0)': 225,
        'Monounsaturated Fat': 3.9,
        'Oleic Acid (C18:1)': 2.34,
        'Palmitoleic Acid (C16:1)': 0.39,
        'Polyunsaturated Fat': 5.1,
        'Trans Fat': 0.12,
        Cholesterol: 142,
        Phosphatidylcholine: 483,
        Phosphatidylethanolamine: 208,
        Phosphatidylserine: 68,
        Sphingomyelin: 68,
        Plasmalogens: 34,
        'Omega-3 Total': 1.18,
        ALA: 0.1,
        EPA: 0.47,
        DHA: 0.51,
        DPA: 0.1,
        'Omega-6 Total': 1.4,
        LA: 1.3,
        AA: 0.1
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
        Histamine: 1.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 350
    },
    vitamins: {
        'Vitamin A Total': 32,
        Retinol: 32,
        'Vitamin B1 (Thiamine)': 0.08,
        'Vitamin B2 (Riboflavin)': 0.23,
        'Vitamin B3 (Niacin)': 5.2,
        'Vitamin B5 (Pantothenic Acid)': 0.64,
        'Vitamin B6': 0.17,
        'Vitamin B7 (Biotin)': 5,
        'Vitamin B9 (Folate DFE)': 10,
        'Vitamin B12': 8.9,
        'Vitamin D Total': 4.8,
        'Vitamin D3 (Cholecalciferol)': 4.8,
        'Vitamin E Total': 2,
        'Alpha-Tocopherol': 2,
        'Vitamin K1': 2.6,
        Choline: 82
    },
    minerals: {
        Calcium: 382,
        Iron: 2.9,
        Magnesium: 39,
        Phosphorus: 490,
        Potassium: 397,
        Sodium: 307,
        Zinc: 1.3,
        Copper: 0.2,
        Manganese: 0.1,
        Selenium: 52.7,
        Iodine: 35,
        Molybdenum: 2,
        Fluoride: 30,
        Sulfur: 234,
        Chloride: 461
    },
    cellular_bioactives: {
        'Coenzyme Q10': 6,
        Creatine: 300,
        Carnitine: 5,
        Inositol: 15
    },
    contaminants: {
        Mercury: 1.3,
        'Inorganic Arsenic': 0.5,
        Cadmium: 2,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.18,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
