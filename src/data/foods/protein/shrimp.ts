import type { SparseFoodProfile } from '../../../types/food.ts';

export const shrimp: SparseFoodProfile = {
    id: 'shrimp',
    displayName: 'Shrimp (Cooked)',
    aliases: ['shrimp', 'prawns', 'räkor'],
    insights: {
        family: 'Decapod crustaceans (shellfish)',
        tags: ['Astaxanthin', 'Selenium', 'Very lean'],
        superpower: 'Lean protein with selenium, B12, iodine and the pink antioxidant astaxanthin.',
        nuance: 'High in cholesterol, low in saturated fat. A common allergen. Shrimp in brine is salty.',
        prepTip: 'Cook only until pink and curled; longer turns it rubbery.'
    },
    general: { Calories: 99, Water: 75 },
    carbohydrates: { 'Total Carbohydrates': 0.2 },
    lipids: {
        'Total Fat': 0.3, 'Saturated Fat': 0.08, 'Palmitic Acid (C16:0)': 45, 'Stearic Acid (C18:0)': 25,
        'Monounsaturated Fat': 0.06, 'Oleic Acid (C18:1)': 0.04, 'Palmitoleic Acid (C16:1)': 0.01, 'Polyunsaturated Fat': 0.12,
        Cholesterol: 189,
        Phosphatidylcholine: 250, Phosphatidylethanolamine: 100, Phosphatidylserine: 20, Sphingomyelin: 15, Plasmalogens: 20,
        'Omega-3 Total': 0.06, EPA: 0.03, DHA: 0.03, 'Omega-6 Total': 0.05, LA: 0.02, AA: 0.03
    },
    proteins_and_aminos: {
        'Total Protein': 24, Tryptophan: 0.28, Threonine: 0.86, Isoleucine: 1.03, Leucine: 1.9, Lysine: 2.09, Methionine: 0.68,
        Cystine: 0.27, Phenylalanine: 1.01, Tyrosine: 0.89, Valine: 1.02, Histidine: 0.48, Alanine: 1.36, Arginine: 2.1,
        'Aspartic Acid': 2.48, 'Glutamic Acid': 4.1, Glycine: 1.45, Proline: 0.79, Serine: 0.94, Glutamine: 1.3, Taurine: 0.15,
        Hydroxyproline: 0.1
    },
    biogenic_amines: { Histamine: 0.5, Tyramine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 145, RNA: 180, DNA: 50 },
    vitamins: {
        'Vitamin A Total': 90, Retinol: 90, 'Vitamin B1 (Thiamine)': 0.03, 'Vitamin B2 (Riboflavin)': 0.02,
        'Vitamin B3 (Niacin)': 2.7, 'Vitamin B5 (Pantothenic Acid)': 0.5, 'Vitamin B6': 0.24, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 24, 'Vitamin B12': 1.66, 'Vitamin D Total': 0.1, 'Vitamin D3 (Cholecalciferol)': 0.1,
        'Vitamin E Total': 2.2, 'Alpha-Tocopherol': 2.2, 'Vitamin K1': 0.4, Choline: 135, Betaine: 200
    },
    minerals: {
        Calcium: 70, Iron: 0.5, Magnesium: 39, Phosphorus: 237, Potassium: 259, Sodium: 111, Zinc: 1.64, Copper: 0.26,
        Manganese: 0.03, Selenium: 38, Iodine: 40, Chromium: 2, Molybdenum: 3, Fluoride: 200, Boron: 0.1, Silicon: 0.5,
        Sulfur: 250, Chloride: 200, Lithium: 2, Vanadium: 0.5, Cobalt: 2, Strontium: 0.6, Nickel: 4, Germanium: 0.02,
        Rubidium: 100, Tin: 0.05
    },
    cellular_bioactives: { 'Coenzyme Q10': 0.5, Creatine: 15, Carnitine: 4, Inositol: 15 },
    antioxidants: { Astaxanthin: 1, Glutathione: 8 },
    contaminants: { Mercury: 1, 'Inorganic Arsenic': 1, Cadmium: 2, Lead: 1 },
    absorption: { 'Total Protein': 0.94, Iron: 0.18, Zinc: 0.35, Astaxanthin: 0.4 }
};
