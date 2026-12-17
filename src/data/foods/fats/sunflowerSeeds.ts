import type { SparseFoodProfile } from '../../../types/food.ts';

export const sunflowerSeeds: SparseFoodProfile = {
    id: 'sunflower_seeds',
    displayName: 'Sunflower Seeds (Hulled)',
    aliases: ['sunflower seeds', 'solrosfrön', 'solroskärnor'],
    insights: {
        family: 'Helianthus annuus (seed)',
        tags: ['Vitamin E', 'Selenium', 'B1'],
        superpower: 'Outstanding for vitamin E, thiamine, copper and selenium.',
        nuance: 'High in omega-6 and tends to pick up cadmium from soil.',
        prepTip: 'Rotate with other seeds.'
    },
    general: { Calories: 584, Water: 4.7 },
    carbohydrates: { 'Total Carbohydrates': 20, 'Soluble Fiber': 2, 'Insoluble Fiber': 6.6, Starch: 7, 'Total Sugars': 2.6, Sucrose: 2.4 },
    lipids: {
        'Total Fat': 51.5, 'Saturated Fat': 4.46, 'Palmitic Acid (C16:0)': 2220, 'Stearic Acid (C18:0)': 1740, 'Behenic Acid (C22:0)': 330,
        'Monounsaturated Fat': 18.5, 'Oleic Acid (C18:1)': 18.4, 'Polyunsaturated Fat': 23.1, Phytosterols: 534, 'Beta-Sitosterol': 350,
        Campesterol: 60, Stigmasterol: 50, 'Omega-3 Total': 0.06, ALA: 0.06, 'Omega-6 Total': 23, LA: 23
    },
    proteins_and_aminos: {
        'Total Protein': 20.8, Tryptophan: 0.35, Threonine: 0.93, Isoleucine: 1.14, Leucine: 1.66, Lysine: 0.94, Methionine: 0.49, Cystine: 0.45,
        Phenylalanine: 1.17, Tyrosine: 0.67, Valine: 1.32, Histidine: 0.63, Alanine: 1.12, Arginine: 2.4, 'Aspartic Acid': 2.45,
        'Glutamic Acid': 5.58, Glycine: 1.46, Proline: 1.18, Serine: 1.08
    },
    nucleic_acids_and_purines: { 'Total Purines': 100, RNA: 200, DNA: 40 },
    vitamins: {
        'Vitamin A Total': 3, 'Beta-Carotene': 30, 'Vitamin B1 (Thiamine)': 1.48, 'Vitamin B2 (Riboflavin)': 0.355, 'Vitamin B3 (Niacin)': 8.34,
        'Vitamin B5 (Pantothenic Acid)': 1.13, 'Vitamin B6': 1.35, 'Vitamin B7 (Biotin)': 60, 'Vitamin B9 (Folate DFE)': 227, 'Vitamin C': 1.4,
        'Vitamin E Total': 35.2, 'Alpha-Tocopherol': 35.2, 'Beta-Tocopherol': 1.2, 'Gamma-Tocopherol': 0.4, Choline: 55, Betaine: 35
    },
    minerals: {
        Calcium: 78, Iron: 5.25, Magnesium: 325, Phosphorus: 660, Potassium: 645, Sodium: 9, Zinc: 5, Copper: 1.8, Manganese: 1.95,
        Selenium: 53, Iodine: 3, Chromium: 4, Molybdenum: 40, Boron: 1.3, Silicon: 2, Sulfur: 220, Chloride: 30,
        Lithium: 1, Vanadium: 0.4, Cobalt: 4, Strontium: 0.6, Nickel: 200, Germanium: 0.05, Rubidium: 400, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 120, Spermidine: 1.5 },
    antinutrients: { 'Phytic Acid': 1200, 'Oxalic Acid': 40, Tannins: 30 },
    antioxidants: { 'Total Polyphenols': 700, 'Chlorogenic Acid': 500, Lignans: 0.6 },
    contaminants: { Cadmium: 40, Lead: 1 },
    absorption: { Calories: 0.85, 'Total Protein': 0.8, Iron: 0.05, Zinc: 0.2 }
};
