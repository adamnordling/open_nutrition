import type { SparseFoodProfile } from '../../../types/food.ts';

export const scallops: SparseFoodProfile = {
    id: 'scallops',
    displayName: 'Scallops (Raw)',
    aliases: ['scallops', 'scallop', 'havsmusslor', 'kammusslor'],
    insights: {
        family: 'Pectinidae (bivalve mollusk)',
        tags: ['Lean Protein', 'B12', 'Magnesium', 'Taurine'],
        superpower: 'Very lean, high-protein shellfish with B12, magnesium, phosphorus and taurine.',
        nuance: 'Lower in iron and omega-3 than mussels or clams; may carry marine toxins in some waters.',
        prepTip: 'Sear hot and fast for 1-2 minutes per side; pat dry first.'
    },
    general: {
        Calories: 88,
        Water: 78.6
    },
    carbohydrates: {
        'Total Carbohydrates': 2.4
    },
    lipids: {
        'Total Fat': 0.8,
        'Saturated Fat': 0.1,
        'Myristic Acid (C14:0)': 15,
        'Palmitic Acid (C16:0)': 57,
        'Stearic Acid (C18:0)': 15,
        'Monounsaturated Fat': 0.1,
        'Oleic Acid (C18:1)': 0.06,
        'Palmitoleic Acid (C16:1)': 0.01,
        'Polyunsaturated Fat': 0.3,
        'Trans Fat': 0.01,
        Cholesterol: 33,
        Phosphatidylcholine: 108,
        Phosphatidylethanolamine: 46,
        Phosphatidylserine: 15,
        Sphingomyelin: 15,
        Plasmalogens: 8,
        'Omega-3 Total': 0.22,
        ALA: 0.01,
        EPA: 0.1,
        DHA: 0.1,
        DPA: 0.01,
        'Omega-6 Total': 0.06,
        LA: 0.02,
        AA: 0.04
    },
    proteins_and_aminos: {
        'Total Protein': 16.8,
        Tryptophan: 0.19,
        Threonine: 0.739,
        Isoleucine: 0.773,
        Leucine: 1.361,
        Lysine: 1.546,
        Methionine: 0.499,
        Cystine: 0.185,
        Phenylalanine: 0.655,
        Tyrosine: 0.571,
        Valine: 0.857,
        Histidine: 0.487,
        Alanine: 1.008,
        Arginine: 1.008,
        'Aspartic Acid': 1.714,
        'Glutamic Acid': 2.503,
        Glycine: 0.806,
        Proline: 0.588,
        Serine: 0.672,
        Taurine: 0.8
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 135
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.01,
        'Vitamin B3 (Niacin)': 1,
        'Vitamin B6': 0.1,
        'Vitamin B9 (Folate DFE)': 16,
        'Vitamin B12': 1.5,
        Choline: 80
    },
    minerals: {
        Calcium: 24,
        Iron: 0.4,
        Magnesium: 37,
        Phosphorus: 334,
        Potassium: 205,
        Sodium: 161,
        Zinc: 1.6,
        Copper: 0.04,
        Selenium: 25.5,
        Iodine: 135,
        Molybdenum: 2,
        Fluoride: 50,
        Sulfur: 160,
        Chloride: 242
    },
    cellular_bioactives: {
        'Coenzyme Q10': 1,
        Creatine: 50,
        Carnitine: 3,
        Inositol: 15
    },
    contaminants: {
        Mercury: 3,
        'Inorganic Arsenic': 0.5,
        Cadmium: 40,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.18,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
