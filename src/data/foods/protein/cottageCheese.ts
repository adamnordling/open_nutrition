import type { SparseFoodProfile } from '../../../types/food.ts';

export const cottageCheese: SparseFoodProfile = {
    id: 'cottage_cheese',
    displayName: 'Cottage Cheese 2-4% Fat',
    aliases: ['cottage cheese', 'keso'],
    insights: {
        family: 'Fresh cheese (cow milk)',
        tags: ['Casein protein', 'Calcium', 'B12'],
        superpower: 'Mostly slowly digested casein, with calcium, B12, riboflavin and selenium.',
        nuance: 'Contains some lactose and quite a lot of added salt.',
        prepTip: 'Good cold, or blended smooth into sauces and batters.'
    },
    general: { Calories: 90, Water: 80 },
    carbohydrates: { 'Total Carbohydrates': 4.3, 'Total Sugars': 4, Lactose: 3.2, Galactose: 0.5 },
    lipids: {
        'Total Fat': 2.5, 'Saturated Fat': 1.6, 'Butyric Acid (C4:0)': 75, 'Caproic Acid (C6:0)': 40, 'Caprylic Acid (C8:0)': 25,
        'Capric Acid (C10:0)': 60, 'Lauric Acid (C12:0)': 65, 'Myristic Acid (C14:0)': 240, 'Pentadecanoic Acid (C15:0)': 25,
        'Palmitic Acid (C16:0)': 700, 'Stearic Acid (C18:0)': 260, 'Monounsaturated Fat': 0.62, 'Oleic Acid (C18:1)': 0.55,
        'Palmitoleic Acid (C16:1)': 0.04, 'Vaccenic Acid (C18:1)': 0.02, 'Polyunsaturated Fat': 0.08,
        'Conjugated Linoleic Acid (CLA)': 20, 'Trans Fat': 0.09, Cholesterol: 12,
        Phosphatidylcholine: 25, Phosphatidylethanolamine: 20, Phosphatidylserine: 3, Sphingomyelin: 20, Plasmalogens: 2,
        'Omega-3 Total': 0.02, ALA: 0.02, 'Omega-6 Total': 0.06, LA: 0.055, AA: 0.005
    },
    proteins_and_aminos: {
        'Total Protein': 11, Tryptophan: 0.12, Threonine: 0.5, Isoleucine: 0.59, Leucine: 1.12, Lysine: 0.93, Methionine: 0.27,
        Cystine: 0.07, Phenylalanine: 0.6, Tyrosine: 0.6, Valine: 0.75, Histidine: 0.33, Alanine: 0.38, Arginine: 0.48,
        'Aspartic Acid': 0.73, 'Glutamic Acid': 2.3, Glycine: 0.2, Proline: 1.2, Serine: 0.65, Glutamine: 1.0
    },
    organic_acids: { 'Lactic Acid': 500, 'Citric Acid': 100 },
    biogenic_amines: { Histamine: 0.2, Tyramine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 5, RNA: 10, DNA: 3 },
    vitamins: {
        'Vitamin A Total': 25, Retinol: 24, 'Beta-Carotene': 8, 'Vitamin B1 (Thiamine)': 0.03, 'Vitamin B2 (Riboflavin)': 0.22,
        'Vitamin B3 (Niacin)': 0.1, 'Vitamin B5 (Pantothenic Acid)': 0.55, 'Vitamin B6': 0.06, 'Vitamin B7 (Biotin)': 3,
        'Vitamin B9 (Folate DFE)': 10, 'Vitamin B12': 0.47, 'Vitamin D Total': 0.1, 'Vitamin D3 (Cholecalciferol)': 0.1,
        'Vitamin E Total': 0.05, 'Alpha-Tocopherol': 0.05, 'Vitamin K2 (MK-4)': 0.4, 'Vitamin K2 (MK-9)': 0.5, Choline: 17,
        Betaine: 0.7
    },
    minerals: {
        Calcium: 100, Iron: 0.1, Magnesium: 9, Phosphorus: 150, Potassium: 110, Sodium: 320, Zinc: 0.5, Copper: 0.03,
        Manganese: 0.01, Selenium: 12, Iodine: 30, Chromium: 1, Molybdenum: 4, Fluoride: 30, Boron: 0.02, Silicon: 0.1,
        Sulfur: 90, Chloride: 500, Lithium: 0.3, Vanadium: 0.1, Cobalt: 0.2, Strontium: 0.02, Nickel: 1, Germanium: 0.01,
        Rubidium: 100, Tin: 0.01
    },
    cellular_bioactives: {
        'Coenzyme Q10': 0.05, Inositol: 10, 'Nicotinamide Riboside (NR)': 0.1, Creatine: 1, Carnitine: 3, Spermidine: 0.05
    },
    antioxidants: { Glutathione: 0.3 },
    contaminants: { Mercury: 0.1, 'Inorganic Arsenic': 0.1, Cadmium: 0.1, Lead: 0.2 },
    absorption: { 'Total Protein': 0.95, Calcium: 0.32, Zinc: 0.3, Iron: 0.1 }
};
