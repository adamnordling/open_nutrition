import type { SparseFoodProfile } from '../../../types/food.ts';

export const olives: SparseFoodProfile = {
    id: 'olives',
    displayName: 'Green Olives (In Brine)',
    aliases: ['olives', 'oliver'],
    insights: {
        family: 'Olea europaea (cured fruit)',
        tags: ['Oleic acid', 'Hydroxytyrosol', 'High salt'],
        superpower: 'Olive fat together with its protective polyphenols and vitamin E.',
        nuance: 'Very salty from the brine.',
        prepTip: 'Rinse to remove some of the salt.'
    },
    general: { Calories: 145, Water: 75.3 },
    carbohydrates: { 'Total Carbohydrates': 3.8, 'Soluble Fiber': 0.3, 'Insoluble Fiber': 3, 'Total Sugars': 0.5 },
    lipids: {
        'Total Fat': 15.3, 'Saturated Fat': 2.03, 'Palmitic Acid (C16:0)': 1700, 'Stearic Acid (C18:0)': 300,
        'Monounsaturated Fat': 11.3, 'Oleic Acid (C18:1)': 11, 'Palmitoleic Acid (C16:1)': 0.12, 'Polyunsaturated Fat': 1.3,
        Phytosterols: 40, 'Beta-Sitosterol': 35, 'Omega-3 Total': 0.09, ALA: 0.09, 'Omega-6 Total': 1.22, LA: 1.22
    },
    proteins_and_aminos: {
        'Total Protein': 1, Tryptophan: 0.01, Threonine: 0.04, Isoleucine: 0.05, Leucine: 0.08, Lysine: 0.04, Methionine: 0.02, Cystine: 0.02,
        Phenylalanine: 0.05, Tyrosine: 0.035, Valine: 0.06, Histidine: 0.025, Alanine: 0.07, Arginine: 0.09, 'Aspartic Acid': 0.12,
        'Glutamic Acid': 0.12, Glycine: 0.065, Proline: 0.055, Serine: 0.05
    },
    organic_acids: { 'Lactic Acid': 400, 'Acetic Acid': 100 },
    biogenic_amines: { Tyramine: 1, Histamine: 0.5 },
    vitamins: {
        'Vitamin A Total': 20, 'Beta-Carotene': 231, 'Lutein & Zeaxanthin': 510, 'Vitamin B1 (Thiamine)': 0.02, 'Vitamin B3 (Niacin)': 0.24,
        'Vitamin B6': 0.03, 'Vitamin B9 (Folate DFE)': 3, 'Vitamin E Total': 3.81, 'Alpha-Tocopherol': 3.81, 'Vitamin K1': 1.4, Choline: 14
    },
    minerals: {
        Calcium: 52, Iron: 0.49, Magnesium: 11, Phosphorus: 4, Potassium: 42, Sodium: 1550, Zinc: 0.04, Copper: 0.12,
        Selenium: 0.9, Iodine: 1, Boron: 0.3, Silicon: 0.5, Chloride: 2300, Nickel: 10, Rubidium: 10
    },
    antinutrients: { 'Oxalic Acid': 25, Tannins: 20 },
    antioxidants: { 'Total Polyphenols': 350, 'Total Flavonoids': 20, Quercetin: 1, Apigenin: 0.5, 'Ursolic Acid': 10, Lignans: 0.2 },
    contaminants: { Cadmium: 0.5, Lead: 1, Acrylamide: 1 },
    absorption: { Iron: 0.08 }
};
