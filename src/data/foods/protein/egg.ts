import type { SparseFoodProfile } from '../../../types/food.ts';

export const egg: SparseFoodProfile = {
    id: 'egg',
    displayName: 'Whole Egg (Boiled)',
    aliases: ['eggs', 'whole egg', 'boiled egg', 'ägg'],
    insights: {
        family: 'Hen egg (poultry)',
        tags: ['Top choline source', 'Complete protein', 'Lutein'],
        superpower: 'Among the best everyday sources of choline, with high-quality protein, B12, selenium and well-absorbed lutein.',
        nuance: 'Most nutrients and the cholesterol sit in the yolk. Most people can eat eggs daily; some respond strongly to the cholesterol.',
        prepTip: 'Cooking the white improves protein digestion and stops avidin from binding biotin.'
    },
    general: { Calories: 155, Water: 74.6 },
    carbohydrates: { 'Total Carbohydrates': 1.1, 'Total Sugars': 1.1, Glucose: 0.7 },
    lipids: {
        'Total Fat': 10.6, 'Saturated Fat': 3.3, 'Myristic Acid (C14:0)': 35, 'Palmitic Acid (C16:0)': 2350, 'Stearic Acid (C18:0)': 830,
        'Monounsaturated Fat': 4.1, 'Oleic Acid (C18:1)': 3.7, 'Palmitoleic Acid (C16:1)': 0.3,
        'Polyunsaturated Fat': 1.45, 'Trans Fat': 0.04, Cholesterol: 373,
        Phosphatidylcholine: 2000, Phosphatidylethanolamine: 450, Phosphatidylserine: 15, Sphingomyelin: 170, Plasmalogens: 30,
        'Omega-3 Total': 0.08, ALA: 0.035, DHA: 0.038, DPA: 0.006, 'Omega-6 Total': 1.33, LA: 1.19, AA: 0.13, DGLA: 0.01
    },
    proteins_and_aminos: {
        'Total Protein': 12.6, Tryptophan: 0.15, Threonine: 0.6, Isoleucine: 0.69, Leucine: 1.08, Lysine: 0.9, Methionine: 0.39,
        Cystine: 0.29, Phenylalanine: 0.67, Tyrosine: 0.51, Valine: 0.77, Histidine: 0.3, Alanine: 0.7, Arginine: 0.76,
        'Aspartic Acid': 1.26, 'Glutamic Acid': 1.64, Glycine: 0.42, Proline: 0.5, Serine: 0.94, Glutamine: 0.8
    },
    biogenic_amines: { Histamine: 0.1 },
    nucleic_acids_and_purines: { 'Total Purines': 2, RNA: 5, DNA: 2 },
    vitamins: {
        'Vitamin A Total': 149, Retinol: 147, 'Beta-Carotene': 11, 'Beta-Cryptoxanthin': 10, 'Lutein & Zeaxanthin': 353,
        'Vitamin B1 (Thiamine)': 0.07, 'Vitamin B2 (Riboflavin)': 0.51, 'Vitamin B3 (Niacin)': 0.06,
        'Vitamin B5 (Pantothenic Acid)': 1.4, 'Vitamin B6': 0.12, 'Vitamin B7 (Biotin)': 20, 'Vitamin B9 (Folate DFE)': 44,
        'Vitamin B12': 1.11, 'Vitamin D Total': 2.2, 'Vitamin D3 (Cholecalciferol)': 2.2, 'Vitamin E Total': 1.03,
        'Alpha-Tocopherol': 1.03, 'Gamma-Tocopherol': 0.5, 'Vitamin K1': 0.3, 'Vitamin K2 (MK-4)': 7, Choline: 294, Betaine: 0.3
    },
    minerals: {
        Calcium: 50, Iron: 1.19, Magnesium: 10, Phosphorus: 172, Potassium: 126, Sodium: 124, Zinc: 1.05, Copper: 0.01,
        Manganese: 0.03, Selenium: 30.8, Iodine: 27, Chromium: 1, Molybdenum: 9, Fluoride: 5, Boron: 0.01, Silicon: 0.3,
        Sulfur: 180, Chloride: 190, Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.6, Strontium: 0.05, Nickel: 1, Germanium: 0.02,
        Rubidium: 120, Tin: 0.02
    },
    cellular_bioactives: { 'Coenzyme Q10': 0.2, Inositol: 9, Spermidine: 0.03, Carnitine: 0.3 },
    antioxidants: { Glutathione: 0.5, Melatonin: 0.2 },
    contaminants: { Mercury: 0.2, 'Inorganic Arsenic': 0.2, Cadmium: 0.1, Lead: 0.2 },
    absorption: { 'Total Protein': 0.91, Iron: 0.1, Zinc: 0.3, 'Lutein & Zeaxanthin': 0.3, 'Vitamin B12': 0.4 }
};
