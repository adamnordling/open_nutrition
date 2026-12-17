import type { SparseFoodProfile } from '../../../types/food.ts';

export const sesameSeeds: SparseFoodProfile = {
    id: 'sesame_seeds',
    displayName: 'Sesame Seeds (Unhulled)',
    aliases: ['sesame seeds', 'sesame', 'sesamfrön'],
    insights: {
        family: 'Sesamum indicum (seed)',
        tags: ['Lignans', 'Calcium', 'Copper'],
        superpower: 'Very high in copper, iron, calcium and unique sesame lignans.',
        nuance: 'Much of the calcium is in the hull and bound to oxalate, so little is absorbed.',
        prepTip: 'Grind into tahini or chew well.'
    },
    general: { Calories: 573, Water: 4.7 },
    carbohydrates: { 'Total Carbohydrates': 23.5, 'Soluble Fiber': 2.5, 'Insoluble Fiber': 9.3, Starch: 7, 'Total Sugars': 0.3, Sucrose: 0.25 },
    lipids: {
        'Total Fat': 49.7, 'Saturated Fat': 6.96, 'Palmitic Acid (C16:0)': 4440, 'Stearic Acid (C18:0)': 2090, 'Arachidic Acid (C20:0)': 280,
        'Monounsaturated Fat': 18.8, 'Oleic Acid (C18:1)': 18.5, 'Polyunsaturated Fat': 21.8, Phytosterols: 714, 'Beta-Sitosterol': 420,
        Campesterol: 130, Stigmasterol: 40, 'Omega-3 Total': 0.38, ALA: 0.38, 'Omega-6 Total': 21.4, LA: 21.4
    },
    proteins_and_aminos: {
        'Total Protein': 17.7, Tryptophan: 0.39, Threonine: 0.74, Isoleucine: 0.76, Leucine: 1.36, Lysine: 0.57, Methionine: 0.59, Cystine: 0.36,
        Phenylalanine: 0.94, Tyrosine: 0.74, Valine: 0.99, Histidine: 0.52, Alanine: 0.93, Arginine: 2.63, 'Aspartic Acid': 1.65,
        'Glutamic Acid': 3.96, Glycine: 1.22, Proline: 0.81, Serine: 0.97
    },
    nucleic_acids_and_purines: { 'Total Purines': 65, RNA: 150, DNA: 35 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.79, 'Vitamin B2 (Riboflavin)': 0.247, 'Vitamin B3 (Niacin)': 4.5, 'Vitamin B5 (Pantothenic Acid)': 0.05,
        'Vitamin B6': 0.79, 'Vitamin B7 (Biotin)': 11, 'Vitamin B9 (Folate DFE)': 97, 'Vitamin E Total': 0.25, 'Alpha-Tocopherol': 0.25,
        'Gamma-Tocopherol': 21, Choline: 26, Betaine: 1
    },
    minerals: {
        Calcium: 975, Iron: 14.6, Magnesium: 351, Phosphorus: 629, Potassium: 468, Sodium: 11, Zinc: 7.75, Copper: 4.08, Manganese: 2.46,
        Selenium: 34, Iodine: 3, Chromium: 5, Molybdenum: 100, Boron: 1.5, Silicon: 4, Sulfur: 300, Chloride: 30,
        Lithium: 1, Vanadium: 1, Cobalt: 5, Strontium: 3, Nickel: 150, Germanium: 0.05, Rubidium: 300, Tin: 0.02
    },
    cellular_bioactives: { 'Coenzyme Q10': 2, Inositol: 120, Spermidine: 1.5 },
    antinutrients: { 'Phytic Acid': 1400, 'Oxalic Acid': 1500, Tannins: 50 },
    antioxidants: { 'Total Polyphenols': 300, Lignans: 150 },
    contaminants: { Cadmium: 2, Lead: 2 },
    absorption: { Calories: 0.85, 'Total Protein': 0.8, Iron: 0.04, Zinc: 0.18, Calcium: 0.15 }
};
