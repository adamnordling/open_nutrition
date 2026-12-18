import type { SparseFoodProfile } from '../../../types/food.ts';

export const onion: SparseFoodProfile = {
    id: 'onion',
    displayName: 'Onion (Raw)',
    aliases: ['onion', 'onions', 'yellow onion', 'red onion', 'lök', 'gul lök'],
    insights: {
        family: 'Allium cepa (Amaryllidaceae)',
        tags: ['Quercetin', 'Prebiotic', 'High FODMAP'],
        superpower: 'One of the richest dietary sources of quercetin, plus inulin-type fructans that feed gut bifidobacteria.',
        nuance: 'High in fructans (FODMAPs); commonly triggers bloating in IBS.',
        prepTip: 'Quercetin sits in the outer layers, so trim minimally; cooking in water leaches it into the liquid.'
    },
    general: { Calories: 40, Water: 89.1 },
    carbohydrates: {
        'Total Carbohydrates': 9.3, 'Soluble Fiber': 0.8, 'Insoluble Fiber': 0.9, 'Total Sugars': 4.2, Glucose: 1.97, Fructose: 1.29,
        Sucrose: 0.99
    },
    lipids: {
        'Total Fat': 0.1, 'Saturated Fat': 0.042, 'Monounsaturated Fat': 0.013, 'Polyunsaturated Fat': 0.017, 'Omega-6 Total': 0.017,
        LA: 0.017, Phytosterols: 15, 'Beta-Sitosterol': 12, Campesterol: 2, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 1.1, Tryptophan: 0.014, Threonine: 0.021, Isoleucine: 0.014, Leucine: 0.025, Lysine: 0.035, Methionine: 0.002,
        Cystine: 0.004, Phenylalanine: 0.014, Tyrosine: 0.01, Valine: 0.019, Histidine: 0.012, Alanine: 0.03, Arginine: 0.104,
        'Aspartic Acid': 0.09, 'Glutamic Acid': 0.18, Glycine: 0.023, Proline: 0.02, Serine: 0.02
    },
    organic_acids: { 'Citric Acid': 100, 'Malic Acid': 100 },
    biogenic_amines: { Histamine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 13 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.046, 'Vitamin B2 (Riboflavin)': 0.027, 'Vitamin B3 (Niacin)': 0.116,
        'Vitamin B5 (Pantothenic Acid)': 0.123, 'Vitamin B6': 0.12, 'Vitamin B7 (Biotin)': 0.9, 'Vitamin B9 (Folate DFE)': 19,
        'Vitamin C': 7.4, 'Vitamin E Total': 0.02, 'Alpha-Tocopherol': 0.02, 'Vitamin K1': 0.4, Choline: 6.1
    },
    minerals: {
        Calcium: 23, Iron: 0.21, Magnesium: 10, Phosphorus: 29, Potassium: 146, Sodium: 4, Zinc: 0.17, Copper: 0.039, Manganese: 0.129,
        Selenium: 0.5, Iodine: 1, Chromium: 1, Molybdenum: 1, Fluoride: 1.1, Boron: 0.2, Silicon: 2, Sulfur: 50, Chloride: 20,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.2, Strontium: 0.1, Nickel: 4, Germanium: 0.01, Rubidium: 40, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 15, 'Dietary Nitrate': 10 },
    antinutrients: { 'Phytic Acid': 10, 'Oxalic Acid': 5, Lectins: 1, Saponins: 5 },
    antioxidants: { 'Total Polyphenols': 120, 'Total Flavonoids': 20, Quercetin: 20, Kaempferol: 0.5, Allicin: 0.5, Glutathione: 5 },
    contaminants: { Cadmium: 0.4, Lead: 0.3 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
