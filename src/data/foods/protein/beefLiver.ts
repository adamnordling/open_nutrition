import type { SparseFoodProfile } from '../../../types/food.ts';

export const beefLiver: SparseFoodProfile = {
    id: 'beef_liver',
    displayName: 'Beef Liver (Cooked)',
    aliases: ['beef liver', 'nötlever'],
    insights: {
        family: 'Bos taurus (organ meat)',
        tags: ['Vitamin A', 'B12', 'Copper'],
        superpower: 'The most nutrient-dense common food: huge amounts of vitamin A, B12, copper, riboflavin and folate.',
        nuance: 'So rich in retinol and copper that one portion a week is enough. Avoid it in pregnancy.',
        prepTip: 'Soak in milk for a milder taste, and fry briefly so it stays tender.'
    },
    general: { Calories: 191, Water: 59 },
    carbohydrates: { 'Total Carbohydrates': 5.1 },
    lipids: {
        'Total Fat': 5.3, 'Saturated Fat': 1.7, 'Myristic Acid (C14:0)': 40, 'Palmitic Acid (C16:0)': 600, 'Stearic Acid (C18:0)': 960,
        'Monounsaturated Fat': 0.7, 'Oleic Acid (C18:1)': 0.55, 'Palmitoleic Acid (C16:1)': 0.06,
        'Polyunsaturated Fat': 1.1, 'Trans Fat': 0.17, Cholesterol: 381,
        Phosphatidylcholine: 2500, Phosphatidylethanolamine: 1000, Phosphatidylserine: 90, Sphingomyelin: 250, Plasmalogens: 30,
        'Omega-3 Total': 0.11, ALA: 0.02, EPA: 0.01, DHA: 0.02, DPA: 0.06, 'Omega-6 Total': 0.85, LA: 0.45, AA: 0.29, DGLA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 29, Tryptophan: 0.38, Threonine: 1.24, Isoleucine: 1.38, Leucine: 2.72, Lysine: 2.24, Methionine: 0.75,
        Cystine: 0.47, Phenylalanine: 1.55, Tyrosine: 1.15, Valine: 1.77, Histidine: 0.79, Alanine: 1.71, Arginine: 1.77,
        'Aspartic Acid': 2.74, 'Glutamic Acid': 3.73, Glycine: 1.69, Proline: 1.44, Serine: 1.37, Glutamine: 1.3, Taurine: 0.07,
        Hydroxyproline: 0.1
    },
    biogenic_amines: { Histamine: 0.5, Tyramine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 220, RNA: 900, DNA: 300 },
    vitamins: {
        'Vitamin A Total': 9440, Retinol: 9430, 'Beta-Carotene': 110, 'Vitamin B1 (Thiamine)': 0.19, 'Vitamin B2 (Riboflavin)': 3.4,
        'Vitamin B3 (Niacin)': 17.5, 'Vitamin B5 (Pantothenic Acid)': 7.1, 'Vitamin B6': 1.02, 'Vitamin B7 (Biotin)': 40,
        'Vitamin B9 (Folate DFE)': 253, 'Vitamin B12': 70.6, 'Vitamin C': 1.9, 'Vitamin D Total': 1.2,
        'Vitamin D3 (Cholecalciferol)': 1.2, 'Vitamin E Total': 0.5, 'Alpha-Tocopherol': 0.5, 'Vitamin K1': 3.3,
        'Vitamin K2 (MK-4)': 10, Choline: 426, Betaine: 5
    },
    minerals: {
        Calcium: 6, Iron: 6.5, Magnesium: 21, Phosphorus: 497, Potassium: 352, Sodium: 79, Zinc: 5.3, Copper: 14.6,
        Manganese: 0.36, Selenium: 36, Iodine: 15, Chromium: 3, Molybdenum: 140, Fluoride: 5, Boron: 0.1, Silicon: 0.3,
        Sulfur: 250, Chloride: 110, Lithium: 0.5, Vanadium: 0.5, Cobalt: 8, Strontium: 0.02, Nickel: 2, Germanium: 0.02,
        Rubidium: 450, Tin: 0.03
    },
    cellular_bioactives: {
        'Coenzyme Q10': 3.9, Inositol: 60, PABA: 0.3, Carnitine: 15, Carnosine: 40, Creatine: 15, Spermidine: 3, Ergothioneine: 0.2,
        'Nicotinamide Riboside (NR)': 0.5
    },
    antioxidants: { Glutathione: 40 },
    contaminants: { Mercury: 0.5, 'Inorganic Arsenic': 0.5, Cadmium: 6, Lead: 2 },
    absorption: { 'Total Protein': 0.94, Iron: 0.2, Zinc: 0.35, 'Vitamin B12': 0.1, Retinol: 0.75, 'Vitamin A Total': 0.75 }
};
