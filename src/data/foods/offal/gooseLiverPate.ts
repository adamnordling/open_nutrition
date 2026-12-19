import type { SparseFoodProfile } from '../../../types/food.ts';

export const gooseLiverPate: SparseFoodProfile = {
    id: 'goose_liver_pate',
    displayName: 'Goose Liver Pâté (Canned)',
    aliases: [
        'goose liver pate',
        'goose liver pâté',
        'foie gras',
        'liver pate',
        'pate',
        'pâté',
        'leverpastej',
        'gåslever'
    ],
    insights: {
        family: 'Anser anser domesticus (processed organ meat)',
        tags: ['Vitamin K2 (MK-4)', 'Vitamin A', 'B12', 'Fat'],
        superpower:
            'The richest known food source of vitamin K2 as MK-4 (about 370 mcg per 100 g), plus retinol and B12.',
        nuance: 'Very high in fat, sodium and calories; processed and usually salted; keep servings small.',
        prepTip: 'Spread thinly on rye or sourdough with pickles.'
    },
    general: {
        Calories: 462,
        Water: 32
    },
    carbohydrates: {
        'Total Carbohydrates': 4.7
    },
    lipids: {
        'Total Fat': 43.8,
        'Saturated Fat': 15,
        'Myristic Acid (C14:0)': 450,
        'Palmitic Acid (C16:0)': 6000,
        'Stearic Acid (C18:0)': 6750,
        'Monounsaturated Fat': 20,
        'Oleic Acid (C18:1)': 12,
        'Palmitoleic Acid (C16:1)': 2,
        'Polyunsaturated Fat': 4,
        'Trans Fat': 0.44,
        Cholesterol: 150,
        Phosphatidylcholine: 1200,
        Phosphatidylethanolamine: 516,
        Phosphatidylserine: 168,
        Sphingomyelin: 168,
        Plasmalogens: 84,
        'Omega-3 Total': 0.1,
        ALA: 0.1,
        'Omega-6 Total': 3.2,
        LA: 3,
        AA: 0.2
    },
    proteins_and_aminos: {
        'Total Protein': 11.4,
        Tryptophan: 0.148,
        Threonine: 0.49,
        Isoleucine: 0.547,
        Leucine: 1.072,
        Lysine: 0.878,
        Methionine: 0.296,
        Cystine: 0.182,
        Phenylalanine: 0.604,
        Tyrosine: 0.456,
        Valine: 0.695,
        Histidine: 0.308,
        Alanine: 0.673,
        Arginine: 0.695,
        'Aspartic Acid': 1.072,
        'Glutamic Acid': 1.471,
        Glycine: 0.661,
        Proline: 0.57,
        Serine: 0.536
    },
    biogenic_amines: {
        Histamine: 1,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 200
    },
    vitamins: {
        'Vitamin A Total': 1000,
        Retinol: 1000,
        'Vitamin B2 (Riboflavin)': 0.8,
        'Vitamin B3 (Niacin)': 5,
        'Vitamin B9 (Folate DFE)': 130,
        'Vitamin B12': 6,
        'Vitamin K2 (MK-4)': 370,
        Choline: 150
    },
    minerals: {
        Iron: 9,
        Phosphorus: 170,
        Potassium: 150,
        Sodium: 700,
        Zinc: 2.3,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 108,
        Chloride: 1050
    },
    cellular_bioactives: {
        'Coenzyme Q10': 3,
        Creatine: 15,
        Carnitine: 10,
        Inositol: 30
    },
    antioxidants: {
        Glutathione: 10
    },
    contaminants: {
        Mercury: 1,
        'Inorganic Arsenic': 0.5,
        Cadmium: 4,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.2,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
