import type { SparseFoodProfile } from '../../../types/food.ts';

export const cucumber: SparseFoodProfile = {
    id: 'cucumber',
    displayName: 'Cucumber (With Peel, Raw)',
    aliases: ['cucumber', 'cucumbers', 'gurka'],
    insights: {
        family: 'Cucumis sativus (Cucurbitaceae)',
        tags: ['Hydrating', 'Vitamin K', 'Very Low Calorie'],
        superpower: 'About 96% water with a little potassium and vitamin K; extremely low in calories.',
        nuance: 'Cucurbitacins can taste bitter in stressed fruit; harmless in normal portions.',
        prepTip: 'Eat with the peel for most of the fiber and vitamin K.'
    },
    general: { Calories: 15, Water: 95.2 },
    carbohydrates: {
        'Total Carbohydrates': 3.6, 'Soluble Fiber': 0.2, 'Insoluble Fiber': 0.3, 'Total Sugars': 1.7, Glucose: 0.76, Fructose: 0.87,
        Sucrose: 0.06
    },
    lipids: {
        'Total Fat': 0.11, 'Saturated Fat': 0.037, 'Monounsaturated Fat': 0.005, 'Polyunsaturated Fat': 0.032, 'Omega-6 Total': 0.027,
        LA: 0.027, 'Omega-3 Total': 0.005, ALA: 0.005, Phytosterols: 24, 'Beta-Sitosterol': 18, Campesterol: 3, Stigmasterol: 3
    },
    proteins_and_aminos: {
        'Total Protein': 0.65, Tryptophan: 0.005, Threonine: 0.019, Isoleucine: 0.022, Leucine: 0.032, Lysine: 0.032, Methionine: 0.006,
        Cystine: 0.004, Phenylalanine: 0.02, Tyrosine: 0.013, Valine: 0.024, Histidine: 0.01, Alanine: 0.027, Arginine: 0.036,
        'Aspartic Acid': 0.09, 'Glutamic Acid': 0.116, Glycine: 0.024, Proline: 0.022, Serine: 0.027
    },
    organic_acids: { 'Citric Acid': 100, 'Malic Acid': 80 },
    biogenic_amines: { Histamine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 7 },
    vitamins: {
        'Vitamin A Total': 5, 'Beta-Carotene': 45, 'Lutein & Zeaxanthin': 23, 'Vitamin B1 (Thiamine)': 0.027,
        'Vitamin B2 (Riboflavin)': 0.033, 'Vitamin B3 (Niacin)': 0.098, 'Vitamin B5 (Pantothenic Acid)': 0.259, 'Vitamin B6': 0.04,
        'Vitamin B7 (Biotin)': 1.2, 'Vitamin B9 (Folate DFE)': 7, 'Vitamin C': 2.8, 'Vitamin E Total': 0.03, 'Alpha-Tocopherol': 0.03,
        'Vitamin K1': 16.4, Choline: 6
    },
    minerals: {
        Calcium: 16, Iron: 0.28, Magnesium: 13, Phosphorus: 24, Potassium: 147, Sodium: 2, Zinc: 0.2, Copper: 0.041, Manganese: 0.079,
        Selenium: 0.3, Iodine: 1, Chromium: 1, Molybdenum: 2, Fluoride: 1.3, Boron: 0.1, Silicon: 5, Sulfur: 8, Chloride: 20,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.2, Strontium: 0.1, Nickel: 4, Germanium: 0.01, Rubidium: 40, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 8, 'Dietary Nitrate': 20 },
    antinutrients: { 'Phytic Acid': 10, 'Oxalic Acid': 10, Saponins: 5, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 25, 'Total Flavonoids': 3, Quercetin: 0.2, Kaempferol: 0.1, Lignans: 0.2 },
    contaminants: { Cadmium: 0.5, Lead: 0.3 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
