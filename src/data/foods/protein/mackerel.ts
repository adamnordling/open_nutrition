import type { SparseFoodProfile } from '../../../types/food.ts';

export const mackerel: SparseFoodProfile = {
    id: 'mackerel',
    displayName: 'Atlantic Mackerel (Cooked)',
    aliases: ['mackerel', 'makrill'],
    insights: {
        family: 'Scomber scombrus (oily fish)',
        tags: ['EPA and DHA', 'B12', 'Vitamin D'],
        superpower: 'Very rich in B12, selenium, vitamin D and omega-3, from a small and sustainable-sized fish.',
        nuance: 'Fat and omega-3 swing widely with season. King mackerel is a different, high-mercury fish.',
        prepTip: 'Eat very fresh or well chilled: it forms histamine quickly.'
    },
    general: { Calories: 262, Water: 53 },
    lipids: {
        'Total Fat': 17.8, 'Saturated Fat': 4.2, 'Myristic Acid (C14:0)': 900, 'Palmitic Acid (C16:0)': 2500, 'Stearic Acid (C18:0)': 600,
        'Monounsaturated Fat': 7, 'Oleic Acid (C18:1)': 2.9, 'Palmitoleic Acid (C16:1)': 0.7,
        'Polyunsaturated Fat': 4.3, 'Trans Fat': 0.05, Cholesterol: 75,
        Phosphatidylcholine: 700, Phosphatidylethanolamine: 300, Phosphatidylserine: 100, Sphingomyelin: 100, Plasmalogens: 50,
        'Omega-3 Total': 2.6, ALA: 0.2, EPA: 0.9, DHA: 1.3, DPA: 0.1, SDA: 0.08, ETA: 0.02, 'Omega-6 Total': 0.35, LA: 0.25, AA: 0.08
    },
    proteins_and_aminos: {
        'Total Protein': 23.9, Tryptophan: 0.27, Threonine: 1.05, Isoleucine: 1.1, Leucine: 1.94, Lysine: 2.19, Methionine: 0.71,
        Cystine: 0.26, Phenylalanine: 0.93, Tyrosine: 0.81, Valine: 1.23, Histidine: 0.7, Alanine: 1.44, Arginine: 1.43,
        'Aspartic Acid': 2.45, 'Glutamic Acid': 3.56, Glycine: 1.15, Proline: 0.84, Serine: 0.97, Glutamine: 1.1, Taurine: 0.1,
        Hydroxyproline: 0.12
    },
    biogenic_amines: { Histamine: 2, Tyramine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 145, RNA: 220, DNA: 70 },
    vitamins: {
        'Vitamin A Total': 54, Retinol: 54, 'Vitamin B1 (Thiamine)': 0.16, 'Vitamin B2 (Riboflavin)': 0.41, 'Vitamin B3 (Niacin)': 6.9,
        'Vitamin B5 (Pantothenic Acid)': 1, 'Vitamin B6': 0.46, 'Vitamin B7 (Biotin)': 5, 'Vitamin B9 (Folate DFE)': 2, 'Vitamin B12': 19,
        'Vitamin C': 0.4, 'Vitamin D Total': 9, 'Vitamin D3 (Cholecalciferol)': 9, 'Vitamin E Total': 1.5, 'Alpha-Tocopherol': 1.5,
        'Vitamin K1': 5, Choline: 65, Betaine: 3
    },
    minerals: {
        Calcium: 15, Iron: 1.57, Magnesium: 97, Phosphorus: 278, Potassium: 401, Sodium: 83, Zinc: 0.94, Copper: 0.1, Manganese: 0.02,
        Selenium: 52, Iodine: 35, Chromium: 1, Molybdenum: 2, Fluoride: 30, Boron: 0.05, Silicon: 0.2, Sulfur: 230, Chloride: 110,
        Lithium: 0.8, Vanadium: 0.3, Cobalt: 2, Strontium: 0.2, Nickel: 2, Germanium: 0.02, Rubidium: 150, Tin: 0.02
    },
    cellular_bioactives: { 'Coenzyme Q10': 4, Creatine: 350, Carnosine: 2, Carnitine: 5, Inositol: 15, Spermidine: 0.1 },
    antioxidants: { Glutathione: 5 },
    contaminants: { Mercury: 5, 'Inorganic Arsenic': 0.5, Cadmium: 1, Lead: 0.5 },
    absorption: { 'Total Protein': 0.94, Iron: 0.18, 'Vitamin D Total': 0.8, 'Vitamin B12': 0.4 }
};
