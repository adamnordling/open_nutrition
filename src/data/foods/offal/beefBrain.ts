import type { SparseFoodProfile } from '../../../types/food.ts';

export const beefBrain: SparseFoodProfile = {
    id: 'beef_brain',
    displayName: 'Beef Brain (Simmered)',
    aliases: ['beef brain', 'cow brain', 'brains', 'hjärna', 'kalvhjärna'],
    insights: {
        family: 'Bos taurus (organ meat)',
        tags: ['DHA', 'Phosphatidylserine', 'B12', 'Cholesterol'],
        superpower: 'Rich in brain-structure fats including DHA and phosphatidylserine, with B12 and vitamin C.',
        nuance: 'Extremely high in cholesterol (about 2000 mg per 100 g). Brain and spinal tissue from cattle has prion (BSE) risk and is restricted or banned in many countries.',
        prepTip: 'Only from a regulated, trusted source; poach gently, then pan-fry.'
    },
    general: {
        Calories: 151,
        Water: 71
    },
    lipids: {
        'Total Fat': 10.9,
        'Saturated Fat': 2.4,
        'Myristic Acid (C14:0)': 72,
        'Palmitic Acid (C16:0)': 960,
        'Stearic Acid (C18:0)': 1080,
        'Monounsaturated Fat': 2.3,
        'Oleic Acid (C18:1)': 1.38,
        'Palmitoleic Acid (C16:1)': 0.23,
        'Polyunsaturated Fat': 1.6,
        'Trans Fat': 0.11,
        Cholesterol: 2043,
        Phosphatidylcholine: 3000,
        Phosphatidylethanolamine: 1290,
        Phosphatidylserine: 420,
        Sphingomyelin: 420,
        Plasmalogens: 210,
        'Omega-3 Total': 0.43,
        ALA: 0.03,
        DHA: 0.4,
        'Omega-6 Total': 0.4,
        LA: 0.1,
        AA: 0.3
    },
    proteins_and_aminos: {
        'Total Protein': 10.4,
        Tryptophan: 0.135,
        Threonine: 0.447,
        Isoleucine: 0.499,
        Leucine: 0.978,
        Lysine: 0.801,
        Methionine: 0.27,
        Cystine: 0.166,
        Phenylalanine: 0.551,
        Tyrosine: 0.416,
        Valine: 0.634,
        Histidine: 0.281,
        Alanine: 0.614,
        Arginine: 0.634,
        'Aspartic Acid': 0.978,
        'Glutamic Acid': 1.342,
        Glycine: 0.603,
        Proline: 0.52,
        Serine: 0.489
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 180
    },
    vitamins: {
        'Vitamin B2 (Riboflavin)': 0.2,
        'Vitamin B3 (Niacin)': 3.5,
        'Vitamin B5 (Pantothenic Acid)': 2,
        'Vitamin B6': 0.2,
        'Vitamin B9 (Folate DFE)': 5,
        'Vitamin B12': 9,
        'Vitamin C': 14
    },
    minerals: {
        Iron: 1.9,
        Magnesium: 12,
        Phosphorus: 300,
        Potassium: 200,
        Sodium: 130,
        Zinc: 1.2,
        Selenium: 20,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 99,
        Chloride: 195
    },
    cellular_bioactives: {
        'Coenzyme Q10': 2,
        Creatine: 50,
        Carnitine: 5,
        Inositol: 100
    },
    antioxidants: {
        Glutathione: 20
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
