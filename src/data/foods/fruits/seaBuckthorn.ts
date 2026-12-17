import type { SparseFoodProfile } from '../../../types/food.ts';

export const seaBuckthorn: SparseFoodProfile = {
    id: 'sea_buckthorn',
    displayName: 'Sea Buckthorn Berries',
    aliases: ['sea buckthorn', 'havtorn'],
    insights: {
        family: 'Hippophae rhamnoides',
        tags: ['Vitamin C', 'Omega-7', 'Vitamin E'],
        superpower: 'Huge vitamin C, plus rare omega-7 palmitoleic acid and vitamin E.',
        nuance: 'Extremely sour.',
        prepTip: 'Use a spoonful in juice or porridge.'
    },
    general: { Calories: 82, Water: 83 },
    carbohydrates: {
        'Total Carbohydrates': 9, 'Soluble Fiber': 1, 'Insoluble Fiber': 4, 'Total Sugars': 3, Sucrose: 0.1, Glucose: 1.8,
        Fructose: 0.5
    },
    lipids: {
        'Total Fat': 5, 'Saturated Fat': 1.4, 'Monounsaturated Fat': 2, 'Polyunsaturated Fat': 1.2, 'Omega-3 Total': 0.5, ALA: 0.5,
        'Omega-6 Total': 0.7, LA: 0.7, 'Palmitoleic Acid (C16:1)': 1.3, 'Palmitic Acid (C16:0)': 1300, 'Oleic Acid (C18:1)': 0.6
    },
    proteins_and_aminos: {
        'Total Protein': 1.2, Tryptophan: 0.02, Threonine: 0.05, Isoleucine: 0.04, Leucine: 0.08, Lysine: 0.06, Methionine: 0.015,
        Cystine: 0.02, Phenylalanine: 0.045, Tyrosine: 0.03, Valine: 0.055, Histidine: 0.03, Alanine: 0.07, Arginine: 0.08,
        'Aspartic Acid': 0.42, 'Glutamic Acid': 0.19, Glycine: 0.06, Proline: 0.05, Serine: 0.06
    },
    organic_acids: { 'Malic Acid': 2500, 'Citric Acid': 200 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 125, 'Beta-Carotene': 1500, 'Vitamin B1 (Thiamine)': 0.04, 'Vitamin B2 (Riboflavin)': 0.05,
        'Vitamin B3 (Niacin)': 0.5, 'Vitamin B5 (Pantothenic Acid)': 0.15, 'Vitamin B6': 0.1, 'Vitamin B7 (Biotin)': 3,
        'Vitamin B9 (Folate DFE)': 10, 'Vitamin C': 300, 'Vitamin E Total': 4, 'Vitamin K1': 20, Choline: 10, 'Alpha-Tocopherol': 4
    },
    minerals: {
        Calcium: 20, Iron: 0.9, Magnesium: 20, Phosphorus: 20, Potassium: 200, Sodium: 3, Zinc: 0.3, Copper: 0.14, Manganese: 0.2,
        Selenium: 0.3, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 500, 'Total Flavonoids': 100, Quercetin: 15 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
