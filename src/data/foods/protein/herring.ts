import type { SparseFoodProfile } from '../../../types/food.ts';

export const herring: SparseFoodProfile = {
    id: 'herring',
    displayName: 'Atlantic Herring (Cooked)',
    aliases: ['herring', 'sill', 'strömming'],
    insights: {
        family: 'Clupea harengus (oily fish)',
        tags: ['EPA and DHA', 'Vitamin D', 'B12'],
        superpower: 'One of the best sources of vitamin D, B12, omega-3 and selenium, and a low-mercury fish.',
        nuance: 'Baltic herring can carry dioxins, so check national advice. Pickled herring adds much salt and sugar.',
        prepTip: 'Fry or bake fresh herring; the soft bones add calcium.'
    },
    general: { Calories: 203, Water: 64 },
    lipids: {
        'Total Fat': 11.6, 'Saturated Fat': 2.6, 'Myristic Acid (C14:0)': 750, 'Palmitic Acid (C16:0)': 1650, 'Stearic Acid (C18:0)': 130,
        'Monounsaturated Fat': 4.8, 'Oleic Acid (C18:1)': 1.9, 'Palmitoleic Acid (C16:1)': 1.1,
        'Polyunsaturated Fat': 2.7, 'Trans Fat': 0.05, Cholesterol: 77,
        Phosphatidylcholine: 600, Phosphatidylethanolamine: 250, Phosphatidylserine: 90, Sphingomyelin: 100, Plasmalogens: 40,
        'Omega-3 Total': 2.3, ALA: 0.13, EPA: 0.91, DHA: 1.1, DPA: 0.07, SDA: 0.08, 'Omega-6 Total': 0.25, LA: 0.17, AA: 0.08
    },
    proteins_and_aminos: {
        'Total Protein': 23, Tryptophan: 0.26, Threonine: 1.01, Isoleucine: 1.06, Leucine: 1.87, Lysine: 2.11, Methionine: 0.68,
        Cystine: 0.25, Phenylalanine: 0.9, Tyrosine: 0.78, Valine: 1.19, Histidine: 0.68, Alanine: 1.39, Arginine: 1.38,
        'Aspartic Acid': 2.36, 'Glutamic Acid': 3.44, Glycine: 1.11, Proline: 0.81, Serine: 0.94, Glutamine: 1.1, Taurine: 0.12,
        Hydroxyproline: 0.12
    },
    biogenic_amines: { Histamine: 1, Tyramine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 200, RNA: 300, DNA: 90 },
    vitamins: {
        'Vitamin A Total': 31, Retinol: 31, 'Vitamin B1 (Thiamine)': 0.11, 'Vitamin B2 (Riboflavin)': 0.3, 'Vitamin B3 (Niacin)': 4.1,
        'Vitamin B5 (Pantothenic Acid)': 0.74, 'Vitamin B6': 0.35, 'Vitamin B7 (Biotin)': 5, 'Vitamin B9 (Folate DFE)': 12,
        'Vitamin B12': 13, 'Vitamin C': 0.7, 'Vitamin D Total': 10, 'Vitamin D3 (Cholecalciferol)': 10, 'Vitamin E Total': 1.4,
        'Alpha-Tocopherol': 1.4, 'Vitamin K1': 0.1, Choline: 80, Betaine: 3
    },
    minerals: {
        Calcium: 74, Iron: 1.41, Magnesium: 41, Phosphorus: 303, Potassium: 419, Sodium: 115, Zinc: 1.27, Copper: 0.12, Manganese: 0.04,
        Selenium: 47, Iodine: 35, Chromium: 1, Molybdenum: 2, Fluoride: 100, Boron: 0.05, Silicon: 0.2, Sulfur: 220, Chloride: 150,
        Lithium: 0.8, Vanadium: 0.3, Cobalt: 2, Strontium: 0.3, Nickel: 2, Germanium: 0.02, Rubidium: 150, Tin: 0.02
    },
    cellular_bioactives: { 'Coenzyme Q10': 2.7, Creatine: 700, Carnosine: 2, Carnitine: 5, Inositol: 15, Spermidine: 0.1 },
    antioxidants: { Glutathione: 5 },
    contaminants: { Mercury: 4, 'Inorganic Arsenic': 0.5, Cadmium: 1, Lead: 0.5 },
    absorption: { 'Total Protein': 0.94, Iron: 0.18, 'Vitamin D Total': 0.8, 'Vitamin B12': 0.4 }
};
