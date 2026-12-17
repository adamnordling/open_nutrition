import type { SparseFoodProfile } from '../../../types/food.ts';

export const peanuts: SparseFoodProfile = {
    id: 'peanuts',
    displayName: 'Peanuts (Dry Roasted, Unsalted)',
    aliases: ['peanuts', 'peanut', 'jordnötter'],
    insights: {
        family: 'Arachis hypogaea (legume)',
        tags: ['Protein', 'Niacin', 'Resveratrol'],
        superpower: 'The most protein of the common "nuts", with lots of niacin and folate.',
        nuance: 'A serious allergen. Poorly stored peanuts can carry aflatoxin.',
        prepTip: 'Discard any that taste bitter or look mouldy.'
    },
    general: { Calories: 587, Water: 1.8 },
    carbohydrates: { 'Total Carbohydrates': 21.3, 'Soluble Fiber': 0.8, 'Insoluble Fiber': 7.6, Starch: 5, 'Total Sugars': 4.9, Sucrose: 4.6, GOS: 0.6 },
    lipids: {
        'Total Fat': 49.7, 'Saturated Fat': 7.7, 'Palmitic Acid (C16:0)': 5150, 'Stearic Acid (C18:0)': 1100, 'Arachidic Acid (C20:0)': 700,
        'Behenic Acid (C22:0)': 1400, 'Lignoceric Acid (C24:0)': 800, 'Monounsaturated Fat': 26.2, 'Oleic Acid (C18:1)': 24.6,
        'Polyunsaturated Fat': 9.7, Phytosterols: 220, 'Beta-Sitosterol': 140, Campesterol: 25, Stigmasterol: 20, Phosphatidylcholine: 350,
        'Omega-6 Total': 9.7, LA: 9.7
    },
    proteins_and_aminos: {
        'Total Protein': 24.4, Tryptophan: 0.23, Threonine: 0.81, Isoleucine: 0.83, Leucine: 1.54, Lysine: 0.85, Methionine: 0.29, Cystine: 0.3,
        Phenylalanine: 1.23, Tyrosine: 0.96, Valine: 0.99, Histidine: 0.6, Alanine: 0.94, Arginine: 2.83, 'Aspartic Acid': 2.88,
        'Glutamic Acid': 4.95, Glycine: 1.43, Proline: 1.04, Serine: 1.17
    },
    nucleic_acids_and_purines: { 'Total Purines': 50, RNA: 120, DNA: 30 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.15, 'Vitamin B2 (Riboflavin)': 0.2, 'Vitamin B3 (Niacin)': 14.4, 'Vitamin B5 (Pantothenic Acid)': 1.4,
        'Vitamin B6': 0.47, 'Vitamin B7 (Biotin)': 70, 'Vitamin B9 (Folate DFE)': 97, 'Vitamin E Total': 4.9, 'Alpha-Tocopherol': 4.9,
        'Gamma-Tocopherol': 7, Choline: 55, Betaine: 0.7
    },
    minerals: {
        Calcium: 58, Iron: 1.58, Magnesium: 178, Phosphorus: 363, Potassium: 634, Sodium: 6, Zinc: 2.77, Copper: 0.43, Manganese: 1.79,
        Selenium: 9.3, Iodine: 3, Chromium: 3, Molybdenum: 140, Fluoride: 30, Boron: 1.4, Silicon: 2, Sulfur: 220, Chloride: 20,
        Lithium: 0.8, Vanadium: 0.3, Cobalt: 5, Strontium: 0.6, Nickel: 150, Germanium: 0.05, Rubidium: 500, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 120, 'Coenzyme Q10': 2.6, Spermidine: 1 },
    antinutrients: { 'Phytic Acid': 850, 'Oxalic Acid': 110, Lectins: 0.8, Goitrogens: 0.2, Tannins: 30, 'Trypsin Inhibitors': 0.5 },
    antioxidants: { 'Total Polyphenols': 400, Resveratrol: 0.1, Isoflavones: 0.3, Lignans: 0.1, Glutathione: 5 },
    contaminants: { Cadmium: 5, Lead: 0.5, Acrylamide: 3 },
    absorption: { Calories: 0.85, 'Total Fat': 0.85, 'Total Protein': 0.85, Iron: 0.06, Zinc: 0.2 }
};
