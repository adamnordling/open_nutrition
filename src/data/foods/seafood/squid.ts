import type { SparseFoodProfile } from '../../../types/food.ts';

export const squid: SparseFoodProfile = {
    id: 'squid',
    displayName: 'Squid (Cooked)',
    aliases: ['squid', 'calamari', 'bläckfisk', 'bläckfiskar'],
    insights: {
        family: 'Teuthida (cephalopod mollusk)',
        tags: ['Copper', 'B12', 'Selenium', 'Lean Protein'],
        superpower: 'Lean protein with very high copper and good B12, selenium and phosphorus.',
        nuance: 'High in cholesterol (about 230 mg); frying adds a lot of fat.',
        prepTip: 'Cook very briefly or slowly for over 30 minutes; in between it turns rubbery.'
    },
    general: {
        Calories: 175,
        Water: 64
    },
    carbohydrates: {
        'Total Carbohydrates': 7.8
    },
    lipids: {
        'Total Fat': 2.2,
        'Saturated Fat': 0.6,
        'Myristic Acid (C14:0)': 90,
        'Palmitic Acid (C16:0)': 342,
        'Stearic Acid (C18:0)': 90,
        'Monounsaturated Fat': 0.3,
        'Oleic Acid (C18:1)': 0.18,
        'Palmitoleic Acid (C16:1)': 0.03,
        'Polyunsaturated Fat': 0.7,
        'Trans Fat': 0.02,
        Cholesterol: 233,
        Phosphatidylcholine: 157,
        Phosphatidylethanolamine: 68,
        Phosphatidylserine: 22,
        Sphingomyelin: 22,
        Plasmalogens: 11,
        'Omega-3 Total': 0.43,
        ALA: 0.01,
        EPA: 0.1,
        DHA: 0.3,
        DPA: 0.02,
        'Omega-6 Total': 0.11,
        LA: 0.01,
        AA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 17.9,
        Tryptophan: 0.202,
        Threonine: 0.788,
        Isoleucine: 0.823,
        Leucine: 1.45,
        Lysine: 1.647,
        Methionine: 0.532,
        Cystine: 0.197,
        Phenylalanine: 0.698,
        Tyrosine: 0.609,
        Valine: 0.913,
        Histidine: 0.519,
        Alanine: 1.074,
        Arginine: 1.074,
        'Aspartic Acid': 1.826,
        'Glutamic Acid': 2.667,
        Glycine: 0.859,
        Proline: 0.627,
        Serine: 0.716,
        Taurine: 0.2
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 90
    },
    vitamins: {
        'Vitamin A Total': 10,
        Retinol: 10,
        'Vitamin B1 (Thiamine)': 0.05,
        'Vitamin B2 (Riboflavin)': 0.5,
        'Vitamin B3 (Niacin)': 2.5,
        'Vitamin B5 (Pantothenic Acid)': 0.5,
        'Vitamin B6': 0.1,
        'Vitamin B9 (Folate DFE)': 16,
        'Vitamin B12': 1.3,
        'Vitamin C': 4.7,
        'Vitamin E Total': 1.2,
        'Alpha-Tocopherol': 1.2,
        Choline: 70
    },
    minerals: {
        Calcium: 32,
        Iron: 0.7,
        Magnesium: 33,
        Phosphorus: 251,
        Potassium: 237,
        Sodium: 44,
        Zinc: 1.5,
        Copper: 1.9,
        Manganese: 0.3,
        Selenium: 89,
        Iodine: 20,
        Molybdenum: 2,
        Fluoride: 50,
        Sulfur: 170,
        Chloride: 66
    },
    cellular_bioactives: {
        'Coenzyme Q10': 1,
        Creatine: 20,
        Carnitine: 3,
        Inositol: 15
    },
    contaminants: {
        Mercury: 3,
        'Inorganic Arsenic': 0.5,
        Cadmium: 15,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.18,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
