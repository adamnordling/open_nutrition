import type { SparseFoodProfile } from '../../../types/food.ts';

export const goldKiwi: SparseFoodProfile = {
    id: 'gold_kiwi',
    displayName: 'Kiwi (Gold)',
    aliases: ['gold kiwi', 'golden kiwi'],
    insights: {
        family: 'Actinidia chinensis',
        tags: ['Vitamin C', 'Sweet', 'Folate'],
        superpower: 'Even more vitamin C than green kiwi, around 160 mg.',
        nuance: 'Less fiber than green kiwi.',
        prepTip: 'Scoop with a spoon.'
    },
    general: { Calories: 63, Water: 82 },
    carbohydrates: {
        'Total Carbohydrates': 15.8, 'Soluble Fiber': 0.5, 'Insoluble Fiber': 0.9, 'Total Sugars': 12.3, Sucrose: 0.2, Glucose: 5.5,
        Fructose: 6
    },
    lipids: {
        'Total Fat': 0.28, 'Saturated Fat': 0.06, 'Monounsaturated Fat': 0.02, 'Polyunsaturated Fat': 0.12, 'Omega-3 Total': 0.03,
        ALA: 0.03, 'Omega-6 Total': 0.09, LA: 0.09
    },
    proteins_and_aminos: {
        'Total Protein': 1.02, Tryptophan: 0.013, Threonine: 0.042, Isoleucine: 0.045, Leucine: 0.059, Lysine: 0.055,
        Methionine: 0.021, Cystine: 0.028, Phenylalanine: 0.04, Tyrosine: 0.03, Valine: 0.051, Histidine: 0.024, Alanine: 0.048,
        Arginine: 0.072, 'Aspartic Acid': 0.113, 'Glutamic Acid': 0.165, Glycine: 0.056, Proline: 0.04, Serine: 0.047
    },
    organic_acids: { 'Citric Acid': 900, 'Malic Acid': 200 },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 3, 'Beta-Carotene': 40, 'Vitamin B1 (Thiamine)': 0.02, 'Vitamin B2 (Riboflavin)': 0.046,
        'Vitamin B3 (Niacin)': 0.23, 'Vitamin B5 (Pantothenic Acid)': 0.12, 'Vitamin B6': 0.079, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 31, 'Vitamin C': 161, 'Vitamin E Total': 1.4, 'Vitamin K1': 6, Choline: 8, 'Alpha-Tocopherol': 1.4
    },
    minerals: {
        Calcium: 17, Iron: 0.21, Magnesium: 12, Phosphorus: 25, Potassium: 315, Sodium: 2, Zinc: 0.1, Copper: 0.15, Manganese: 0.048,
        Selenium: 0.2, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { 'Total Polyphenols': 160 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
