import type { SparseFoodProfile } from '../../../types/food.ts';

export const greenBeans: SparseFoodProfile = {
    id: 'green_beans',
    displayName: 'Green Beans (Raw)',
    aliases: ['green beans', 'string beans', 'snap beans', 'haricots verts', 'gröna bönor', 'haricots'],
    insights: {
        family: 'Phaseolus vulgaris (Fabaceae, Legume pod)',
        tags: ['Vitamin K', 'Low Calorie', 'Fiber'],
        superpower: 'Immature pods that are low in calories yet provide vitamin K, vitamin C, folate, and lutein.',
        nuance: 'Raw beans contain lectins (phytohaemagglutinin); always cook them.',
        prepTip: 'Steam or blanch until just tender to retain color and vitamin C.'
    },
    general: { Calories: 31, Water: 90.3 },
    carbohydrates: {
        'Total Carbohydrates': 7, 'Soluble Fiber': 1, 'Insoluble Fiber': 2.7, 'Total Sugars': 3.3, Glucose: 1.3, Fructose: 1.5, Sucrose: 0.3, Starch: 0.3
    },
    lipids: {
        'Total Fat': 0.22, 'Saturated Fat': 0.05, 'Monounsaturated Fat': 0.01, 'Polyunsaturated Fat': 0.1, 'Omega-3 Total': 0.058,
        ALA: 0.058, 'Omega-6 Total': 0.042, LA: 0.042, Phytosterols: 30, 'Beta-Sitosterol': 20, Campesterol: 4, Stigmasterol: 6
    },
    proteins_and_aminos: {
        'Total Protein': 1.83, Tryptophan: 0.021, Threonine: 0.07, Isoleucine: 0.077, Leucine: 0.126, Lysine: 0.108, Methionine: 0.025,
        Cystine: 0.017, Phenylalanine: 0.077, Tyrosine: 0.052, Valine: 0.09, Histidine: 0.044, Alanine: 0.08, Arginine: 0.09,
        'Aspartic Acid': 0.28, 'Glutamic Acid': 0.19, Glycine: 0.06, Proline: 0.07, Serine: 0.08
    },
    organic_acids: { 'Citric Acid': 100, 'Malic Acid': 150 },
    biogenic_amines: { Histamine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 38 },
    vitamins: {
        'Vitamin A Total': 35, 'Beta-Carotene': 379, 'Lutein & Zeaxanthin': 640, 'Vitamin B1 (Thiamine)': 0.082,
        'Vitamin B2 (Riboflavin)': 0.104, 'Vitamin B3 (Niacin)': 0.734, 'Vitamin B5 (Pantothenic Acid)': 0.225, 'Vitamin B6': 0.141,
        'Vitamin B7 (Biotin)': 0.6, 'Vitamin B9 (Folate DFE)': 33, 'Vitamin C': 12.2, 'Vitamin E Total': 0.41, 'Alpha-Tocopherol': 0.41,
        'Vitamin K1': 14.4, Choline: 15.3
    },
    minerals: {
        Calcium: 37, Iron: 1.03, Magnesium: 25, Phosphorus: 38, Potassium: 211, Sodium: 6, Zinc: 0.24, Copper: 0.069, Manganese: 0.216,
        Selenium: 0.6, Iodine: 2, Chromium: 1, Molybdenum: 10, Fluoride: 5, Boron: 0.3, Silicon: 3, Sulfur: 20, Chloride: 20,
        Lithium: 0.5, Vanadium: 0.3, Cobalt: 0.4, Strontium: 0.3, Nickel: 10, Germanium: 0.01, Rubidium: 70, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 20, 'Dietary Nitrate': 20 },
    antinutrients: { 'Phytic Acid': 100, 'Oxalic Acid': 15, Lectins: 3, Saponins: 15, 'Trypsin Inhibitors': 1 },
    antioxidants: { 'Total Polyphenols': 110, 'Total Flavonoids': 6, Quercetin: 0.3, Kaempferol: 0.3, Glutathione: 1 },
    contaminants: { Cadmium: 0.6, Lead: 0.4 },
    absorption: { 'Total Protein': 0.75, Iron: 0.05, Zinc: 0.2 }
};
