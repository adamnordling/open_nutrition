import type { SparseFoodProfile } from '../../../types/food.ts';

export const mussels: SparseFoodProfile = {
    id: 'mussels',
    displayName: 'Mussels (Blue, Cooked)',
    aliases: ['mussels', 'mussel', 'blue mussels', 'musslor', 'blåmusslor'],
    insights: {
        family: 'Mytilus edulis (bivalve mollusk)',
        tags: ['B12', 'Manganese', 'Iron', 'Selenium'],
        superpower:
            'Among the richest foods in B12 (about 24 mcg), manganese, selenium and iodine, with some marine omega-3.',
        nuance: 'Filter feeders: accumulate cadmium and toxins in contaminated waters; discard mussels that stay open after cooking.',
        prepTip: 'Steam just until the shells open; overcooking makes them tough.'
    },
    general: {
        Calories: 172,
        Water: 61.2
    },
    carbohydrates: {
        'Total Carbohydrates': 7.4
    },
    lipids: {
        'Total Fat': 4.5,
        'Saturated Fat': 0.9,
        'Myristic Acid (C14:0)': 135,
        'Palmitic Acid (C16:0)': 513,
        'Stearic Acid (C18:0)': 135,
        'Monounsaturated Fat': 1.1,
        'Oleic Acid (C18:1)': 0.66,
        'Palmitoleic Acid (C16:1)': 0.11,
        'Polyunsaturated Fat': 1.2,
        'Trans Fat': 0.04,
        Cholesterol: 56,
        Phosphatidylcholine: 238,
        Phosphatidylethanolamine: 102,
        Phosphatidylserine: 33,
        Sphingomyelin: 33,
        Plasmalogens: 17,
        'Omega-3 Total': 0.77,
        ALA: 0.02,
        EPA: 0.44,
        DHA: 0.29,
        DPA: 0.02,
        'Omega-6 Total': 0.13,
        LA: 0.03,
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
        Serine: 0.952,
        Taurine: 0.65
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 112
    },
    vitamins: {
        'Vitamin A Total': 90,
        Retinol: 90,
        'Vitamin B1 (Thiamine)': 0.3,
        'Vitamin B2 (Riboflavin)': 0.4,
        'Vitamin B3 (Niacin)': 1.6,
        'Vitamin B5 (Pantothenic Acid)': 0.7,
        'Vitamin B6': 0.1,
        'Vitamin B9 (Folate DFE)': 76,
        'Vitamin B12': 24,
        'Vitamin C': 13.6,
        'Vitamin E Total': 0.9,
        'Alpha-Tocopherol': 0.9,
        Choline: 65
    },
    minerals: {
        Calcium: 33,
        Iron: 6.7,
        Magnesium: 37,
        Phosphorus: 285,
        Potassium: 268,
        Sodium: 369,
        Zinc: 2.7,
        Copper: 0.1,
        Manganese: 6.8,
        Selenium: 89.6,
        Iodine: 120,
        Molybdenum: 2,
        Fluoride: 50,
        Sulfur: 226,
        Chloride: 554
    },
    cellular_bioactives: {
        'Coenzyme Q10': 1,
        Creatine: 30,
        Carnitine: 3,
        Inositol: 15
    },
    contaminants: {
        Mercury: 2,
        'Inorganic Arsenic': 0.5,
        Cadmium: 15,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.18,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
