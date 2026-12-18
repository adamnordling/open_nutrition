import type { SparseFoodProfile } from '../../../types/food.ts';

export const beefTongue: SparseFoodProfile = {
    id: 'beef_tongue',
    displayName: 'Beef Tongue (Cooked)',
    aliases: ['beef tongue', 'ox tongue', 'tongue', 'oxtunga', 'tunga'],
    insights: {
        family: 'Bos taurus (organ meat)',
        tags: ['B12', 'Zinc', 'Iron', 'Collagen'],
        superpower: 'A fatty, tender muscle meat with B12, zinc, iron and collagen.',
        nuance: 'High in fat and calories compared with lean organs.',
        prepTip: 'Simmer slowly for 3 hours, then peel the skin and slice.'
    },
    general: {
        Calories: 284,
        Water: 55
    },
    lipids: {
        'Total Fat': 22,
        'Saturated Fat': 8.5,
        'Myristic Acid (C14:0)': 255,
        'Palmitic Acid (C16:0)': 3400,
        'Stearic Acid (C18:0)': 3825,
        'Monounsaturated Fat': 10,
        'Oleic Acid (C18:1)': 6,
        'Palmitoleic Acid (C16:1)': 1,
        'Polyunsaturated Fat': 0.8,
        'Trans Fat': 0.22,
        Cholesterol: 111,
        Phosphatidylcholine: 800,
        Phosphatidylethanolamine: 344,
        Phosphatidylserine: 112,
        Sphingomyelin: 112,
        Plasmalogens: 56,
        'Omega-3 Total': 0.12,
        ALA: 0.1,
        EPA: 0.01,
        DHA: 0.01,
        'Omega-6 Total': 0.6,
        LA: 0.5,
        AA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 19,
        Tryptophan: 0.247,
        Threonine: 0.817,
        Isoleucine: 0.912,
        Leucine: 1.786,
        Lysine: 1.463,
        Methionine: 0.494,
        Cystine: 0.304,
        Phenylalanine: 1.007,
        Tyrosine: 0.76,
        Valine: 1.159,
        Histidine: 0.513,
        Alanine: 1.121,
        Arginine: 1.159,
        'Aspartic Acid': 1.786,
        'Glutamic Acid': 2.451,
        Glycine: 1.102,
        Proline: 0.95,
        Serine: 0.893
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 140
    },
    vitamins: {
        'Vitamin A Total': 3,
        Retinol: 3,
        'Vitamin B2 (Riboflavin)': 0.3,
        'Vitamin B3 (Niacin)': 3.8,
        'Vitamin B5 (Pantothenic Acid)': 0.5,
        'Vitamin B6': 0.2,
        'Vitamin B9 (Folate DFE)': 5,
        'Vitamin B12': 3.7,
        'Vitamin C': 1,
        Choline: 100
    },
    minerals: {
        Iron: 2.9,
        Magnesium: 15,
        Phosphorus: 120,
        Potassium: 200,
        Sodium: 60,
        Zinc: 4.2,
        Selenium: 10,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 181,
        Chloride: 90
    },
    cellular_bioactives: {
        'Coenzyme Q10': 3,
        Creatine: 300,
        Carnitine: 40,
        Inositol: 20
    },
    antioxidants: {
        Glutathione: 10
    },
    contaminants: {
        Mercury: 1,
        'Inorganic Arsenic': 0.5,
        Cadmium: 2,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.2,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
