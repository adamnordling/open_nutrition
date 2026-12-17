import type { SparseFoodProfile } from '../../../types/food.ts';

export const sweetPotato: SparseFoodProfile = {
    id: 'sweet_potato',
    displayName: 'Sweet Potato (Baked)',
    aliases: ['sweet potato', 'sötpotatis'],
    insights: {
        family: 'Ipomoea batatas (root tuber)',
        tags: ['Beta-carotene', 'Fiber', 'Potassium'],
        superpower: 'One serving covers a whole day of vitamin A as beta-carotene.',
        nuance: 'Baking turns starch into maltose, so it raises blood sugar more than when boiled.',
        prepTip: 'Eat with a little fat to absorb the carotene. The skin adds fiber.'
    },
    general: { Calories: 90, Water: 76 },
    carbohydrates: {
        'Total Carbohydrates': 20.7, 'Soluble Fiber': 1.3, 'Insoluble Fiber': 2, Pectin: 0.8, Starch: 7, 'Resistant Starch': 0.5,
        'Total Sugars': 6.5, Sucrose: 2.6, Glucose: 0.6, Fructose: 0.5, Maltose: 2.8
    },
    lipids: {
        'Total Fat': 0.15, 'Saturated Fat': 0.05, 'Palmitic Acid (C16:0)': 45, 'Polyunsaturated Fat': 0.09, Phytosterols: 12,
        'Beta-Sitosterol': 8, 'Omega-3 Total': 0.001, ALA: 0.001, 'Omega-6 Total': 0.09, LA: 0.09
    },
    proteins_and_aminos: {
        'Total Protein': 2, Tryptophan: 0.04, Threonine: 0.11, Isoleucine: 0.07, Leucine: 0.12, Lysine: 0.08, Methionine: 0.04, Cystine: 0.03,
        Phenylalanine: 0.11, Tyrosine: 0.04, Valine: 0.11, Histidine: 0.04, Alanine: 0.1, Arginine: 0.07, 'Aspartic Acid': 0.48,
        'Glutamic Acid': 0.2, Glycine: 0.08, Proline: 0.07, Serine: 0.11
    },
    organic_acids: { 'Citric Acid': 100, 'Malic Acid': 80, 'Succinic Acid': 3, 'Salicylic Acid': 0.5 },
    nucleic_acids_and_purines: { 'Total Purines': 10, RNA: 20, DNA: 5 },
    vitamins: {
        'Vitamin A Total': 961, 'Beta-Carotene': 11500, 'Alpha-Carotene': 40, 'Vitamin B1 (Thiamine)': 0.11, 'Vitamin B2 (Riboflavin)': 0.11,
        'Vitamin B3 (Niacin)': 1.5, 'Vitamin B5 (Pantothenic Acid)': 0.88, 'Vitamin B6': 0.29, 'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 6, 'Vitamin C': 19.6, 'Vitamin E Total': 0.71, 'Alpha-Tocopherol': 0.71, 'Vitamin K1': 2.3,
        Choline: 13, Betaine: 35
    },
    minerals: {
        Calcium: 38, Iron: 0.69, Magnesium: 27, Phosphorus: 54, Potassium: 475, Sodium: 36, Zinc: 0.32, Copper: 0.16, Manganese: 0.5,
        Selenium: 0.2, Iodine: 1, Chromium: 1, Molybdenum: 2, Fluoride: 5, Boron: 0.2, Silicon: 1, Sulfur: 15, Chloride: 50,
        Lithium: 1, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.4, Nickel: 3, Germanium: 0.01, Rubidium: 200, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 20, 'Coenzyme Q10': 0.3, Spermidine: 0.3 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 28, 'Trypsin Inhibitors': 0.3 },
    antioxidants: { 'Total Polyphenols': 70, 'Chlorogenic Acid': 20, Glutathione: 1 },
    contaminants: { Cadmium: 1, Lead: 0.3, 'Inorganic Arsenic': 0.2 },
    absorption: { 'Total Protein': 0.8, Iron: 0.08, 'Beta-Carotene': 0.2, 'Vitamin A Total': 0.7 }
};
