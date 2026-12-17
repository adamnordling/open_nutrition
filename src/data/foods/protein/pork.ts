import type { SparseFoodProfile } from '../../../types/food.ts';

export const pork: SparseFoodProfile = {
    id: 'pork_loin',
    displayName: 'Pork Loin (Cooked)',
    aliases: ['pork', 'pork loin', 'fläskkarré', 'fläskfilé'],
    insights: {
        family: 'Sus domesticus (red meat)',
        tags: ['Thiamine', 'Selenium', 'Lean cut'],
        superpower: 'One of the richest everyday sources of thiamine (B1), with plenty of selenium and B6.',
        nuance: 'Counts as red meat. Processed pork such as bacon and ham is a different food with more risk.',
        prepTip: 'Cook to 63 °C and rest it, so it stays juicy.'
    },
    general: { Calories: 196, Water: 61 },
    lipids: {
        'Total Fat': 8, 'Saturated Fat': 2.8, 'Myristic Acid (C14:0)': 100, 'Palmitic Acid (C16:0)': 1750,
        'Stearic Acid (C18:0)': 920, 'Arachidic Acid (C20:0)': 10, 'Monounsaturated Fat': 3.4, 'Oleic Acid (C18:1)': 3.1,
        'Palmitoleic Acid (C16:1)': 0.22, 'Polyunsaturated Fat': 0.8, 'Trans Fat': 0.05, Cholesterol: 80,
        Phosphatidylcholine: 250, Phosphatidylethanolamine: 120, Phosphatidylserine: 40, Sphingomyelin: 45, Plasmalogens: 20,
        'Omega-3 Total': 0.03, ALA: 0.02, DPA: 0.01, 'Omega-6 Total': 0.7, LA: 0.63, AA: 0.06, DGLA: 0.01
    },
    proteins_and_aminos: {
        'Total Protein': 29, Tryptophan: 0.33, Threonine: 1.23, Isoleucine: 1.34, Leucine: 2.3, Lysine: 2.5, Methionine: 0.76,
        Cystine: 0.36, Phenylalanine: 1.14, Tyrosine: 1.0, Valine: 1.56, Histidine: 1.14, Alanine: 1.69, Arginine: 1.8,
        'Aspartic Acid': 2.7, 'Glutamic Acid': 4.4, Glycine: 1.4, Proline: 1.2, Serine: 1.2, Glutamine: 1.3, Taurine: 0.06,
        Hydroxyproline: 0.2, 'Beta-Alanine': 20
    },
    biogenic_amines: { Histamine: 0.2, Tyramine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 130, RNA: 180, DNA: 45 },
    vitamins: {
        'Vitamin A Total': 2, Retinol: 2, 'Vitamin B1 (Thiamine)': 0.82, 'Vitamin B2 (Riboflavin)': 0.3, 'Vitamin B3 (Niacin)': 7.9,
        'Vitamin B5 (Pantothenic Acid)': 0.9, 'Vitamin B6': 0.55, 'Vitamin B7 (Biotin)': 4, 'Vitamin B9 (Folate DFE)': 1,
        'Vitamin B12': 0.6, 'Vitamin C': 0.5, 'Vitamin D Total': 0.6, 'Vitamin D3 (Cholecalciferol)': 0.6, 'Vitamin E Total': 0.2,
        'Alpha-Tocopherol': 0.2, 'Vitamin K2 (MK-4)': 2, Choline: 85, Betaine: 3
    },
    minerals: {
        Calcium: 18, Iron: 0.9, Magnesium: 26, Phosphorus: 245, Potassium: 390, Sodium: 55, Zinc: 2.3, Copper: 0.07,
        Manganese: 0.01, Selenium: 45, Iodine: 4, Chromium: 2, Molybdenum: 3, Fluoride: 30, Boron: 0.05, Silicon: 0.2,
        Sulfur: 250, Chloride: 65, Lithium: 0.4, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.03, Nickel: 2, Germanium: 0.02,
        Rubidium: 350, Tin: 0.02
    },
    cellular_bioactives: {
        'Coenzyme Q10': 2, Inositol: 15, Creatine: 400, Carnosine: 270, Carnitine: 25, Spermidine: 0.2,
        'Nicotinamide Riboside (NR)': 0.1
    },
    antioxidants: { Glutathione: 18 },
    contaminants: { Mercury: 0.3, 'Inorganic Arsenic': 0.2, Cadmium: 0.3, Lead: 0.3 },
    absorption: { 'Total Protein': 0.94, Iron: 0.2, Zinc: 0.35 }
};
