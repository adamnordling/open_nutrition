import type { SparseFoodProfile } from '../../../types/food.ts';

export const salmon: SparseFoodProfile = {
    id: 'salmon',
    displayName: 'Salmon, Farmed (Cooked)',
    aliases: ['salmon', 'lax', 'laxfilé'],
    insights: {
        family: 'Salmo salar (oily fish)',
        tags: ['EPA and DHA', 'Vitamin D', 'Astaxanthin'],
        superpower: 'One portion covers several days of EPA and DHA, with vitamin D, B12 and selenium.',
        nuance: 'Farmed salmon has more fat than wild, and its omega-3 level depends on the feed.',
        prepTip: 'Cook gently so it stays moist. Freeze before eating raw.'
    },
    general: { Calories: 206, Water: 64 },
    lipids: {
        'Total Fat': 12.4, 'Saturated Fat': 2.4, 'Myristic Acid (C14:0)': 330, 'Pentadecanoic Acid (C15:0)': 30,
        'Palmitic Acid (C16:0)': 1500, 'Stearic Acid (C18:0)': 380, 'Arachidic Acid (C20:0)': 30,
        'Monounsaturated Fat': 4.2, 'Oleic Acid (C18:1)': 3.1, 'Palmitoleic Acid (C16:1)': 0.45,
        'Polyunsaturated Fat': 4.5, 'Trans Fat': 0.03, Cholesterol: 63,
        Phosphatidylcholine: 600, Phosphatidylethanolamine: 200, Phosphatidylserine: 70, Sphingomyelin: 60, Plasmalogens: 40,
        'Omega-3 Total': 2.5, ALA: 0.6, EPA: 0.69, DHA: 0.9, DPA: 0.22, SDA: 0.04, ETA: 0.05,
        'Omega-6 Total': 1.7, LA: 1.5, AA: 0.1, DGLA: 0.05, GLA: 0.02
    },
    proteins_and_aminos: {
        'Total Protein': 22, Tryptophan: 0.25, Threonine: 0.97, Isoleucine: 1.02, Leucine: 1.8, Lysine: 2.03, Methionine: 0.65,
        Cystine: 0.24, Phenylalanine: 0.86, Tyrosine: 0.75, Valine: 1.14, Histidine: 0.65, Alanine: 1.34, Arginine: 1.32,
        'Aspartic Acid': 2.26, 'Glutamic Acid': 3.3, Glycine: 1.06, Proline: 0.78, Serine: 0.9, Glutamine: 1.0, Taurine: 0.09,
        Hydroxyproline: 0.15
    },
    biogenic_amines: { Histamine: 0.5, Tyramine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 170, RNA: 250, DNA: 80 },
    vitamins: {
        'Vitamin A Total': 69, Retinol: 69, 'Vitamin B1 (Thiamine)': 0.34, 'Vitamin B2 (Riboflavin)': 0.14, 'Vitamin B3 (Niacin)': 8,
        'Vitamin B5 (Pantothenic Acid)': 1.5, 'Vitamin B6': 0.65, 'Vitamin B7 (Biotin)': 5, 'Vitamin B9 (Folate DFE)': 34,
        'Vitamin B12': 2.8, 'Vitamin C': 3.7, 'Vitamin D Total': 11, 'Vitamin D3 (Cholecalciferol)': 11, 'Vitamin E Total': 1.1,
        'Alpha-Tocopherol': 1.1, 'Gamma-Tocopherol': 0.5, 'Vitamin K1': 0.1, 'Vitamin K2 (MK-4)': 0.5, Choline: 90, Betaine: 3
    },
    minerals: {
        Calcium: 15, Iron: 0.34, Magnesium: 30, Phosphorus: 252, Potassium: 384, Sodium: 61, Zinc: 0.43, Copper: 0.05,
        Manganese: 0.02, Selenium: 41, Iodine: 14, Chromium: 1, Molybdenum: 1, Fluoride: 10, Boron: 0.05, Silicon: 0.2,
        Sulfur: 220, Chloride: 80, Lithium: 0.6, Vanadium: 0.2, Cobalt: 1, Strontium: 0.05, Nickel: 1, Germanium: 0.02,
        Rubidium: 250, Tin: 0.02
    },
    cellular_bioactives: {
        'Coenzyme Q10': 0.6, Inositol: 17, Creatine: 400, Carnosine: 2, Carnitine: 4, Spermidine: 0.1,
        'Nicotinamide Riboside (NR)': 0.1
    },
    antioxidants: { Astaxanthin: 0.6, Glutathione: 6, Melatonin: 0.1 },
    contaminants: { Mercury: 2.5, 'Inorganic Arsenic': 0.5, Cadmium: 0.2, Lead: 0.5 },
    absorption: { 'Total Protein': 0.94, Iron: 0.18, 'Vitamin D Total': 0.8, 'Vitamin D3 (Cholecalciferol)': 0.8, Astaxanthin: 0.4 }
};
