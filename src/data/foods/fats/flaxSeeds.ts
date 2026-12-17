import type { SparseFoodProfile } from '../../../types/food.ts';

export const flaxSeeds: SparseFoodProfile = {
    id: 'flax_seeds',
    displayName: 'Flaxseeds (Ground)',
    aliases: ['flaxseed', 'flax seeds', 'linseed', 'linfrön'],
    insights: {
        family: 'Linum usitatissimum (seed)',
        tags: ['ALA omega-3', 'Lignans', 'Fiber'],
        superpower: 'By far the richest source of lignans, and packed with plant omega-3.',
        nuance: 'Contains cyanogenic compounds: keep to about 1-2 tablespoons a day.',
        prepTip: 'Grind just before use; whole seeds pass through undigested.'
    },
    general: { Calories: 534, Water: 7 },
    carbohydrates: { 'Total Carbohydrates': 28.9, 'Soluble Fiber': 7, 'Insoluble Fiber': 20.3, Starch: 0.05, 'Total Sugars': 1.55, Sucrose: 1.15, Glucose: 0.4 },
    lipids: {
        'Total Fat': 42.2, 'Saturated Fat': 3.66, 'Palmitic Acid (C16:0)': 2170, 'Stearic Acid (C18:0)': 1330, 'Monounsaturated Fat': 7.53,
        'Oleic Acid (C18:1)': 7.36, 'Polyunsaturated Fat': 28.7, Phytosterols: 210, 'Beta-Sitosterol': 90, Campesterol: 45, Stigmasterol: 12,
        'Omega-3 Total': 22.8, ALA: 22.8, 'Omega-6 Total': 5.9, LA: 5.9
    },
    proteins_and_aminos: {
        'Total Protein': 18.3, Tryptophan: 0.3, Threonine: 0.77, Isoleucine: 0.9, Leucine: 1.24, Lysine: 0.86, Methionine: 0.37, Cystine: 0.34,
        Phenylalanine: 0.96, Tyrosine: 0.49, Valine: 1.07, Histidine: 0.47, Alanine: 0.93, Arginine: 1.93, 'Aspartic Acid': 2.05,
        'Glutamic Acid': 4.04, Glycine: 1.25, Proline: 0.81, Serine: 0.97
    },
    nucleic_acids_and_purines: { 'Total Purines': 40, RNA: 100, DNA: 25 },
    vitamins: {
        'Lutein & Zeaxanthin': 651, 'Vitamin B1 (Thiamine)': 1.64, 'Vitamin B2 (Riboflavin)': 0.16, 'Vitamin B3 (Niacin)': 3.08,
        'Vitamin B5 (Pantothenic Acid)': 0.99, 'Vitamin B6': 0.47, 'Vitamin B7 (Biotin)': 6, 'Vitamin B9 (Folate DFE)': 87, 'Vitamin C': 0.6,
        'Vitamin E Total': 0.31, 'Alpha-Tocopherol': 0.31, 'Gamma-Tocopherol': 19.9, 'Vitamin K1': 4.3, Choline: 79, Betaine: 3.1
    },
    minerals: {
        Calcium: 255, Iron: 5.73, Magnesium: 392, Phosphorus: 642, Potassium: 813, Sodium: 30, Zinc: 4.34, Copper: 1.22, Manganese: 2.48,
        Selenium: 25.4, Iodine: 3, Chromium: 4, Molybdenum: 30, Boron: 1.5, Silicon: 3, Sulfur: 200, Chloride: 30,
        Lithium: 1, Vanadium: 0.5, Cobalt: 5, Strontium: 2, Nickel: 130, Germanium: 0.05, Rubidium: 400, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 150, Spermidine: 1.5 },
    antinutrients: { 'Phytic Acid': 900, 'Oxalic Acid': 20, Goitrogens: 1, Tannins: 100, 'Trypsin Inhibitors': 0.3 },
    antioxidants: { 'Total Polyphenols': 800, Lignans: 300 },
    contaminants: { Cadmium: 25, Lead: 1 },
    absorption: { Calories: 0.85, 'Total Protein': 0.75, Iron: 0.05, Zinc: 0.18, Calcium: 0.2 }
};
