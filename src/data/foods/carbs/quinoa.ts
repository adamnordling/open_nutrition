import type { SparseFoodProfile } from '../../../types/food.ts';

export const quinoa: SparseFoodProfile = {
    id: 'quinoa',
    displayName: 'Quinoa (Boiled)',
    aliases: ['quinoa'],
    insights: {
        family: 'Chenopodium quinoa (pseudocereal)',
        tags: ['Complete protein', 'Gluten-free', 'Magnesium'],
        superpower: 'A complete plant protein with more magnesium, folate and iron than most grains.',
        nuance: 'The bitter coating contains saponins, and it holds a fair amount of oxalate.',
        prepTip: 'Rinse well before boiling.'
    },
    general: { Calories: 120, Water: 71.6 },
    carbohydrates: {
        'Total Carbohydrates': 21.3, 'Soluble Fiber': 0.3, 'Insoluble Fiber': 2.5, Starch: 17.6, 'Resistant Starch': 0.5,
        'Total Sugars': 0.9, Sucrose: 0.6, Glucose: 0.1, Maltose: 0.1
    },
    lipids: {
        'Total Fat': 1.92, 'Saturated Fat': 0.23, 'Palmitic Acid (C16:0)': 180, 'Stearic Acid (C18:0)': 12, 'Monounsaturated Fat': 0.53,
        'Oleic Acid (C18:1)': 0.5, 'Polyunsaturated Fat': 1.08, Phytosterols: 25, 'Beta-Sitosterol': 18,
        Phosphatidylcholine: 40, 'Omega-3 Total': 0.085, ALA: 0.085, 'Omega-6 Total': 0.97, LA: 0.97
    },
    proteins_and_aminos: {
        'Total Protein': 4.4, Tryptophan: 0.052, Threonine: 0.13, Isoleucine: 0.16, Leucine: 0.26, Lysine: 0.24, Methionine: 0.096, Cystine: 0.063,
        Phenylalanine: 0.19, Tyrosine: 0.083, Valine: 0.19, Histidine: 0.127, Alanine: 0.18, Arginine: 0.34, 'Aspartic Acid': 0.35,
        'Glutamic Acid': 0.58, Glycine: 0.22, Proline: 0.24, Serine: 0.18
    },
    organic_acids: { 'Citric Acid': 30, 'Malic Acid': 20 },
    nucleic_acids_and_purines: { 'Total Purines': 20, RNA: 50, DNA: 10 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.107, 'Vitamin B2 (Riboflavin)': 0.11, 'Vitamin B3 (Niacin)': 0.41, 'Vitamin B6': 0.123,
        'Vitamin B7 (Biotin)': 1, 'Vitamin B9 (Folate DFE)': 42, 'Vitamin E Total': 0.63, 'Alpha-Tocopherol': 0.63, 'Gamma-Tocopherol': 1.2,
        Choline: 23, Betaine: 200
    },
    minerals: {
        Calcium: 17, Iron: 1.49, Magnesium: 64, Phosphorus: 152, Potassium: 172, Sodium: 7, Zinc: 1.09, Copper: 0.19, Manganese: 0.63,
        Selenium: 2.8, Iodine: 1, Chromium: 1, Molybdenum: 15, Fluoride: 5, Boron: 0.3, Silicon: 2, Sulfur: 60, Chloride: 20,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.5, Strontium: 0.3, Nickel: 20, Germanium: 0.02, Rubidium: 150, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 30, Spermidine: 1 },
    antinutrients: { 'Phytic Acid': 200, 'Oxalic Acid': 50, Saponins: 100, Lectins: 0.2, 'Trypsin Inhibitors': 0.2 },
    antioxidants: { 'Total Polyphenols': 100, 'Total Flavonoids': 15, Quercetin: 2.5, Kaempferol: 1.5 },
    contaminants: { Cadmium: 2, Lead: 0.5, 'Inorganic Arsenic': 0.5 },
    absorption: { 'Total Protein': 0.85, Iron: 0.08, Zinc: 0.22 }
};
