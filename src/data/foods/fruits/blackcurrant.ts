import type { SparseFoodProfile } from '../../../types/food.ts';

export const blackcurrant: SparseFoodProfile = {
    id: 'blackcurrant',
    displayName: 'Blackcurrants',
    aliases: ['blackcurrants', 'blackcurrant', 'svarta vinbär'],
    insights: {
        family: 'Ribes nigrum',
        tags: ['Extreme vitamin C', 'Anthocyanins', 'GLA'],
        superpower: 'About 180 mg vitamin C per 100 g and very high in anthocyanins.',
        nuance: 'Very tart raw.',
        prepTip: 'Blend frozen into yoghurt.'
    },
    general: { Calories: 63, Water: 82 },
    carbohydrates: {
        'Total Carbohydrates': 15.4, 'Soluble Fiber': 2, 'Insoluble Fiber': 4.8, 'Total Sugars': 7.3, Sucrose: 0.6, Glucose: 3,
        Fructose: 3.6
    },
    lipids: {
        'Total Fat': 0.41, 'Saturated Fat': 0.034, 'Monounsaturated Fat': 0.058, 'Polyunsaturated Fat': 0.251, 'Omega-3 Total': 0.084,
        ALA: 0.072, 'Omega-6 Total': 0.167, LA: 0.107, GLA: 0.06, SDA: 0.012
    },
    proteins_and_aminos: {
        'Total Protein': 1.4, Tryptophan: 0.019, Threonine: 0.057, Isoleucine: 0.057, Leucine: 0.1, Lysine: 0.073, Methionine: 0.023,
        Cystine: 0.021, Phenylalanine: 0.059, Tyrosine: 0.037, Valine: 0.072, Histidine: 0.034, Alanine: 0.08, Arginine: 0.099,
        'Aspartic Acid': 0.2, 'Glutamic Acid': 0.28, Glycine: 0.07, Proline: 0.068, Serine: 0.065
    },
    organic_acids: { 'Citric Acid': 3000, 'Malic Acid': 400 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 4, 'Beta-Carotene': 42, 'Vitamin B1 (Thiamine)': 0.05, 'Vitamin B2 (Riboflavin)': 0.05,
        'Vitamin B3 (Niacin)': 0.3, 'Vitamin B5 (Pantothenic Acid)': 0.398, 'Vitamin B6': 0.066, 'Vitamin B7 (Biotin)': 2.4,
        'Vitamin B9 (Folate DFE)': 8, 'Vitamin C': 181, 'Vitamin E Total': 1, 'Vitamin K1': 11, Choline: 12, 'Alpha-Tocopherol': 1
    },
    minerals: {
        Calcium: 55, Iron: 1.54, Magnesium: 24, Phosphorus: 59, Potassium: 322, Sodium: 2, Zinc: 0.27, Copper: 0.086, Manganese: 0.256,
        Selenium: 0.6, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 800, Anthocyanins: 400, Quercetin: 5 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
