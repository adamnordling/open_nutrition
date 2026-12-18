import type { SparseFoodProfile } from '../../../types/food.ts';

export const salami: SparseFoodProfile = {
    id: 'salami',
    displayName: 'Salami (Dry, Pork and Beef)',
    aliases: ['salami', 'dry salami', 'hard salami', 'cured sausage', 'pepperoni', 'korv'],
    insights: {
        family: 'Fermented cured sausage (pork and beef)',
        tags: ['High Sodium', 'Fermented', 'Thiamine', 'Processed'],
        superpower: 'A concentrated, shelf-stable protein and fat source with B vitamins, especially thiamine and B12.',
        nuance: 'High in sodium (about 1800 mg), saturated fat and nitrites; contains histamine and tyramine; processed red meat is linked to colorectal cancer risk.',
        prepTip: 'Keep portions small and pair with vegetables; avoid frequent daily intake.'
    },
    general: {
        Calories: 407,
        Water: 44
    },
    carbohydrates: {
        'Total Carbohydrates': 1.2
    },
    lipids: {
        'Total Fat': 33.7,
        'Saturated Fat': 12,
        'Myristic Acid (C14:0)': 1200,
        'Palmitic Acid (C16:0)': 6600,
        'Stearic Acid (C18:0)': 3600,
        'Monounsaturated Fat': 15,
        'Oleic Acid (C18:1)': 9,
        'Palmitoleic Acid (C16:1)': 1.5,
        'Polyunsaturated Fat': 3.5,
        'Trans Fat': 0.34,
        Cholesterol: 79,
        Phosphatidylcholine: 1260,
        Phosphatidylethanolamine: 542,
        Phosphatidylserine: 176,
        Sphingomyelin: 176,
        Plasmalogens: 88,
        'Omega-3 Total': 0.2,
        ALA: 0.2,
        'Omega-6 Total': 3.2,
        LA: 3,
        AA: 0.2
    },
    proteins_and_aminos: {
        'Total Protein': 22.6,
        Tryptophan: 0.255,
        Threonine: 0.994,
        Isoleucine: 1.04,
        Leucine: 1.831,
        Lysine: 2.079,
        Methionine: 0.671,
        Cystine: 0.249,
        Phenylalanine: 0.881,
        Tyrosine: 0.768,
        Valine: 1.153,
        Histidine: 0.655,
        Alanine: 1.356,
        Arginine: 1.356,
        'Aspartic Acid': 2.305,
        'Glutamic Acid': 3.367,
        Glycine: 1.085,
        Proline: 0.791,
        Serine: 0.904
    },
    biogenic_amines: {
        Histamine: 10,
        Tyramine: 10
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.5,
        'Vitamin B2 (Riboflavin)': 0.3,
        'Vitamin B3 (Niacin)': 5,
        'Vitamin B6': 0.3,
        'Vitamin B12': 1.7,
        Choline: 70
    },
    minerals: {
        Iron: 1.2,
        Magnesium: 20,
        Phosphorus: 250,
        Potassium: 350,
        Sodium: 1800,
        Zinc: 3,
        Selenium: 30,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 215,
        Chloride: 2700
    },
    cellular_bioactives: {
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
