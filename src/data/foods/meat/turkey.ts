import type { SparseFoodProfile } from '../../../types/food.ts';

export const turkey: SparseFoodProfile = {
    id: 'turkey',
    displayName: 'Turkey Breast (Roasted, Skinless)',
    aliases: ['turkey', 'turkey breast', 'roast turkey', 'kalkon', 'kalkonbröst'],
    insights: {
        family: 'Meleagris gallopavo (poultry)',
        tags: ['Lean Protein', 'Niacin', 'Selenium', 'Tryptophan'],
        superpower:
            'Very lean, high-protein meat (about 30 g per 100 g) with niacin, selenium, vitamin B6 and tryptophan.',
        nuance: 'Processed deli turkey is far higher in sodium than home-roasted breast.',
        prepTip: 'Brine or cook to 74 °C and rest; slice across the grain.'
    },
    general: {
        Calories: 135,
        Water: 69
    },
    lipids: {
        'Total Fat': 1.7,
        'Saturated Fat': 0.5,
        'Myristic Acid (C14:0)': 75,
        'Palmitic Acid (C16:0)': 285,
        'Stearic Acid (C18:0)': 75,
        'Monounsaturated Fat': 0.4,
        'Oleic Acid (C18:1)': 0.24,
        'Palmitoleic Acid (C16:1)': 0.04,
        'Polyunsaturated Fat': 0.5,
        'Trans Fat': 0.02,
        Cholesterol: 76,
        Phosphatidylcholine: 140,
        Phosphatidylethanolamine: 60,
        Phosphatidylserine: 20,
        Sphingomyelin: 20,
        Plasmalogens: 10,
        'Omega-3 Total': 0.03,
        ALA: 0.02,
        DHA: 0.01,
        'Omega-6 Total': 0.5,
        LA: 0.4,
        AA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 30,
        Tryptophan: 0.339,
        Threonine: 1.32,
        Isoleucine: 1.38,
        Leucine: 2.43,
        Lysine: 2.76,
        Methionine: 0.891,
        Cystine: 0.33,
        Phenylalanine: 1.17,
        Tyrosine: 1.02,
        Valine: 1.53,
        Histidine: 0.87,
        Alanine: 1.8,
        Arginine: 1.8,
        'Aspartic Acid': 3.06,
        'Glutamic Acid': 4.47,
        Glycine: 1.44,
        Proline: 1.05,
        Serine: 1.2
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 150
    },
    vitamins: {
        'Vitamin B2 (Riboflavin)': 0.12,
        'Vitamin B3 (Niacin)': 11,
        'Vitamin B5 (Pantothenic Acid)': 0.8,
        'Vitamin B6': 0.8,
        'Vitamin B12': 0.4,
        Choline: 80
    },
    minerals: {
        Iron: 1,
        Magnesium: 30,
        Phosphorus: 230,
        Potassium: 250,
        Sodium: 50,
        Zinc: 2,
        Selenium: 32,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 285,
        Chloride: 75
    },
    cellular_bioactives: {
        'Coenzyme Q10': 1,
        Creatine: 350,
        Carnosine: 150,
        Carnitine: 4,
        Inositol: 15
    },
    contaminants: {
        Mercury: 1,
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
