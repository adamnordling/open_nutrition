import type { SparseFoodProfile } from '../../../types/food.ts';

export const tuna: SparseFoodProfile = {
    id: 'tuna_canned',
    displayName: 'Tuna, Light, Canned in Water',
    aliases: ['tuna', 'canned tuna', 'tonfisk'],
    insights: {
        family: 'Katsuwonus pelamis (skipjack)',
        tags: ['Selenium', 'Niacin', 'Pantry protein'],
        superpower: 'Very high in selenium and niacin, cheap and ready to eat.',
        nuance: 'Holds some mercury. Light (skipjack) has far less than albacore or bigeye.',
        prepTip: 'Canned in water keeps it lean. Drain it well.'
    },
    general: { Calories: 116, Water: 73 },
    lipids: {
        'Total Fat': 0.82, 'Saturated Fat': 0.23, 'Myristic Acid (C14:0)': 20, 'Palmitic Acid (C16:0)': 150,
        'Stearic Acid (C18:0)': 50, 'Monounsaturated Fat': 0.16, 'Oleic Acid (C18:1)': 0.11, 'Palmitoleic Acid (C16:1)': 0.02,
        'Polyunsaturated Fat': 0.34, 'Trans Fat': 0.01, Cholesterol: 36,
        Phosphatidylcholine: 180, Phosphatidylethanolamine: 80, Phosphatidylserine: 20, Sphingomyelin: 20, Plasmalogens: 10,
        'Omega-3 Total': 0.28, EPA: 0.047, DHA: 0.22, DPA: 0.008, 'Omega-6 Total': 0.04, LA: 0.01, AA: 0.03
    },
    proteins_and_aminos: {
        'Total Protein': 25.5, Tryptophan: 0.29, Threonine: 1.12, Isoleucine: 1.18, Leucine: 2.07, Lysine: 2.34, Methionine: 0.75,
        Cystine: 0.27, Phenylalanine: 1.0, Tyrosine: 0.86, Valine: 1.31, Histidine: 0.75, Alanine: 1.54, Arginine: 1.53,
        'Aspartic Acid': 2.61, 'Glutamic Acid': 3.8, Glycine: 1.22, Proline: 0.9, Serine: 1.04, Glutamine: 1.1, Taurine: 0.1,
        Hydroxyproline: 0.08
    },
    biogenic_amines: { Histamine: 2, Tyramine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 130, RNA: 180, DNA: 50 },
    vitamins: {
        'Vitamin A Total': 17, Retinol: 17, 'Vitamin B1 (Thiamine)': 0.03, 'Vitamin B2 (Riboflavin)': 0.07,
        'Vitamin B3 (Niacin)': 13.3, 'Vitamin B5 (Pantothenic Acid)': 0.21, 'Vitamin B6': 0.35, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 4, 'Vitamin B12': 2.99, 'Vitamin D Total': 1.2, 'Vitamin D3 (Cholecalciferol)': 1.2,
        'Vitamin E Total': 0.33, 'Alpha-Tocopherol': 0.33, 'Vitamin K1': 0.2, Choline: 29, Betaine: 5
    },
    minerals: {
        Calcium: 11, Iron: 1.53, Magnesium: 27, Phosphorus: 163, Potassium: 237, Sodium: 247, Zinc: 0.77, Copper: 0.05,
        Manganese: 0.01, Selenium: 80, Iodine: 12, Chromium: 1, Molybdenum: 1, Fluoride: 30, Boron: 0.05, Silicon: 0.3,
        Sulfur: 250, Chloride: 380, Lithium: 0.8, Vanadium: 0.2, Cobalt: 1, Strontium: 0.1, Nickel: 3, Germanium: 0.02,
        Rubidium: 120, Tin: 5
    },
    cellular_bioactives: { 'Coenzyme Q10': 1.5, Creatine: 300, Carnosine: 50, Carnitine: 6, Inositol: 10 },
    antioxidants: { Glutathione: 3 },
    contaminants: { Mercury: 13, 'Inorganic Arsenic': 0.5, Cadmium: 1.5, Lead: 1 },
    absorption: { 'Total Protein': 0.95, Iron: 0.18 }
};
