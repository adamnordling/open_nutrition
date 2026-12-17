import type { SparseFoodProfile } from '../../../types/food.ts';

export const chiaSeeds: SparseFoodProfile = {
    id: 'chia_seeds',
    displayName: 'Chia Seeds (Dry)',
    aliases: ['chia', 'chia seeds', 'chiafrön'],
    insights: {
        family: 'Salvia hispanica (seed)',
        tags: ['ALA omega-3', 'Very high fiber', 'Calcium'],
        superpower: 'Exceptionally high in fiber and plant omega-3, with plenty of calcium.',
        nuance: 'Swells a lot: take with enough liquid.',
        prepTip: 'Soak in milk or water before eating.'
    },
    general: { Calories: 486, Water: 5.8 },
    carbohydrates: { 'Total Carbohydrates': 42.1, 'Soluble Fiber': 5.3, 'Insoluble Fiber': 29.1, Starch: 1 },
    lipids: {
        'Total Fat': 30.7, 'Saturated Fat': 3.3, 'Palmitic Acid (C16:0)': 2170, 'Stearic Acid (C18:0)': 910, 'Monounsaturated Fat': 2.3,
        'Oleic Acid (C18:1)': 2.2, 'Polyunsaturated Fat': 23.7, 'Trans Fat': 0.14, Phytosterols: 200, 'Beta-Sitosterol': 130,
        'Omega-3 Total': 17.8, ALA: 17.8, 'Omega-6 Total': 5.8, LA: 5.8
    },
    proteins_and_aminos: {
        'Total Protein': 16.5, Tryptophan: 0.44, Threonine: 0.71, Isoleucine: 0.8, Leucine: 1.37, Lysine: 0.97, Methionine: 0.59, Cystine: 0.41,
        Phenylalanine: 1.02, Tyrosine: 0.56, Valine: 0.95, Histidine: 0.53, Alanine: 1.04, Arginine: 2.14, 'Aspartic Acid': 1.69,
        'Glutamic Acid': 3.5, Glycine: 0.94, Proline: 0.78, Serine: 1.05
    },
    nucleic_acids_and_purines: { 'Total Purines': 40, RNA: 100, DNA: 25 },
    vitamins: {
        'Vitamin A Total': 3, 'Vitamin B1 (Thiamine)': 0.62, 'Vitamin B2 (Riboflavin)': 0.17, 'Vitamin B3 (Niacin)': 8.83,
        'Vitamin B6': 0.47, 'Vitamin B9 (Folate DFE)': 49, 'Vitamin C': 1.6, 'Vitamin E Total': 0.5, 'Alpha-Tocopherol': 0.5,
        'Gamma-Tocopherol': 23, Choline: 40, Betaine: 0.6
    },
    minerals: {
        Calcium: 631, Iron: 7.72, Magnesium: 335, Phosphorus: 860, Potassium: 407, Sodium: 16, Zinc: 4.58, Copper: 0.92, Manganese: 2.72,
        Selenium: 55, Iodine: 3, Chromium: 4, Molybdenum: 30, Boron: 1.2, Silicon: 3, Sulfur: 200, Chloride: 20,
        Lithium: 1, Vanadium: 0.5, Cobalt: 3, Strontium: 3, Nickel: 120, Germanium: 0.05, Rubidium: 300, Tin: 0.02
    },
    antinutrients: { 'Phytic Acid': 1000, 'Oxalic Acid': 150, Tannins: 50 },
    antioxidants: { 'Total Polyphenols': 900, 'Total Flavonoids': 50, Quercetin: 18, Kaempferol: 12, 'Chlorogenic Acid': 20 },
    contaminants: { Cadmium: 8, Lead: 2, 'Inorganic Arsenic': 1 },
    absorption: { Calories: 0.85, 'Total Protein': 0.75, Iron: 0.05, Zinc: 0.18, Calcium: 0.2 }
};
