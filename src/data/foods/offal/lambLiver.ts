import type { SparseFoodProfile } from '../../../types/food.ts';

export const lambLiver: SparseFoodProfile = {
    id: 'lamb_liver',
    displayName: 'Lamb Liver (Cooked)',
    aliases: ['lamb liver', 'sheep liver', 'lammlever'],
    insights: {
        family: 'Ovis aries (organ meat)',
        tags: ['Vitamin A', 'B12', 'Copper', 'Iron'],
        superpower: 'Exceptional copper, retinol, B12 and riboflavin, with a strong flavor.',
        nuance: 'Very high in retinol and copper; keep portions to once a week at most; avoid in pregnancy.',
        prepTip: 'Cook quickly and slice thin; mild when very fresh.'
    },
    general: {
        Calories: 187,
        Water: 62
    },
    lipids: {
        'Total Fat': 6,
        'Saturated Fat': 2,
        'Myristic Acid (C14:0)': 60,
        'Palmitic Acid (C16:0)': 800,
        'Stearic Acid (C18:0)': 900,
        'Monounsaturated Fat': 1,
        'Oleic Acid (C18:1)': 0.6,
        'Palmitoleic Acid (C16:1)': 0.1,
        'Polyunsaturated Fat': 1,
        'Trans Fat': 0.06,
        Cholesterol: 380,
        Phosphatidylcholine: 2500,
        Phosphatidylethanolamine: 1075,
        Phosphatidylserine: 350,
        Sphingomyelin: 350,
        Plasmalogens: 175,
        'Omega-3 Total': 0.16,
        ALA: 0.05,
        EPA: 0.01,
        DHA: 0.1,
        'Omega-6 Total': 0.9,
        LA: 0.4,
        AA: 0.5
    },
    proteins_and_aminos: {
        'Total Protein': 28,
        Tryptophan: 0.364,
        Threonine: 1.204,
        Isoleucine: 1.344,
        Leucine: 2.632,
        Lysine: 2.156,
        Methionine: 0.728,
        Cystine: 0.448,
        Phenylalanine: 1.484,
        Tyrosine: 1.12,
        Valine: 1.708,
        Histidine: 0.756,
        Alanine: 1.652,
        Arginine: 1.708,
        'Aspartic Acid': 2.632,
        'Glutamic Acid': 3.612,
        Glycine: 1.624,
        Proline: 1.4,
        Serine: 1.316
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 295
    },
    vitamins: {
        'Vitamin A Total': 10000,
        Retinol: 10000,
        'Vitamin B2 (Riboflavin)': 4,
        'Vitamin B3 (Niacin)': 17,
        'Vitamin B5 (Pantothenic Acid)': 6,
        'Vitamin B6': 0.5,
        'Vitamin B9 (Folate DFE)': 270,
        'Vitamin B12': 85,
        'Vitamin C': 1,
        'Vitamin D Total': 0.5,
        'Vitamin D3 (Cholecalciferol)': 0.5,
        Choline: 400
    },
    minerals: {
        Iron: 10,
        Phosphorus: 450,
        Potassium: 280,
        Sodium: 70,
        Zinc: 6,
        Copper: 7,
        Selenium: 60,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 266,
        Chloride: 105
    },
    cellular_bioactives: {
        'Coenzyme Q10': 4,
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
        Cadmium: 25,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.2,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
