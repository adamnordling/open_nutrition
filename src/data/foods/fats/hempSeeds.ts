import type { SparseFoodProfile } from '../../../types/food.ts';

export const hempSeeds: SparseFoodProfile = {
    id: 'hemp_seeds',
    displayName: 'Hemp Seeds (Hulled)',
    aliases: ['hemp seeds', 'hemp hearts', 'hampafrön'],
    insights: {
        family: 'Cannabis sativa (food hemp seed)',
        tags: ['Complete protein', 'Omega-3 and GLA', 'Magnesium'],
        superpower: 'Highly digestible complete protein with a good omega-3 to omega-6 balance and rare GLA.',
        nuance: 'The fat oxidises easily.',
        prepTip: 'Sprinkle on food raw and keep in the fridge.'
    },
    general: { Calories: 553, Water: 5 },
    carbohydrates: { 'Total Carbohydrates': 8.7, 'Soluble Fiber': 0.8, 'Insoluble Fiber': 3.2, Starch: 0.5, 'Total Sugars': 1.5, Sucrose: 1.4 },
    lipids: {
        'Total Fat': 48.8, 'Saturated Fat': 4.6, 'Palmitic Acid (C16:0)': 3100, 'Stearic Acid (C18:0)': 1250, 'Monounsaturated Fat': 5.4,
        'Oleic Acid (C18:1)': 5.2, 'Polyunsaturated Fat': 38.1, Phytosterols: 140, 'Beta-Sitosterol': 90, Campesterol: 20,
        'Omega-3 Total': 9.3, ALA: 8.7, SDA: 0.5, 'Omega-6 Total': 28.7, LA: 27.4, GLA: 1.3
    },
    proteins_and_aminos: {
        'Total Protein': 31.6, Tryptophan: 0.37, Threonine: 1.27, Isoleucine: 1.29, Leucine: 2.16, Lysine: 1.28, Methionine: 0.93, Cystine: 0.67,
        Phenylalanine: 1.45, Tyrosine: 1.26, Valine: 1.78, Histidine: 0.97, Alanine: 1.53, Arginine: 4.55, 'Aspartic Acid': 3.66,
        'Glutamic Acid': 6.27, Glycine: 1.61, Proline: 1.6, Serine: 1.71
    },
    nucleic_acids_and_purines: { 'Total Purines': 50, RNA: 120, DNA: 30 },
    vitamins: {
        'Vitamin A Total': 1, 'Beta-Carotene': 7, 'Vitamin B1 (Thiamine)': 1.28, 'Vitamin B2 (Riboflavin)': 0.285, 'Vitamin B3 (Niacin)': 9.2,
        'Vitamin B6': 0.6, 'Vitamin B9 (Folate DFE)': 110, 'Vitamin C': 0.5, 'Vitamin E Total': 0.8, 'Alpha-Tocopherol': 0.8,
        'Gamma-Tocopherol': 22, Choline: 40
    },
    minerals: {
        Calcium: 70, Iron: 7.95, Magnesium: 700, Phosphorus: 1650, Potassium: 1200, Sodium: 5, Zinc: 9.9, Copper: 1.6, Manganese: 7.6,
        Selenium: 5, Iodine: 3, Chromium: 4, Molybdenum: 30, Boron: 1, Silicon: 2, Sulfur: 350, Chloride: 30,
        Lithium: 1, Vanadium: 0.4, Cobalt: 3, Strontium: 0.5, Nickel: 150, Germanium: 0.05, Rubidium: 400, Tin: 0.02
    },
    cellular_bioactives: { Spermidine: 1 },
    antinutrients: { 'Phytic Acid': 900, 'Oxalic Acid': 30 },
    antioxidants: { 'Total Polyphenols': 100 },
    contaminants: { Cadmium: 2, Lead: 1 },
    absorption: { 'Total Protein': 0.9, Iron: 0.06, Zinc: 0.2, Magnesium: 0.3 }
};
