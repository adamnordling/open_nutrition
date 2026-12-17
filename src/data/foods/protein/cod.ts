import type { SparseFoodProfile } from '../../../types/food.ts';

export const cod: SparseFoodProfile = {
    id: 'cod',
    displayName: 'Atlantic Cod (Cooked)',
    aliases: ['atlantic cod', 'torsk', 'white fish'],
    insights: {
        family: 'Gadus morhua (lean white fish)',
        tags: ['Iodine', 'Very lean', 'B12'],
        superpower: 'Almost pure protein, and one of the best natural sources of iodine.',
        nuance: 'Little omega-3 compared with oily fish, because cod stores its fat in the liver.',
        prepTip: 'It flakes when done, so take it off the heat early.'
    },
    general: { Calories: 105, Water: 76 },
    lipids: {
        'Total Fat': 0.86, 'Saturated Fat': 0.17, 'Myristic Acid (C14:0)': 12, 'Palmitic Acid (C16:0)': 115,
        'Stearic Acid (C18:0)': 35, 'Monounsaturated Fat': 0.12, 'Oleic Acid (C18:1)': 0.09, 'Palmitoleic Acid (C16:1)': 0.02,
        'Polyunsaturated Fat': 0.29, Cholesterol: 55,
        Phosphatidylcholine: 350, Phosphatidylethanolamine: 120, Phosphatidylserine: 30, Sphingomyelin: 25, Plasmalogens: 15,
        'Omega-3 Total': 0.17, ALA: 0.001, EPA: 0.004, DHA: 0.154, DPA: 0.01, 'Omega-6 Total': 0.035, LA: 0.006, AA: 0.028
    },
    proteins_and_aminos: {
        'Total Protein': 23, Tryptophan: 0.26, Threonine: 1.0, Isoleucine: 1.05, Leucine: 1.86, Lysine: 2.1, Methionine: 0.68,
        Cystine: 0.25, Phenylalanine: 0.89, Tyrosine: 0.77, Valine: 1.18, Histidine: 0.67, Alanine: 1.38, Arginine: 1.37,
        'Aspartic Acid': 2.34, 'Glutamic Acid': 3.4, Glycine: 1.1, Proline: 0.81, Serine: 0.93, Glutamine: 1.1, Taurine: 0.12,
        Hydroxyproline: 0.1
    },
    biogenic_amines: { Histamine: 0.3, Tyramine: 0.1 },
    nucleic_acids_and_purines: { 'Total Purines': 110, RNA: 160, DNA: 50 },
    vitamins: {
        'Vitamin A Total': 14, Retinol: 14, 'Vitamin B1 (Thiamine)': 0.09, 'Vitamin B2 (Riboflavin)': 0.08,
        'Vitamin B3 (Niacin)': 2.5, 'Vitamin B5 (Pantothenic Acid)': 0.18, 'Vitamin B6': 0.28, 'Vitamin B7 (Biotin)': 2,
        'Vitamin B9 (Folate DFE)': 8, 'Vitamin B12': 1.05, 'Vitamin C': 1, 'Vitamin D Total': 1.2,
        'Vitamin D3 (Cholecalciferol)': 1.2, 'Vitamin E Total': 0.8, 'Alpha-Tocopherol': 0.8, 'Vitamin K1': 0.1, Choline: 84,
        Betaine: 10
    },
    minerals: {
        Calcium: 14, Iron: 0.49, Magnesium: 42, Phosphorus: 138, Potassium: 244, Sodium: 78, Zinc: 0.58, Copper: 0.04,
        Manganese: 0.02, Selenium: 37.6, Iodine: 115, Chromium: 1, Molybdenum: 1, Fluoride: 30, Boron: 0.05, Silicon: 0.2,
        Sulfur: 230, Chloride: 120, Lithium: 1, Vanadium: 0.2, Cobalt: 0.5, Strontium: 0.2, Nickel: 1, Germanium: 0.02,
        Rubidium: 150, Tin: 0.02
    },
    cellular_bioactives: { 'Coenzyme Q10': 0.4, Creatine: 300, Carnosine: 2, Carnitine: 5, Inositol: 10 },
    antioxidants: { Glutathione: 6 },
    contaminants: { Mercury: 11, 'Inorganic Arsenic': 0.5, Cadmium: 0.2, Lead: 0.3 },
    absorption: { 'Total Protein': 0.95, Iron: 0.18, Iodine: 0.95 }
};
