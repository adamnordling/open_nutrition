import type { SparseFoodProfile } from '../../../types/food.ts';

export const tofu: SparseFoodProfile = {
    id: 'tofu',
    displayName: 'Firm Tofu (Calcium-Set, Raw)',
    aliases: ['tofu', 'bean curd', 'soy curd'],
    insights: {
        family: 'Glycine max (soybean)',
        tags: ['Complete plant protein', 'Calcium', 'Isoflavones'],
        superpower: 'A complete plant protein with calcium, iron, manganese and soy isoflavones.',
        nuance: 'Calcium depends on the coagulant: check the label for calcium sulfate.',
        prepTip: 'Press out water before frying, so it browns and takes up flavour.'
    },
    general: { Calories: 144, Water: 70 },
    carbohydrates: {
        'Total Carbohydrates': 2.8, 'Soluble Fiber': 0.5, 'Insoluble Fiber': 1.8, GOS: 0.3, 'Total Sugars': 0.5, Sucrose: 0.4
    },
    lipids: {
        'Total Fat': 8.7, 'Saturated Fat': 1.26, 'Myristic Acid (C14:0)': 20, 'Palmitic Acid (C16:0)': 920,
        'Stearic Acid (C18:0)': 300, 'Monounsaturated Fat': 1.92, 'Oleic Acid (C18:1)': 1.9, 'Polyunsaturated Fat': 4.92,
        Phytosterols: 50, 'Beta-Sitosterol': 30, Campesterol: 10, Stigmasterol: 10,
        Phosphatidylcholine: 500, Phosphatidylethanolamine: 350, Phosphatidylserine: 5,
        'Omega-3 Total': 0.58, ALA: 0.58, 'Omega-6 Total': 4.34, LA: 4.34
    },
    proteins_and_aminos: {
        'Total Protein': 17.3, Tryptophan: 0.24, Threonine: 0.71, Isoleucine: 0.86, Leucine: 1.31, Lysine: 1.14, Methionine: 0.22,
        Cystine: 0.24, Phenylalanine: 0.84, Tyrosine: 0.58, Valine: 0.88, Histidine: 0.45, Alanine: 0.71, Arginine: 1.15,
        'Aspartic Acid': 1.91, 'Glutamic Acid': 3.0, Glycine: 0.75, Proline: 0.94, Serine: 0.81
    },
    organic_acids: { 'Citric Acid': 100 },
    biogenic_amines: { Histamine: 0.2, Tyramine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 30, RNA: 100, DNA: 15 },
    vitamins: {
        'Vitamin A Total': 8, 'Beta-Carotene': 100, 'Vitamin B1 (Thiamine)': 0.16, 'Vitamin B2 (Riboflavin)': 0.1,
        'Vitamin B3 (Niacin)': 0.38, 'Vitamin B5 (Pantothenic Acid)': 0.13, 'Vitamin B6': 0.09, 'Vitamin B7 (Biotin)': 5,
        'Vitamin B9 (Folate DFE)': 29, 'Vitamin C': 0.2, 'Vitamin E Total': 0.3, 'Alpha-Tocopherol': 0.3, 'Gamma-Tocopherol': 3,
        'Delta-Tocopherol': 1.5, 'Vitamin K1': 2.4, Choline: 28, Betaine: 0.4
    },
    minerals: {
        Calcium: 350, Iron: 2.66, Magnesium: 58, Phosphorus: 190, Potassium: 237, Sodium: 14, Zinc: 1.57, Copper: 0.38,
        Manganese: 1.18, Selenium: 17, Iodine: 1, Chromium: 2, Molybdenum: 80, Fluoride: 10, Boron: 0.6, Silicon: 2,
        Sulfur: 180, Chloride: 20, Lithium: 0.5, Vanadium: 0.5, Cobalt: 2, Strontium: 1, Nickel: 90, Germanium: 0.05,
        Rubidium: 200, Tin: 0.02
    },
    cellular_bioactives: {
        Inositol: 40, 'Coenzyme Q10': 0.3, 'Pyrroloquinoline Quinone (PQQ)': 2.4, Spermidine: 4, Carnitine: 0.1
    },
    antinutrients: {
        'Phytic Acid': 400, 'Oxalic Acid': 25, Goitrogens: 0.8, Saponins: 200, 'Trypsin Inhibitors': 0.5, Lectins: 0.2
    },
    antioxidants: { 'Total Polyphenols': 50, 'Total Flavonoids': 25, Isoflavones: 25, Glutathione: 2 },
    contaminants: { Mercury: 0.1, 'Inorganic Arsenic': 0.3, Cadmium: 2, Lead: 0.5 },
    absorption: { 'Total Protein': 0.9, Iron: 0.1, Zinc: 0.2, Calcium: 0.31, Magnesium: 0.3 }
};
