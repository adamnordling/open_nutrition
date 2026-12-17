import type { SparseFoodProfile } from '../../../types/food.ts';

export const watermelon: SparseFoodProfile = {
    id: 'watermelon',
    displayName: 'Watermelon',
    aliases: ['watermelon', 'vattenmelon'],
    insights: {
        family: 'Citrullus lanatus (gourd)',
        tags: ['Hydrating', 'Lycopene', 'Citrulline'],
        superpower: 'Over 90% water with lycopene and the amino acid citrulline.',
        nuance: 'Raises blood sugar quickly and is high in FODMAPs.',
        prepTip: 'The white rind has the most citrulline.'
    },
    general: { Calories: 30, Water: 91.5 },
    carbohydrates: {
        'Total Carbohydrates': 7.55, 'Soluble Fiber': 0.1, 'Insoluble Fiber': 0.3, 'Total Sugars': 6.2, Sucrose: 1.2, Glucose: 1.6,
        Fructose: 3.4
    },
    lipids: {
        'Total Fat': 0.15, 'Saturated Fat': 0.016, 'Monounsaturated Fat': 0.037, 'Polyunsaturated Fat': 0.05, 'Omega-6 Total': 0.05,
        LA: 0.05
    },
    proteins_and_aminos: {
        'Total Protein': 0.61, Tryptophan: 0.007, Threonine: 0.027, Isoleucine: 0.019, Leucine: 0.018, Lysine: 0.062,
        Methionine: 0.006, Cystine: 0.002, Phenylalanine: 0.015, Tyrosine: 0.012, Valine: 0.016, Histidine: 0.006, Alanine: 0.017,
        Arginine: 0.059, 'Aspartic Acid': 0.039, 'Glutamic Acid': 0.063, Glycine: 0.01, Proline: 0.024, Serine: 0.016, Citrulline: 200
    },
    nucleic_acids_and_purines: { 'Total Purines': 10 },
    vitamins: {
        'Vitamin A Total': 29, 'Beta-Carotene': 303, 'Vitamin B1 (Thiamine)': 0.033, 'Vitamin B2 (Riboflavin)': 0.021,
        'Vitamin B3 (Niacin)': 0.178, 'Vitamin B5 (Pantothenic Acid)': 0.221, 'Vitamin B6': 0.045, 'Vitamin B7 (Biotin)': 1,
        'Vitamin B9 (Folate DFE)': 3, 'Vitamin C': 8.1, 'Vitamin E Total': 0.05, 'Vitamin K1': 0.1, Choline: 4.1,
        'Alpha-Tocopherol': 0.05, Lycopene: 4532, 'Beta-Cryptoxanthin': 78
    },
    minerals: {
        Calcium: 7, Iron: 0.24, Magnesium: 10, Phosphorus: 11, Potassium: 112, Sodium: 1, Zinc: 0.1, Copper: 0.042, Manganese: 0.038,
        Selenium: 0.4, Iodine: 1, Chromium: 0.5, Molybdenum: 3, Fluoride: 3, Boron: 0.3, Silicon: 1, Sulfur: 10, Chloride: 5,
        Lithium: 0.5, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 4, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    antioxidants: { Glutathione: 7 },
    contaminants: { Cadmium: 0.3, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
