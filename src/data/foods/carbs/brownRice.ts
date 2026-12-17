import type { SparseFoodProfile } from '../../../types/food.ts';

export const brownRice: SparseFoodProfile = {
    id: 'brown_rice',
    displayName: 'Brown Rice (Boiled)',
    aliases: ['brown rice', 'wholegrain rice', 'råris', 'fullkornsris'],
    insights: {
        family: 'Oryza sativa (whole grain)',
        tags: ['Whole grain', 'Manganese', 'Magnesium'],
        superpower: 'Keeps the bran and germ: much more magnesium, manganese, B vitamins and fiber than white rice.',
        nuance: 'The bran also holds more arsenic and phytate.',
        prepTip: 'Soak, then boil in plenty of water and drain.'
    },
    general: { Calories: 123, Water: 70.3 },
    carbohydrates: { 'Total Carbohydrates': 25.6, 'Soluble Fiber': 0.2, 'Insoluble Fiber': 1.4, Starch: 23.5, 'Resistant Starch': 1.3, 'Total Sugars': 0.24, Sucrose: 0.2 },
    lipids: {
        'Total Fat': 1, 'Saturated Fat': 0.26, 'Palmitic Acid (C16:0)': 220, 'Stearic Acid (C18:0)': 20, 'Monounsaturated Fat': 0.37,
        'Oleic Acid (C18:1)': 0.36, 'Polyunsaturated Fat': 0.37, Phytosterols: 30, 'Beta-Sitosterol': 18, Campesterol: 6, Stigmasterol: 4,
        'Omega-3 Total': 0.015, ALA: 0.015, 'Omega-6 Total': 0.35, LA: 0.35
    },
    proteins_and_aminos: {
        'Total Protein': 2.7, Tryptophan: 0.035, Threonine: 0.1, Isoleucine: 0.11, Leucine: 0.23, Lysine: 0.1, Methionine: 0.06, Cystine: 0.033,
        Phenylalanine: 0.14, Tyrosine: 0.1, Valine: 0.16, Histidine: 0.07, Alanine: 0.16, Arginine: 0.21, 'Aspartic Acid': 0.25,
        'Glutamic Acid': 0.55, Glycine: 0.13, Proline: 0.13, Serine: 0.14
    },
    nucleic_acids_and_purines: { 'Total Purines': 15, RNA: 35, DNA: 8 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.18, 'Vitamin B2 (Riboflavin)': 0.07, 'Vitamin B3 (Niacin)': 2.6, 'Vitamin B5 (Pantothenic Acid)': 0.38,
        'Vitamin B6': 0.12, 'Vitamin B7 (Biotin)': 2, 'Vitamin B9 (Folate DFE)': 9, 'Vitamin E Total': 0.17, 'Alpha-Tocopherol': 0.17,
        'Gamma-Tocotrienol': 0.3, 'Vitamin K1': 0.2, Choline: 9, Betaine: 0.5
    },
    minerals: {
        Calcium: 3, Iron: 0.56, Magnesium: 39, Phosphorus: 103, Potassium: 86, Sodium: 4, Zinc: 0.71, Copper: 0.1, Manganese: 1.1,
        Selenium: 5.8, Iodine: 1, Chromium: 1, Molybdenum: 40, Fluoride: 40, Boron: 0.1, Silicon: 2, Sulfur: 35, Chloride: 10,
        Lithium: 0.3, Vanadium: 0.2, Cobalt: 0.5, Strontium: 0.1, Nickel: 20, Germanium: 0.02, Rubidium: 120, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 30, Spermidine: 0.4 },
    antinutrients: { 'Phytic Acid': 250, 'Oxalic Acid': 10, Lectins: 0.1 },
    antioxidants: { 'Total Polyphenols': 45, Lignans: 0.1 },
    contaminants: { 'Inorganic Arsenic': 12, Cadmium: 1.5, Lead: 0.3, Mercury: 0.1 },
    absorption: { 'Total Protein': 0.83, Iron: 0.07, Zinc: 0.22, Magnesium: 0.3 }
};
