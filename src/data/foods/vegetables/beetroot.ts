import type { SparseFoodProfile } from '../../../types/food.ts';

export const beetroot: SparseFoodProfile = {
    id: 'beetroot',
    displayName: 'Beetroot (Raw)',
    aliases: ['beetroot', 'beet', 'beets', 'red beet', 'rödbeta', 'rodbeta', 'rödbetor'],
    insights: {
        family: 'Beta vulgaris (Amaranthaceae, Root)',
        tags: ['Dietary Nitrate', 'Folate', 'Betalains', 'High Oxalate'],
        superpower: 'Rich in dietary nitrate, converted to nitric oxide to support blood pressure and exercise efficiency.',
        nuance: 'High oxalate; betalain pigments can turn urine or stool pink-red (beeturia), which is harmless.',
        prepTip: 'Eat raw, juiced, or lightly steamed; avoid antiseptic mouthwash, which blocks nitrate conversion.'
    },
    general: { Calories: 43, Water: 87.6 },
    carbohydrates: {
        'Total Carbohydrates': 9.6, 'Soluble Fiber': 0.8, 'Insoluble Fiber': 1.2, 'Total Sugars': 6.8, Sucrose: 6.5, Glucose: 0.2,
        Fructose: 0.1, Starch: 0.1
    },
    lipids: {
        'Total Fat': 0.17, 'Saturated Fat': 0.027, 'Monounsaturated Fat': 0.032, 'Polyunsaturated Fat': 0.06, 'Omega-6 Total': 0.06,
        LA: 0.06, Phytosterols: 25, 'Beta-Sitosterol': 20, Campesterol: 3, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 1.61, Tryptophan: 0.019, Threonine: 0.046, Isoleucine: 0.048, Leucine: 0.068, Lysine: 0.061, Methionine: 0.018,
        Cystine: 0.018, Phenylalanine: 0.037, Tyrosine: 0.03, Valine: 0.056, Histidine: 0.02, Alanine: 0.053, Arginine: 0.039,
        'Aspartic Acid': 0.2, 'Glutamic Acid': 0.428, Glycine: 0.043, Proline: 0.05, Serine: 0.07
    },
    organic_acids: { 'Citric Acid': 150, 'Malic Acid': 150 },
    biogenic_amines: { Histamine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 25 },
    vitamins: {
        'Vitamin A Total': 2, 'Beta-Carotene': 20, 'Lutein & Zeaxanthin': 0, 'Vitamin B1 (Thiamine)': 0.031, 'Vitamin B2 (Riboflavin)': 0.04,
        'Vitamin B3 (Niacin)': 0.334, 'Vitamin B5 (Pantothenic Acid)': 0.155, 'Vitamin B6': 0.067, 'Vitamin B7 (Biotin)': 0.2,
        'Vitamin B9 (Folate DFE)': 109, 'Vitamin C': 4.9, 'Vitamin E Total': 0.04, 'Alpha-Tocopherol': 0.04, 'Vitamin K1': 0.2,
        Choline: 6, Betaine: 129
    },
    minerals: {
        Calcium: 16, Iron: 0.8, Magnesium: 23, Phosphorus: 40, Potassium: 325, Sodium: 78, Zinc: 0.35, Copper: 0.075, Manganese: 0.329,
        Selenium: 0.7, Iodine: 2, Chromium: 1, Molybdenum: 3, Fluoride: 20, Boron: 0.3, Silicon: 2, Sulfur: 12, Chloride: 60,
        Lithium: 0.5, Vanadium: 0.3, Cobalt: 0.4, Strontium: 0.3, Nickel: 8, Germanium: 0.01, Rubidium: 80, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 15, 'Dietary Nitrate': 250 },
    antinutrients: { 'Phytic Acid': 30, 'Oxalic Acid': 675, Saponins: 10, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 150, 'Total Flavonoids': 2, Glutathione: 1 },
    contaminants: { Cadmium: 1.5, Lead: 0.8 },
    absorption: { 'Total Protein': 0.75, Iron: 0.05, Calcium: 0.05, 'Vitamin B9 (Folate DFE)': 0.5 }
};
