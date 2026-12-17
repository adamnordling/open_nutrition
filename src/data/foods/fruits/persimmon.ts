import type { SparseFoodProfile } from '../../../types/food.ts';

export const persimmon: SparseFoodProfile = {
    id: 'persimmon',
    displayName: 'Persimmon (Sharon Fruit)',
    aliases: ['persimmon', 'sharon', 'kaki'],
    insights: {
        family: 'Diospyros kaki',
        tags: ['Carotenoids', 'Fiber', 'Manganese'],
        superpower: 'Rich in beta-cryptoxanthin, fiber and manganese.',
        nuance: 'Unripe astringent kinds are very tannic.',
        prepTip: 'Firm sharon types can be eaten like apples.'
    },
    general: { Calories: 70, Water: 80.3 },
    carbohydrates: {
        'Total Carbohydrates': 18.6, 'Soluble Fiber': 1, 'Insoluble Fiber': 2.6, 'Total Sugars': 12.5, Sucrose: 1.5, Glucose: 5.4,
        Fructose: 5.6
    },
    lipids: {
        'Total Fat': 0.19, 'Saturated Fat': 0.02, 'Monounsaturated Fat': 0.037, 'Polyunsaturated Fat': 0.043, 'Omega-3 Total': 0.008,
        ALA: 0.008, 'Omega-6 Total': 0.035, LA: 0.035
    },
    proteins_and_aminos: {
        'Total Protein': 0.58, Tryptophan: 0.01, Threonine: 0.03, Isoleucine: 0.024, Leucine: 0.041, Lysine: 0.032, Methionine: 0.005,
        Cystine: 0.013, Phenylalanine: 0.025, Tyrosine: 0.016, Valine: 0.029, Histidine: 0.012, Alanine: 0.029, Arginine: 0.024,
        'Aspartic Acid': 0.055, 'Glutamic Acid': 0.073, Glycine: 0.024, Proline: 0.021, Serine: 0.022
    },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 81, 'Beta-Carotene': 253, 'Vitamin B1 (Thiamine)': 0.03, 'Vitamin B2 (Riboflavin)': 0.02,
        'Vitamin B3 (Niacin)': 0.1, 'Vitamin B5 (Pantothenic Acid)': 0.2, 'Vitamin B6': 0.1, 'Vitamin B7 (Biotin)': 0.5,
        'Vitamin B9 (Folate DFE)': 8, 'Vitamin C': 7.5, 'Vitamin E Total': 0.73, 'Vitamin K1': 2.6, Choline: 7.6,
        'Alpha-Tocopherol': 0.73, 'Beta-Cryptoxanthin': 1447, Lycopene: 159, 'Lutein & Zeaxanthin': 834
    },
    minerals: {
        Calcium: 8, Iron: 0.15, Magnesium: 9, Phosphorus: 17, Potassium: 161, Sodium: 1, Zinc: 0.11, Copper: 0.113, Manganese: 0.355,
        Selenium: 0.6, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antinutrients: { Tannins: 200 },
    antioxidants: { 'Total Polyphenols': 150 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
