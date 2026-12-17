import type { SparseFoodProfile } from '../../../types/food.ts';

export const peanutButter: SparseFoodProfile = {
    id: 'peanut_butter',
    displayName: 'Peanut Butter (100% Peanuts)',
    aliases: ['peanut butter', 'jordnötssmör'],
    insights: {
        family: 'Arachis hypogaea (ground legume)',
        tags: ['Protein', 'Niacin', 'Calorie-dense'],
        superpower: 'An easy way to add protein, niacin, magnesium and energy.',
        nuance: 'Many brands add sugar, salt and palm oil; these values are for pure peanuts.',
        prepTip: 'Stir the oil back in and measure with a spoon.'
    },
    general: { Calories: 598, Water: 1.5 },
    carbohydrates: { 'Total Carbohydrates': 22.3, 'Soluble Fiber': 0.7, 'Insoluble Fiber': 5.3, Starch: 5, 'Total Sugars': 5, Sucrose: 4.6, GOS: 0.6 },
    lipids: {
        'Total Fat': 51.4, 'Saturated Fat': 9.5, 'Palmitic Acid (C16:0)': 5700, 'Stearic Acid (C18:0)': 1700, 'Arachidic Acid (C20:0)': 700,
        'Behenic Acid (C22:0)': 1400, 'Lignoceric Acid (C24:0)': 700, 'Monounsaturated Fat': 26, 'Oleic Acid (C18:1)': 25,
        'Polyunsaturated Fat': 12, Phytosterols: 135, 'Beta-Sitosterol': 90, Campesterol: 18, Stigmasterol: 14, Phosphatidylcholine: 320,
        'Omega-3 Total': 0.03, ALA: 0.03, 'Omega-6 Total': 12, LA: 12
    },
    proteins_and_aminos: {
        'Total Protein': 22.2, Tryptophan: 0.23, Threonine: 0.58, Isoleucine: 0.73, Leucine: 1.53, Lysine: 0.75, Methionine: 0.25, Cystine: 0.3,
        Phenylalanine: 1.22, Tyrosine: 0.9, Valine: 0.93, Histidine: 0.59, Alanine: 0.92, Arginine: 2.76, 'Aspartic Acid': 2.8,
        'Glutamic Acid': 4.8, Glycine: 1.4, Proline: 1.02, Serine: 1.14
    },
    nucleic_acids_and_purines: { 'Total Purines': 45, RNA: 110, DNA: 28 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.15, 'Vitamin B2 (Riboflavin)': 0.19, 'Vitamin B3 (Niacin)': 13.1, 'Vitamin B5 (Pantothenic Acid)': 1.14,
        'Vitamin B6': 0.44, 'Vitamin B7 (Biotin)': 60, 'Vitamin B9 (Folate DFE)': 87, 'Vitamin E Total': 6, 'Alpha-Tocopherol': 6,
        'Gamma-Tocopherol': 8, 'Vitamin K1': 0.3, Choline: 63, Betaine: 0.8
    },
    minerals: {
        Calcium: 49, Iron: 1.74, Magnesium: 168, Phosphorus: 335, Potassium: 558, Sodium: 17, Zinc: 2.51, Copper: 0.42, Manganese: 1.47,
        Selenium: 4.1, Iodine: 3, Chromium: 3, Molybdenum: 120, Fluoride: 30, Boron: 1.4, Silicon: 2, Sulfur: 200, Chloride: 30,
        Lithium: 0.8, Vanadium: 0.3, Cobalt: 5, Strontium: 0.6, Nickel: 140, Germanium: 0.05, Rubidium: 450, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 110, 'Coenzyme Q10': 2.5, Spermidine: 1 },
    antinutrients: { 'Phytic Acid': 800, 'Oxalic Acid': 100, Lectins: 0.7, Goitrogens: 0.2, 'Trypsin Inhibitors': 0.4 },
    antioxidants: { 'Total Polyphenols': 350, Resveratrol: 0.05, Isoflavones: 0.3 },
    contaminants: { Cadmium: 5, Lead: 0.5, Acrylamide: 4 },
    absorption: { 'Total Protein': 0.88, Iron: 0.06, Zinc: 0.22 }
};
