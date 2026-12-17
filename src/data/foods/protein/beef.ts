import type { SparseFoodProfile } from '../../../types/food.ts';

export const beef: SparseFoodProfile = {
    id: 'beef',
    displayName: 'Ground Beef 10% Fat (Cooked)',
    aliases: ['beef', 'ground beef', 'minced beef', 'nötfärs'],
    insights: {
        family: 'Bos taurus (red meat)',
        tags: ['Haem iron', 'Zinc and B12', 'Creatine'],
        superpower: 'Haem iron, zinc and B12 in forms the body takes up well, plus creatine and carnitine.',
        nuance: 'Carries saturated and some natural trans fat. High red meat intake is linked to bowel cancer.',
        prepTip: 'Cook ground meat through. Avoid heavy charring.'
    },
    general: { Calories: 217, Water: 61 },
    lipids: {
        'Total Fat': 11.7, 'Saturated Fat': 4.6, 'Lauric Acid (C12:0)': 10, 'Myristic Acid (C14:0)': 340,
        'Pentadecanoic Acid (C15:0)': 55, 'Palmitic Acid (C16:0)': 2650, 'Stearic Acid (C18:0)': 1450, 'Arachidic Acid (C20:0)': 8,
        'Monounsaturated Fat': 4.9, 'Oleic Acid (C18:1)': 4.2, 'Palmitoleic Acid (C16:1)': 0.4, 'Vaccenic Acid (C18:1)': 0.2,
        'Polyunsaturated Fat': 0.45, 'Conjugated Linoleic Acid (CLA)': 50, 'Trans Fat': 0.55, Cholesterol: 88,
        Phosphatidylcholine: 260, Phosphatidylethanolamine: 140, Phosphatidylserine: 60, Sphingomyelin: 40, Plasmalogens: 60,
        'Omega-3 Total': 0.06, ALA: 0.04, EPA: 0.005, DPA: 0.015, 'Omega-6 Total': 0.34, LA: 0.29, AA: 0.045, DGLA: 0.005
    },
    proteins_and_aminos: {
        'Total Protein': 26, Tryptophan: 0.17, Threonine: 1.04, Isoleucine: 1.17, Leucine: 2.07, Lysine: 2.2, Methionine: 0.68,
        Cystine: 0.29, Phenylalanine: 1.03, Tyrosine: 0.83, Valine: 1.3, Histidine: 0.84, Alanine: 1.58, Arginine: 1.68,
        'Aspartic Acid': 2.36, 'Glutamic Acid': 3.9, Glycine: 1.6, Proline: 1.25, Serine: 1.03, Glutamine: 1.2, Taurine: 0.04,
        Hydroxyproline: 0.25, 'Beta-Alanine': 20
    },
    biogenic_amines: { Histamine: 0.2, Tyramine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 110, RNA: 160, DNA: 40 },
    vitamins: {
        'Vitamin A Total': 3, Retinol: 3, 'Vitamin B1 (Thiamine)': 0.05, 'Vitamin B2 (Riboflavin)': 0.19, 'Vitamin B3 (Niacin)': 5.6,
        'Vitamin B5 (Pantothenic Acid)': 0.65, 'Vitamin B6': 0.38, 'Vitamin B7 (Biotin)': 2, 'Vitamin B9 (Folate DFE)': 9,
        'Vitamin B12': 2.65, 'Vitamin D Total': 0.1, 'Vitamin D3 (Cholecalciferol)': 0.1, 'Vitamin E Total': 0.4,
        'Alpha-Tocopherol': 0.4, 'Vitamin K1': 1, 'Vitamin K2 (MK-4)': 5, Choline: 85, Betaine: 10
    },
    minerals: {
        Calcium: 13, Iron: 2.7, Magnesium: 22, Phosphorus: 210, Potassium: 333, Sodium: 68, Zinc: 6.4, Copper: 0.08,
        Manganese: 0.01, Selenium: 21, Iodine: 7, Chromium: 2, Molybdenum: 4, Fluoride: 22, Boron: 0.05, Silicon: 0.2,
        Sulfur: 230, Chloride: 70, Lithium: 0.4, Vanadium: 0.1, Cobalt: 1.2, Strontium: 0.02, Nickel: 2, Germanium: 0.02,
        Rubidium: 300, Tin: 0.02
    },
    cellular_bioactives: {
        'Coenzyme Q10': 3.1, Inositol: 9, Creatine: 350, Carnosine: 250, Carnitine: 80, Ergothioneine: 0.1, Spermidine: 0.3,
        'Nicotinamide Riboside (NR)': 0.1
    },
    antioxidants: { Glutathione: 13 },
    contaminants: { Mercury: 0.2, 'Inorganic Arsenic': 0.2, Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.94, Iron: 0.2, Zinc: 0.4, 'Vitamin B12': 0.6 }
};
