import type { SparseFoodProfile } from '../../../types/food.ts';

export const porkLiver: SparseFoodProfile = {
    id: 'pork_liver',
    displayName: 'Pork Liver (Cooked)',
    aliases: ['pork liver', 'svinlever'],
    insights: {
        family: 'Sus scrofa domesticus (organ meat)',
        tags: ['Vitamin A', 'B12', 'Iron', 'Folate'],
        superpower: 'Extremely rich in retinol, B12, iron and riboflavin; one of the most iron-dense foods.',
        nuance: 'Very high in retinol; limit to occasional small portions and avoid in pregnancy; high in purines.',
        prepTip: 'Slice thin and soak in milk to mellow the flavor; cook through.'
    },
    general: {
        Calories: 165,
        Water: 61
    },
    lipids: {
        'Total Fat': 4.4,
        'Saturated Fat': 1.4,
        'Myristic Acid (C14:0)': 42,
        'Palmitic Acid (C16:0)': 560,
        'Stearic Acid (C18:0)': 630,
        'Monounsaturated Fat': 0.5,
        'Oleic Acid (C18:1)': 0.3,
        'Palmitoleic Acid (C16:1)': 0.05,
        'Polyunsaturated Fat': 1,
        'Trans Fat': 0.04,
        Cholesterol: 355,
        Phosphatidylcholine: 2500,
        Phosphatidylethanolamine: 1075,
        Phosphatidylserine: 350,
        Sphingomyelin: 350,
        Plasmalogens: 175,
        'Omega-3 Total': 0.14,
        ALA: 0.03,
        EPA: 0.01,
        DHA: 0.1,
        'Omega-6 Total': 0.9,
        LA: 0.5,
        AA: 0.4
    },
    proteins_and_aminos: {
        'Total Protein': 26,
        Tryptophan: 0.338,
        Threonine: 1.118,
        Isoleucine: 1.248,
        Leucine: 2.444,
        Lysine: 2.002,
        Methionine: 0.676,
        Cystine: 0.416,
        Phenylalanine: 1.378,
        Tyrosine: 1.04,
        Valine: 1.586,
        Histidine: 0.702,
        Alanine: 1.534,
        Arginine: 1.586,
        'Aspartic Acid': 2.444,
        'Glutamic Acid': 3.354,
        Glycine: 1.508,
        Proline: 1.3,
        Serine: 1.222
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 285
    },
    vitamins: {
        'Vitamin A Total': 8500,
        Retinol: 8500,
        'Vitamin B2 (Riboflavin)': 3.2,
        'Vitamin B3 (Niacin)': 11,
        'Vitamin B5 (Pantothenic Acid)': 7,
        'Vitamin B6': 0.7,
        'Vitamin B9 (Folate DFE)': 200,
        'Vitamin B12': 26,
        'Vitamin C': 17,
        'Vitamin D Total': 1.1,
        'Vitamin D3 (Cholecalciferol)': 1.1,
        Choline: 400
    },
    minerals: {
        Iron: 17.9,
        Phosphorus: 300,
        Potassium: 250,
        Sodium: 70,
        Zinc: 6,
        Selenium: 54,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 247,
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
        Cadmium: 6,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.2,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
