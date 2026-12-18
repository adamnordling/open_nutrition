import type { SparseFoodProfile } from '../../../types/food.ts';

export const anchovies: SparseFoodProfile = {
    id: 'anchovies',
    displayName: 'Anchovies (Canned in Oil)',
    aliases: ['anchovies', 'anchovy', 'canned anchovies', 'ansjovis'],
    insights: {
        family: 'Engraulis encrasicolus (small oily fish)',
        tags: ['EPA and DHA', 'Niacin', 'High Sodium', 'Purines'],
        superpower: 'Concentrated source of marine omega-3, niacin, selenium and protein in tiny portions.',
        nuance: 'Very high in sodium (cured) and purines; avoid in gout.',
        prepTip: 'Rinse briefly and melt into sauces; a few fillets add depth.'
    },
    general: {
        Calories: 210,
        Water: 54.6
    },
    lipids: {
        'Total Fat': 9.7,
        'Saturated Fat': 2.2,
        'Myristic Acid (C14:0)': 330,
        'Palmitic Acid (C16:0)': 1254,
        'Stearic Acid (C18:0)': 330,
        'Monounsaturated Fat': 2.7,
        'Oleic Acid (C18:1)': 1.62,
        'Palmitoleic Acid (C16:1)': 0.27,
        'Polyunsaturated Fat': 2.9,
        'Trans Fat': 0.1,
        Cholesterol: 85,
        Phosphatidylcholine: 420,
        Phosphatidylethanolamine: 181,
        Phosphatidylserine: 59,
        Sphingomyelin: 59,
        Plasmalogens: 29,
        'Omega-3 Total': 2.22,
        ALA: 0.07,
        EPA: 0.76,
        DHA: 1.29,
        DPA: 0.1,
        'Omega-6 Total': 0.4,
        LA: 0.3,
        AA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 28.9,
        Tryptophan: 0.327,
        Threonine: 1.272,
        Isoleucine: 1.329,
        Leucine: 2.341,
        Lysine: 2.659,
        Methionine: 0.858,
        Cystine: 0.318,
        Phenylalanine: 1.127,
        Tyrosine: 0.983,
        Valine: 1.474,
        Histidine: 0.838,
        Alanine: 1.734,
        Arginine: 1.734,
        'Aspartic Acid': 2.948,
        'Glutamic Acid': 4.306,
        Glycine: 1.387,
        Proline: 1.012,
        Serine: 1.156
    },
    biogenic_amines: {
        Histamine: 3,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 410
    },
    vitamins: {
        'Vitamin A Total': 15,
        Retinol: 15,
        'Vitamin B1 (Thiamine)': 0.08,
        'Vitamin B2 (Riboflavin)': 0.3,
        'Vitamin B3 (Niacin)': 14,
        'Vitamin B5 (Pantothenic Acid)': 0.6,
        'Vitamin B6': 0.2,
        'Vitamin B7 (Biotin)': 5,
        'Vitamin B9 (Folate DFE)': 10,
        'Vitamin B12': 0.6,
        'Vitamin D Total': 1.7,
        'Vitamin D3 (Cholecalciferol)': 1.7,
        'Vitamin E Total': 3.3,
        'Alpha-Tocopherol': 3.3,
        'Vitamin K1': 1,
        Choline: 80
    },
    minerals: {
        Calcium: 232,
        Iron: 3.25,
        Magnesium: 41,
        Phosphorus: 252,
        Potassium: 383,
        Sodium: 3668,
        Zinc: 3.4,
        Copper: 0.26,
        Manganese: 0.2,
        Selenium: 36.5,
        Iodine: 40,
        Molybdenum: 2,
        Fluoride: 30,
        Sulfur: 275,
        Chloride: 5502
    },
    cellular_bioactives: {
        'Coenzyme Q10': 4,
        Creatine: 300,
        Carnitine: 5,
        Inositol: 15
    },
    contaminants: {
        Mercury: 4.5,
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
