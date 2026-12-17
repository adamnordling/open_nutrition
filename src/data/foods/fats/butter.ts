import type { SparseFoodProfile } from '../../../types/food.ts';

export const butter: SparseFoodProfile = {
    id: 'butter',
    displayName: 'Butter (Salted)',
    aliases: ['butter', 'smör'],
    insights: {
        family: 'Dairy fat (cow milk)',
        tags: ['Saturated fat', 'Vitamin A', 'Butyrate'],
        superpower: 'Carries vitamin A, some vitamin K2 and short-chain butyric acid.',
        nuance: 'Mostly saturated fat, which raises LDL cholesterol.',
        prepTip: 'Browns and burns easily: use moderate heat.'
    },
    general: { Calories: 717, Water: 16 },
    carbohydrates: { 'Total Carbohydrates': 0.06, 'Total Sugars': 0.06, Lactose: 0.06 },
    lipids: {
        'Total Fat': 81, 'Saturated Fat': 51, 'Butyric Acid (C4:0)': 2600, 'Caproic Acid (C6:0)': 1600, 'Caprylic Acid (C8:0)': 960,
        'Capric Acid (C10:0)': 2100, 'Lauric Acid (C12:0)': 2450, 'Myristic Acid (C14:0)': 8700, 'Pentadecanoic Acid (C15:0)': 900,
        'Palmitic Acid (C16:0)': 22000, 'Stearic Acid (C18:0)': 9100, 'Arachidic Acid (C20:0)': 130, 'Monounsaturated Fat': 21,
        'Oleic Acid (C18:1)': 18, 'Palmitoleic Acid (C16:1)': 1.1, 'Vaccenic Acid (C18:1)': 1.5, 'Polyunsaturated Fat': 3,
        'Conjugated Linoleic Acid (CLA)': 400, 'Trans Fat': 3.3, Cholesterol: 215, Phosphatidylcholine: 50, Phosphatidylethanolamine: 50,
        Phosphatidylserine: 15, Sphingomyelin: 50, Plasmalogens: 8, 'Omega-3 Total': 0.32, ALA: 0.32, 'Omega-6 Total': 2.2, LA: 2.2
    },
    proteins_and_aminos: {
        'Total Protein': 0.85, Tryptophan: 0.012, Threonine: 0.038, Isoleucine: 0.051, Leucine: 0.083, Lysine: 0.067, Methionine: 0.021, Cystine: 0.008,
        Phenylalanine: 0.041, Tyrosine: 0.041, Valine: 0.057, Histidine: 0.023, Alanine: 0.029, Arginine: 0.031, 'Aspartic Acid': 0.064,
        'Glutamic Acid': 0.178, Glycine: 0.018, Proline: 0.082, Serine: 0.046
    },
    vitamins: {
        'Vitamin A Total': 684, Retinol: 671, 'Beta-Carotene': 158, 'Vitamin B2 (Riboflavin)': 0.034, 'Vitamin B5 (Pantothenic Acid)': 0.11,
        'Vitamin B12': 0.17, 'Vitamin D Total': 1.5, 'Vitamin D3 (Cholecalciferol)': 1.5, 'Vitamin E Total': 2.32, 'Alpha-Tocopherol': 2.32,
        'Vitamin K1': 7, 'Vitamin K2 (MK-4)': 15, Choline: 18.8, Betaine: 0.3
    },
    minerals: {
        Calcium: 24, Iron: 0.02, Magnesium: 2, Phosphorus: 24, Potassium: 24, Sodium: 576, Zinc: 0.09, Selenium: 1, Iodine: 30,
        Fluoride: 3, Sulfur: 8, Chloride: 900, Rubidium: 15
    },
    contaminants: { Lead: 0.3 }
};
