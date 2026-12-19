import type { SparseFoodProfile } from '../../../types/food.ts';

export const chickenLiver: SparseFoodProfile = {
    id: 'chicken_liver',
    displayName: 'Chicken Liver (Cooked)',
    aliases: ['chicken liver', 'chicken livers', 'kycklinglever'],
    insights: {
        family: 'Gallus gallus (organ meat)',
        tags: ['Vitamin A', 'B12', 'Folate', 'Iron'],
        superpower:
            'Very rich in retinol, B12, folate, riboflavin and heme iron, and cheaper and milder than beef liver.',
        nuance: 'So rich in retinol that a portion or two a week is enough; avoid regular large portions in pregnancy; high in purines.',
        prepTip: 'Fry quickly until just pink in the middle; or blend into pâté with butter.'
    },
    general: {
        Calories: 167,
        Water: 68
    },
    carbohydrates: {
        'Total Carbohydrates': 0.9
    },
    lipids: {
        'Total Fat': 6.5,
        'Saturated Fat': 2.1,
        'Myristic Acid (C14:0)': 63,
        'Palmitic Acid (C16:0)': 840,
        'Stearic Acid (C18:0)': 945,
        'Monounsaturated Fat': 1.3,
        'Oleic Acid (C18:1)': 0.78,
        'Palmitoleic Acid (C16:1)': 0.13,
        'Polyunsaturated Fat': 1.2,
        'Trans Fat': 0.07,
        Cholesterol: 563,
        Phosphatidylcholine: 2500,
        Phosphatidylethanolamine: 1075,
        Phosphatidylserine: 350,
        Sphingomyelin: 350,
        Plasmalogens: 175,
        'Omega-3 Total': 0.15,
        ALA: 0.04,
        EPA: 0.01,
        DHA: 0.1,
        'Omega-6 Total': 1.2,
        LA: 0.8,
        AA: 0.4
    },
    proteins_and_aminos: {
        'Total Protein': 24.5,
        Tryptophan: 0.319,
        Threonine: 1.053,
        Isoleucine: 1.176,
        Leucine: 2.303,
        Lysine: 1.887,
        Methionine: 0.637,
        Cystine: 0.392,
        Phenylalanine: 1.298,
        Tyrosine: 0.98,
        Valine: 1.494,
        Histidine: 0.661,
        Alanine: 1.446,
        Arginine: 1.494,
        'Aspartic Acid': 2.303,
        'Glutamic Acid': 3.16,
        Glycine: 1.421,
        Proline: 1.225,
        Serine: 1.151
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 312
    },
    vitamins: {
        'Vitamin A Total': 3296,
        Retinol: 3296,
        'Vitamin B2 (Riboflavin)': 2.3,
        'Vitamin B3 (Niacin)': 9.7,
        'Vitamin B5 (Pantothenic Acid)': 6.2,
        'Vitamin B6': 0.9,
        'Vitamin B7 (Biotin)': 200,
        'Vitamin B9 (Folate DFE)': 578,
        'Vitamin B12': 16.6,
        'Vitamin C': 17.9,
        Choline: 290
    },
    minerals: {
        Calcium: 11,
        Iron: 11.6,
        Magnesium: 20,
        Phosphorus: 339,
        Potassium: 230,
        Sodium: 76,
        Zinc: 4.6,
        Copper: 0.5,
        Manganese: 0.3,
        Selenium: 74,
        Iodine: 5,
        Molybdenum: 100,
        Fluoride: 20,
        Sulfur: 233,
        Chloride: 114
    },
    cellular_bioactives: {
        'Coenzyme Q10': 11,
        Creatine: 15,
        Carnitine: 15,
        Inositol: 60
    },
    antioxidants: {
        Glutathione: 40
    },
    contaminants: {
        Mercury: 1,
        'Inorganic Arsenic': 0.5,
        Cadmium: 5,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.2,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
