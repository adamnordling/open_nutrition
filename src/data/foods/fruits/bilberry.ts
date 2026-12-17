import type { SparseFoodProfile } from '../../../types/food.ts';

export const bilberry: SparseFoodProfile = {
    id: 'bilberry',
    displayName: 'Bilberries (Wild Blueberries)',
    aliases: ['bilberries', 'bilberry', 'blåbär', 'wild blueberries'],
    insights: {
        family: 'Vaccinium myrtillus (wild berry)',
        tags: ['Anthocyanins', 'Manganese', 'Fiber'],
        superpower: 'Several times the anthocyanins of cultivated blueberries.',
        nuance: 'Stains teeth and clothes.',
        prepTip: 'Frozen keeps the pigments well.'
    },
    general: { Calories: 43, Water: 86 },
    carbohydrates: {
        'Total Carbohydrates': 9.9, 'Soluble Fiber': 0.8, 'Insoluble Fiber': 2.7, 'Total Sugars': 5.5, Sucrose: 0.2, Glucose: 2.7,
        Fructose: 2.6
    },
    lipids: {
        'Total Fat': 0.6, 'Saturated Fat': 0.04, 'Monounsaturated Fat': 0.08, 'Polyunsaturated Fat': 0.35, 'Omega-3 Total': 0.17,
        ALA: 0.17, 'Omega-6 Total': 0.18, LA: 0.18
    },
    proteins_and_aminos: {
        'Total Protein': 0.7, Tryptophan: 0.003, Threonine: 0.02, Isoleucine: 0.023, Leucine: 0.044, Lysine: 0.013, Methionine: 0.012,
        Cystine: 0.008, Phenylalanine: 0.026, Tyrosine: 0.009, Valine: 0.031, Histidine: 0.011, Alanine: 0.031, Arginine: 0.037,
        'Aspartic Acid': 0.057, 'Glutamic Acid': 0.091, Glycine: 0.031, Proline: 0.028, Serine: 0.022
    },
    organic_acids: { 'Citric Acid': 500, 'Malic Acid': 300 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 3, 'Beta-Carotene': 35, 'Vitamin B1 (Thiamine)': 0.03, 'Vitamin B2 (Riboflavin)': 0.03,
        'Vitamin B3 (Niacin)': 0.5, 'Vitamin B5 (Pantothenic Acid)': 0.1, 'Vitamin B6': 0.06, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 10, 'Vitamin C': 10, 'Vitamin E Total': 1.9, 'Vitamin K1': 10, Choline: 6, 'Alpha-Tocopherol': 1.9,
        'Lutein & Zeaxanthin': 150
    },
    minerals: {
        Calcium: 15, Iron: 0.6, Magnesium: 7, Phosphorus: 15, Potassium: 90, Sodium: 1, Zinc: 0.2, Copper: 0.08, Manganese: 3,
        Selenium: 0.1, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 600, Anthocyanins: 400, 'Total Flavonoids': 450, Quercetin: 3, 'Chlorogenic Acid': 30, Resveratrol: 0.1 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
