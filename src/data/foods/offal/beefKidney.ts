import type { SparseFoodProfile } from '../../../types/food.ts';

export const beefKidney: SparseFoodProfile = {
    id: 'beef_kidney',
    displayName: 'Beef Kidney (Cooked)',
    aliases: ['beef kidney', 'ox kidney', 'njure', 'nötnjure'],
    insights: {
        family: 'Bos taurus (organ meat)',
        tags: ['B12', 'Selenium', 'Riboflavin', 'Iron'],
        superpower: 'Rich in B12, riboflavin, selenium and iron, with milder vitamin A than liver.',
        nuance: 'Accumulates cadmium and lead; high in purines and cholesterol; keep to occasional meals.',
        prepTip: 'Soak in salted water or milk and trim the white core; cook through.'
    },
    general: {
        Calories: 144,
        Water: 66
    },
    lipids: {
        'Total Fat': 3.9,
        'Saturated Fat': 1,
        'Myristic Acid (C14:0)': 30,
        'Palmitic Acid (C16:0)': 400,
        'Stearic Acid (C18:0)': 450,
        'Monounsaturated Fat': 0.8,
        'Oleic Acid (C18:1)': 0.48,
        'Palmitoleic Acid (C16:1)': 0.08,
        'Polyunsaturated Fat': 0.6,
        'Trans Fat': 0.04,
        Cholesterol: 411,
        Phosphatidylcholine: 1800,
        Phosphatidylethanolamine: 774,
        Phosphatidylserine: 252,
        Sphingomyelin: 252,
        Plasmalogens: 126,
        'Omega-3 Total': 0.06,
        ALA: 0.02,
        EPA: 0.01,
        DHA: 0.03,
        'Omega-6 Total': 0.5,
        LA: 0.3,
        AA: 0.2
    },
    proteins_and_aminos: {
        'Total Protein': 25.4,
        Tryptophan: 0.33,
        Threonine: 1.092,
        Isoleucine: 1.219,
        Leucine: 2.388,
        Lysine: 1.956,
        Methionine: 0.66,
        Cystine: 0.406,
        Phenylalanine: 1.346,
        Tyrosine: 1.016,
        Valine: 1.549,
        Histidine: 0.686,
        Alanine: 1.499,
        Arginine: 1.549,
        'Aspartic Acid': 2.388,
        'Glutamic Acid': 3.277,
        Glycine: 1.473,
        Proline: 1.27,
        Serine: 1.194
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 200
    },
    vitamins: {
        'Vitamin A Total': 230,
        Retinol: 230,
        'Vitamin B2 (Riboflavin)': 3.2,
        'Vitamin B3 (Niacin)': 6.5,
        'Vitamin B5 (Pantothenic Acid)': 4.5,
        'Vitamin B6': 0.5,
        'Vitamin B9 (Folate DFE)': 70,
        'Vitamin B12': 28,
        'Vitamin C': 9,
        Choline: 200
    },
    minerals: {
        Iron: 6.1,
        Magnesium: 20,
        Phosphorus: 300,
        Potassium: 240,
        Sodium: 80,
        Zinc: 4.1,
        Selenium: 140,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 241,
        Chloride: 120
    },
    cellular_bioactives: {
        'Coenzyme Q10': 3,
        Creatine: 30,
        Carnitine: 15,
        Inositol: 40
    },
    antioxidants: {
        Glutathione: 30
    },
    contaminants: {
        Mercury: 5,
        'Inorganic Arsenic': 0.5,
        Cadmium: 80,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.2,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
