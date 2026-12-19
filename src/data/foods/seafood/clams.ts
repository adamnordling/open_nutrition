import type { SparseFoodProfile } from '../../../types/food.ts';

export const clams: SparseFoodProfile = {
    id: 'clams',
    displayName: 'Clams (Cooked)',
    aliases: ['clams', 'clam', 'cooked clams', 'musslor vongole', 'vongole'],
    insights: {
        family: 'Bivalve mollusks (various species)',
        tags: ['B12', 'Iron', 'Selenium', 'Lean Protein'],
        superpower:
            'The highest B12 of any common food (about 99 mcg per 100 g) with exceptional iron and lean protein.',
        nuance: 'Filter feeders: can concentrate toxins and metals; raw shellfish carries infection risk.',
        prepTip: 'Steam open and discard any that do not open; a small portion covers weeks of B12.'
    },
    general: {
        Calories: 148,
        Water: 63.6
    },
    carbohydrates: {
        'Total Carbohydrates': 5.1
    },
    lipids: {
        'Total Fat': 2,
        'Saturated Fat': 0.2,
        'Myristic Acid (C14:0)': 30,
        'Palmitic Acid (C16:0)': 114,
        'Stearic Acid (C18:0)': 30,
        'Monounsaturated Fat': 0.2,
        'Oleic Acid (C18:1)': 0.12,
        'Palmitoleic Acid (C16:1)': 0.02,
        'Polyunsaturated Fat': 0.5,
        'Trans Fat': 0.02,
        Cholesterol: 67,
        Phosphatidylcholine: 150,
        Phosphatidylethanolamine: 65,
        Phosphatidylserine: 21,
        Sphingomyelin: 21,
        Plasmalogens: 11,
        'Omega-3 Total': 0.28,
        ALA: 0.02,
        EPA: 0.15,
        DHA: 0.1,
        DPA: 0.01,
        'Omega-6 Total': 0.12,
        LA: 0.02,
        AA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 25.6,
        Tryptophan: 0.289,
        Threonine: 1.126,
        Isoleucine: 1.178,
        Leucine: 2.074,
        Lysine: 2.355,
        Methionine: 0.76,
        Cystine: 0.282,
        Phenylalanine: 0.998,
        Tyrosine: 0.87,
        Valine: 1.306,
        Histidine: 0.742,
        Alanine: 1.536,
        Arginine: 1.536,
        'Aspartic Acid': 2.611,
        'Glutamic Acid': 3.814,
        Glycine: 1.229,
        Proline: 0.896,
        Serine: 1.024,
        Taurine: 0.4
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 145
    },
    vitamins: {
        'Vitamin A Total': 90,
        Retinol: 90,
        'Vitamin B1 (Thiamine)': 0.2,
        'Vitamin B2 (Riboflavin)': 0.4,
        'Vitamin B3 (Niacin)': 3,
        'Vitamin B6': 0.1,
        'Vitamin B9 (Folate DFE)': 29,
        'Vitamin B12': 99,
        'Vitamin C': 18,
        'Vitamin K1': 0.3,
        Choline: 65
    },
    minerals: {
        Calcium: 92,
        Iron: 14,
        Magnesium: 22,
        Phosphorus: 338,
        Potassium: 628,
        Sodium: 112,
        Zinc: 2.7,
        Copper: 0.26,
        Manganese: 1,
        Selenium: 64,
        Iodine: 100,
        Molybdenum: 2,
        Fluoride: 50,
        Sulfur: 243,
        Chloride: 168
    },
    cellular_bioactives: {
        'Coenzyme Q10': 1,
        Creatine: 20,
        Carnitine: 3,
        Inositol: 15
    },
    contaminants: {
        Mercury: 1,
        'Inorganic Arsenic': 0.5,
        Cadmium: 10,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.18,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
