import type { SparseFoodProfile } from '../../../types/food.ts';

export const almonds: SparseFoodProfile = {
    id: 'almonds',
    displayName: 'Almonds (Raw)',
    aliases: ['almonds', 'almond', 'mandel', 'mandlar'],
    insights: {
        family: 'Prunus dulcis (tree nut)',
        tags: ['Vitamin E', 'Magnesium', 'Fiber'],
        superpower: 'One of the best sources of vitamin E, plus magnesium, riboflavin and fiber.',
        nuance: 'Phytate lowers mineral uptake. Some energy passes through unabsorbed.',
        prepTip: 'Keep the skin on: it holds most of the polyphenols.'
    },
    general: { Calories: 579, Water: 4.4 },
    carbohydrates: { 'Total Carbohydrates': 21.6, 'Soluble Fiber': 1.2, 'Insoluble Fiber': 11.3, Starch: 0.7, 'Total Sugars': 4.35, Sucrose: 3.95, Glucose: 0.17, Fructose: 0.11, GOS: 0.5 },
    lipids: {
        'Total Fat': 49.9, 'Saturated Fat': 3.8, 'Palmitic Acid (C16:0)': 3080, 'Stearic Acid (C18:0)': 700, 'Monounsaturated Fat': 31.55,
        'Oleic Acid (C18:1)': 31.3, 'Palmitoleic Acid (C16:1)': 0.23, 'Polyunsaturated Fat': 12.33, Phytosterols: 197, 'Beta-Sitosterol': 143,
        Campesterol: 5, Stigmasterol: 5, Phosphatidylcholine: 250, 'Omega-3 Total': 0.003, ALA: 0.003, 'Omega-6 Total': 12.32, LA: 12.32
    },
    proteins_and_aminos: {
        'Total Protein': 21.2, Tryptophan: 0.21, Threonine: 0.6, Isoleucine: 0.75, Leucine: 1.47, Lysine: 0.57, Methionine: 0.16, Cystine: 0.22,
        Phenylalanine: 1.13, Tyrosine: 0.45, Valine: 0.86, Histidine: 0.54, Alanine: 1, Arginine: 2.47, 'Aspartic Acid': 2.64,
        'Glutamic Acid': 6.2, Glycine: 1.43, Proline: 0.97, Serine: 0.91
    },
    organic_acids: { 'Citric Acid': 100, 'Malic Acid': 100 },
    nucleic_acids_and_purines: { 'Total Purines': 35, RNA: 100, DNA: 30 },
    vitamins: {
        'Lutein & Zeaxanthin': 1, 'Vitamin B1 (Thiamine)': 0.2, 'Vitamin B2 (Riboflavin)': 1.14, 'Vitamin B3 (Niacin)': 3.6,
        'Vitamin B5 (Pantothenic Acid)': 0.47, 'Vitamin B6': 0.137, 'Vitamin B7 (Biotin)': 50, 'Vitamin B9 (Folate DFE)': 44,
        'Vitamin E Total': 25.6, 'Alpha-Tocopherol': 25.6, 'Beta-Tocopherol': 0.2, 'Gamma-Tocopherol': 0.64, Choline: 52, Betaine: 0.5
    },
    minerals: {
        Calcium: 269, Iron: 3.71, Magnesium: 270, Phosphorus: 481, Potassium: 733, Sodium: 1, Zinc: 3.12, Copper: 1.03, Manganese: 2.18,
        Selenium: 4.1, Iodine: 2, Chromium: 3, Molybdenum: 30, Fluoride: 90, Boron: 2.5, Silicon: 2, Sulfur: 180, Chloride: 40,
        Lithium: 1, Vanadium: 0.3, Cobalt: 3, Strontium: 1, Nickel: 120, Germanium: 0.05, Rubidium: 800, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 280, Spermidine: 1.5, 'Coenzyme Q10': 0.5 },
    antinutrients: { 'Phytic Acid': 1100, 'Oxalic Acid': 450, Tannins: 100, Lectins: 0.2, 'Trypsin Inhibitors': 0.2 },
    antioxidants: { 'Total Polyphenols': 290, 'Total Flavonoids': 15, Quercetin: 0.4, Kaempferol: 0.4, Lignans: 0.1, Glutathione: 5 },
    contaminants: { Cadmium: 1, Lead: 0.5 },
    absorption: { Calories: 0.75, 'Total Fat': 0.8, 'Total Protein': 0.8, Iron: 0.06, Zinc: 0.2, Calcium: 0.21, Magnesium: 0.3 }
};
