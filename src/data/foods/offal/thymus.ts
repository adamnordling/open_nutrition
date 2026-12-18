import type { SparseFoodProfile } from '../../../types/food.ts';

export const thymus: SparseFoodProfile = {
    id: 'thymus',
    displayName: 'Thymus (Sweetbread, Braised)',
    aliases: ['thymus', 'sweetbread', 'sweetbreads', 'kalvbräss', 'bräss'],
    insights: {
        family: 'Bos taurus (organ meat)',
        tags: ['Purines', 'Protein', 'Vitamin C'],
        superpower: 'A tender, rich organ with protein and some vitamin C.',
        nuance: 'Among the highest-purine foods (about 1000 mg per 100 g): avoid with gout or kidney stones.',
        prepTip: 'Soak, blanch and peel the membrane before pan-frying.'
    },
    general: {
        Calories: 235,
        Water: 55
    },
    lipids: {
        'Total Fat': 14,
        'Saturated Fat': 5,
        'Myristic Acid (C14:0)': 150,
        'Palmitic Acid (C16:0)': 2000,
        'Stearic Acid (C18:0)': 2250,
        'Monounsaturated Fat': 5,
        'Oleic Acid (C18:1)': 3,
        'Palmitoleic Acid (C16:1)': 0.5,
        'Polyunsaturated Fat': 0.6,
        'Trans Fat': 0.14,
        Cholesterol: 250,
        Phosphatidylcholine: 1500,
        Phosphatidylethanolamine: 645,
        Phosphatidylserine: 210,
        Sphingomyelin: 210,
        Plasmalogens: 105,
        'Omega-6 Total': 0.5,
        LA: 0.4,
        AA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 22,
        Tryptophan: 0.286,
        Threonine: 0.946,
        Isoleucine: 1.056,
        Leucine: 2.068,
        Lysine: 1.694,
        Methionine: 0.572,
        Cystine: 0.352,
        Phenylalanine: 1.166,
        Tyrosine: 0.88,
        Valine: 1.342,
        Histidine: 0.594,
        Alanine: 1.298,
        Arginine: 1.342,
        'Aspartic Acid': 2.068,
        'Glutamic Acid': 2.838,
        Glycine: 1.276,
        Proline: 1.1,
        Serine: 1.034
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 1000
    },
    vitamins: {
        'Vitamin B12': 3,
        'Vitamin C': 29
    },
    minerals: {
        Iron: 1.2,
        Phosphorus: 300,
        Potassium: 200,
        Sodium: 100,
        Zinc: 2,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 209,
        Chloride: 150
    },
    cellular_bioactives: {
        'Coenzyme Q10': 2,
        Creatine: 50,
        Carnitine: 5,
        Inositol: 30
    },
    antioxidants: {
        Glutathione: 10
    },
    contaminants: {
        Mercury: 1,
        'Inorganic Arsenic': 0.5,
        Cadmium: 1,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.2,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
