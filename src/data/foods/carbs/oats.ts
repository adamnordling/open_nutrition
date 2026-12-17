import type { SparseFoodProfile } from '../../../types/food.ts';

export const oats: SparseFoodProfile = {
    id: 'oats',
    displayName: 'Rolled Oats (Dry)',
    aliases: ['oats', 'rolled oats', 'oatmeal', 'porridge', 'havregryn'],
    insights: {
        family: 'Avena sativa (whole grain)',
        tags: ['Beta-glucan', 'Manganese', 'Avenanthramides'],
        superpower: 'Its beta-glucan lowers LDL cholesterol, and it is rich in manganese, phosphorus, magnesium and B1.',
        nuance: 'Weighed dry here. Oats are often contaminated with gluten unless labelled gluten-free.',
        prepTip: 'Soak overnight to break down some phytate.'
    },
    general: { Calories: 379, Water: 10.8 },
    carbohydrates: {
        'Total Carbohydrates': 67.7, 'Soluble Fiber': 4.2, 'Insoluble Fiber': 5.9, 'Beta-Glucan': 4, Starch: 56, 'Resistant Starch': 2,
        'Total Sugars': 1, Sucrose: 0.9
    },
    lipids: {
        'Total Fat': 6.5, 'Saturated Fat': 1.11, 'Myristic Acid (C14:0)': 15, 'Palmitic Acid (C16:0)': 1000, 'Stearic Acid (C18:0)': 70,
        'Monounsaturated Fat': 1.98, 'Oleic Acid (C18:1)': 1.95, 'Polyunsaturated Fat': 2.3, Phytosterols: 60, 'Beta-Sitosterol': 40,
        Campesterol: 5, Stigmasterol: 3, Phosphatidylcholine: 300, Phosphatidylethanolamine: 100,
        'Omega-3 Total': 0.1, ALA: 0.1, 'Omega-6 Total': 2.2, LA: 2.2
    },
    proteins_and_aminos: {
        'Total Protein': 13.2, Tryptophan: 0.18, Threonine: 0.38, Isoleucine: 0.5, Leucine: 0.98, Lysine: 0.64, Methionine: 0.21, Cystine: 0.41,
        Phenylalanine: 0.67, Tyrosine: 0.45, Valine: 0.69, Histidine: 0.28, Alanine: 0.6, Arginine: 0.85, 'Aspartic Acid': 1.07,
        'Glutamic Acid': 2.83, Glycine: 0.64, Proline: 0.74, Serine: 0.6, Glutamine: 2
    },
    nucleic_acids_and_purines: { 'Total Purines': 60, RNA: 200, DNA: 30 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.46, 'Vitamin B2 (Riboflavin)': 0.16, 'Vitamin B3 (Niacin)': 1.1, 'Vitamin B5 (Pantothenic Acid)': 1.12,
        'Vitamin B6': 0.1, 'Vitamin B7 (Biotin)': 20, 'Vitamin B9 (Folate DFE)': 32, 'Vitamin E Total': 0.42, 'Alpha-Tocopherol': 0.42,
        'Alpha-Tocotrienol': 0.9, 'Vitamin K1': 2, Choline: 40, Betaine: 31
    },
    minerals: {
        Calcium: 52, Iron: 4.25, Magnesium: 138, Phosphorus: 410, Potassium: 362, Sodium: 6, Zinc: 3.64, Copper: 0.39, Manganese: 3.63,
        Selenium: 28.9, Iodine: 2, Chromium: 3, Molybdenum: 30, Fluoride: 20, Boron: 0.3, Silicon: 11, Sulfur: 160, Chloride: 70,
        Lithium: 1, Vanadium: 0.5, Cobalt: 2, Strontium: 0.3, Nickel: 180, Germanium: 0.05, Rubidium: 300, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 120, Ergothioneine: 0.3, Spermidine: 1.3, 'Coenzyme Q10': 0.1 },
    antinutrients: { 'Phytic Acid': 900, 'Oxalic Acid': 20, Lectins: 0.3, Saponins: 100, Tannins: 5 },
    antioxidants: { 'Total Polyphenols': 120, Lignans: 0.4, 'Total Flavonoids': 1 },
    contaminants: { Cadmium: 2.5, Lead: 0.5, 'Inorganic Arsenic': 1 },
    absorption: { 'Total Protein': 0.86, Iron: 0.06, Zinc: 0.2, Calcium: 0.25, Magnesium: 0.3 }
};
