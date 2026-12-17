import type { SparseFoodProfile } from '../../../types/food.ts';

export const pistachios: SparseFoodProfile = {
    id: 'pistachios',
    displayName: 'Pistachios (Dry Roasted, Unsalted)',
    aliases: ['pistachios', 'pistachio', 'pistage', 'pistaschnötter'],
    insights: {
        family: 'Pistacia vera (tree nut)',
        tags: ['B6', 'Lutein', 'Potassium'],
        superpower: 'Unusually high in B6, potassium and eye-protecting lutein for a nut.',
        nuance: 'High in FODMAPs. Salted versions add much sodium.',
        prepTip: 'Shelling them yourself slows you down.'
    },
    general: { Calories: 572, Water: 1.9 },
    carbohydrates: { 'Total Carbohydrates': 28.3, 'Soluble Fiber': 1, 'Insoluble Fiber': 9.3, Starch: 1.7, 'Total Sugars': 7.7, Sucrose: 7, Glucose: 0.3, Fructose: 0.2, GOS: 1.2, FOS: 0.3 },
    lipids: {
        'Total Fat': 45.8, 'Saturated Fat': 5.6, 'Palmitic Acid (C16:0)': 5100, 'Stearic Acid (C18:0)': 480, 'Monounsaturated Fat': 23.3,
        'Oleic Acid (C18:1)': 22.7, 'Palmitoleic Acid (C16:1)': 0.45, 'Polyunsaturated Fat': 14, Phytosterols: 214, 'Beta-Sitosterol': 198,
        Campesterol: 10, Stigmasterol: 2, 'Omega-3 Total': 0.27, ALA: 0.27, 'Omega-6 Total': 13.7, LA: 13.7
    },
    proteins_and_aminos: {
        'Total Protein': 21, Tryptophan: 0.26, Threonine: 0.71, Isoleucine: 0.95, Leucine: 1.64, Lysine: 1.2, Methionine: 0.36, Cystine: 0.37,
        Phenylalanine: 1.12, Tyrosine: 0.52, Valine: 1.3, Histidine: 0.53, Alanine: 0.97, Arginine: 2.17, 'Aspartic Acid': 1.91,
        'Glutamic Acid': 4, Glycine: 1.03, Proline: 0.86, Serine: 1.28
    },
    nucleic_acids_and_purines: { 'Total Purines': 37, RNA: 90, DNA: 25 },
    vitamins: {
        'Vitamin A Total': 13, 'Beta-Carotene': 159, 'Lutein & Zeaxanthin': 1160, 'Vitamin B1 (Thiamine)': 0.7, 'Vitamin B2 (Riboflavin)': 0.23,
        'Vitamin B3 (Niacin)': 1.43, 'Vitamin B5 (Pantothenic Acid)': 0.51, 'Vitamin B6': 1.12, 'Vitamin B7 (Biotin)': 20,
        'Vitamin B9 (Folate DFE)': 51, 'Vitamin C': 3, 'Vitamin E Total': 2.2, 'Alpha-Tocopherol': 2.2, 'Gamma-Tocopherol': 23,
        'Vitamin K1': 13, Choline: 71, Betaine: 1
    },
    minerals: {
        Calcium: 107, Iron: 4.03, Magnesium: 109, Phosphorus: 469, Potassium: 1007, Sodium: 6, Zinc: 2.34, Copper: 1.29, Manganese: 1.24,
        Selenium: 10, Iodine: 2, Chromium: 3, Molybdenum: 30, Fluoride: 20, Boron: 1.3, Silicon: 1, Sulfur: 200, Chloride: 20,
        Lithium: 0.8, Vanadium: 0.3, Cobalt: 2, Strontium: 1, Nickel: 40, Germanium: 0.05, Rubidium: 600, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 150, Spermidine: 1, 'Coenzyme Q10': 2 },
    antinutrients: { 'Phytic Acid': 900, 'Oxalic Acid': 60, Tannins: 100 },
    antioxidants: { 'Total Polyphenols': 870, 'Total Flavonoids': 17, Anthocyanins: 7, Resveratrol: 0.1, Lignans: 0.2, Quercetin: 1.5 },
    contaminants: { Cadmium: 0.5, Lead: 0.5, Acrylamide: 1 },
    absorption: { Calories: 0.9, 'Total Fat': 0.85, 'Total Protein': 0.82, Iron: 0.06, Zinc: 0.2 }
};
