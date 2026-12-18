import type { SparseFoodProfile } from '../../../types/food.ts';

export const oysters: SparseFoodProfile = {
    id: 'oysters',
    displayName: 'Oysters (Raw)',
    aliases: ['oysters', 'oyster', 'raw oysters', 'ostron'],
    insights: {
        family: 'Crassostrea / Ostrea spp. (bivalve mollusk)',
        tags: ['Zinc', 'Copper', 'B12', 'Selenium'],
        superpower: 'The richest food source of zinc (tens of mg per 100 g), plus copper, B12, selenium and vitamin D.',
        nuance: 'Raw shellfish can carry Vibrio and norovirus; oysters also concentrate cadmium. Zinc varies a lot by species.',
        prepTip: 'Eat from a trusted supplier, very fresh, or cook until firm if pregnant or immunocompromised.'
    },
    general: {
        Calories: 70,
        Water: 85
    },
    carbohydrates: {
        'Total Carbohydrates': 4.2
    },
    lipids: {
        'Total Fat': 2.5,
        'Saturated Fat': 0.6,
        'Myristic Acid (C14:0)': 90,
        'Palmitic Acid (C16:0)': 342,
        'Stearic Acid (C18:0)': 90,
        'Monounsaturated Fat': 0.4,
        'Oleic Acid (C18:1)': 0.24,
        'Palmitoleic Acid (C16:1)': 0.04,
        'Polyunsaturated Fat': 1,
        'Trans Fat': 0.03,
        Cholesterol: 55,
        Phosphatidylcholine: 168,
        Phosphatidylethanolamine: 72,
        Phosphatidylserine: 24,
        Sphingomyelin: 24,
        Plasmalogens: 12,
        'Omega-3 Total': 0.44,
        ALA: 0.02,
        EPA: 0.2,
        DHA: 0.2,
        DPA: 0.02,
        'Omega-6 Total': 0.13,
        LA: 0.03,
        AA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 8,
        Tryptophan: 0.09,
        Threonine: 0.352,
        Isoleucine: 0.368,
        Leucine: 0.648,
        Lysine: 0.736,
        Methionine: 0.238,
        Cystine: 0.088,
        Phenylalanine: 0.312,
        Tyrosine: 0.272,
        Valine: 0.408,
        Histidine: 0.232,
        Alanine: 0.48,
        Arginine: 0.48,
        'Aspartic Acid': 0.816,
        'Glutamic Acid': 1.192,
        Glycine: 0.384,
        Proline: 0.28,
        Serine: 0.32,
        Taurine: 0.3
    },
    biogenic_amines: {
        Histamine: 0.5,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 90
    },
    vitamins: {
        'Vitamin A Total': 20,
        Retinol: 20,
        'Vitamin B1 (Thiamine)': 0.1,
        'Vitamin B2 (Riboflavin)': 0.2,
        'Vitamin B3 (Niacin)': 2,
        'Vitamin B6': 0.1,
        'Vitamin B9 (Folate DFE)': 10,
        'Vitamin B12': 16,
        'Vitamin C': 3.7,
        'Vitamin D Total': 0.3,
        'Vitamin D3 (Cholecalciferol)': 0.3,
        'Vitamin E Total': 0.9,
        'Alpha-Tocopherol': 0.9,
        Choline: 65
    },
    minerals: {
        Calcium: 10,
        Iron: 5.1,
        Magnesium: 22,
        Phosphorus: 162,
        Potassium: 168,
        Sodium: 90,
        Zinc: 45,
        Copper: 3,
        Manganese: 0.4,
        Selenium: 65,
        Iodine: 160,
        Molybdenum: 2,
        Fluoride: 50,
        Sulfur: 76,
        Chloride: 135
    },
    cellular_bioactives: {
        'Coenzyme Q10': 1,
        Creatine: 20,
        Carnitine: 3,
        Inositol: 15
    },
    contaminants: {
        Mercury: 1,
        'Inorganic Arsenic': 0.5,
        Cadmium: 60,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.18,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
