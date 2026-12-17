import type { SparseFoodProfile } from '../../../types/food.ts';

export const pumpkinSeeds: SparseFoodProfile = {
    id: 'pumpkin_seeds',
    displayName: 'Pumpkin Seeds (Hulled)',
    aliases: ['pumpkin seeds', 'pepitas', 'pumpafrön', 'pumpakärnor'],
    insights: {
        family: 'Cucurbita pepo (seed)',
        tags: ['Magnesium', 'Zinc', 'Protein'],
        superpower: 'Among the very best sources of magnesium and zinc, with about 30% protein.',
        nuance: 'Phytate limits how much of the zinc and iron you absorb.',
        prepTip: 'Soak or lightly toast.'
    },
    general: { Calories: 559, Water: 5.2 },
    carbohydrates: { 'Total Carbohydrates': 10.7, 'Soluble Fiber': 0.5, 'Insoluble Fiber': 5.5, Starch: 1.5, 'Total Sugars': 1.4, Sucrose: 1.1, Glucose: 0.1, Fructose: 0.15 },
    lipids: {
        'Total Fat': 49, 'Saturated Fat': 8.66, 'Palmitic Acid (C16:0)': 5340, 'Stearic Acid (C18:0)': 2850, 'Arachidic Acid (C20:0)': 200,
        'Monounsaturated Fat': 16.2, 'Oleic Acid (C18:1)': 15.7, 'Polyunsaturated Fat': 21, Phytosterols: 265, 'Beta-Sitosterol': 40,
        'Omega-3 Total': 0.12, ALA: 0.12, 'Omega-6 Total': 20.7, LA: 20.7
    },
    proteins_and_aminos: {
        'Total Protein': 30.2, Tryptophan: 0.58, Threonine: 1, Isoleucine: 1.28, Leucine: 2.42, Lysine: 1.24, Methionine: 0.6, Cystine: 0.33,
        Phenylalanine: 1.73, Tyrosine: 1.09, Valine: 1.58, Histidine: 0.78, Alanine: 1.49, Arginine: 5.35, 'Aspartic Acid': 3.14,
        'Glutamic Acid': 6.19, Glycine: 1.84, Proline: 1.31, Serine: 1.67
    },
    nucleic_acids_and_purines: { 'Total Purines': 60, RNA: 150, DNA: 35 },
    vitamins: {
        'Vitamin A Total': 1, 'Beta-Carotene': 9, 'Lutein & Zeaxanthin': 74, 'Vitamin B1 (Thiamine)': 0.27, 'Vitamin B2 (Riboflavin)': 0.15,
        'Vitamin B3 (Niacin)': 4.99, 'Vitamin B5 (Pantothenic Acid)': 0.75, 'Vitamin B6': 0.14, 'Vitamin B7 (Biotin)': 8,
        'Vitamin B9 (Folate DFE)': 58, 'Vitamin C': 1.9, 'Vitamin E Total': 2.18, 'Alpha-Tocopherol': 2.18, 'Gamma-Tocopherol': 35,
        'Vitamin K1': 7.3, Choline: 63, Betaine: 1
    },
    minerals: {
        Calcium: 46, Iron: 8.82, Magnesium: 592, Phosphorus: 1233, Potassium: 809, Sodium: 7, Zinc: 7.81, Copper: 1.34, Manganese: 4.54,
        Selenium: 9.4, Iodine: 3, Chromium: 4, Molybdenum: 40, Boron: 1, Silicon: 3, Sulfur: 330, Chloride: 30,
        Lithium: 1, Vanadium: 0.4, Cobalt: 4, Strontium: 0.5, Nickel: 150, Germanium: 0.05, Rubidium: 400, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 130, Spermidine: 2 },
    antinutrients: { 'Phytic Acid': 1400, 'Oxalic Acid': 30, 'Trypsin Inhibitors': 0.2 },
    antioxidants: { 'Total Polyphenols': 80, Lignans: 0.4 },
    contaminants: { Cadmium: 1, Lead: 0.5 },
    absorption: { Calories: 0.85, 'Total Protein': 0.82, Iron: 0.05, Zinc: 0.18, Magnesium: 0.3 }
};
