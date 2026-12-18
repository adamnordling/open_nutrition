import type { SparseFoodProfile } from '../../../types/food.ts';

export const pesto: SparseFoodProfile = {
    id: 'pesto',
    displayName: 'Basil Pesto',
    aliases: ['pesto', 'basil pesto', 'pesto genovese', 'pestosås'],
    insights: {
        family: 'Basil, oil, cheese and nut sauce',
        tags: ['Healthy Fats', 'Vitamin K', 'Calcium'],
        superpower: 'A blend of basil, olive oil, pine nuts and Parmesan with vitamin K1, vitamin E and calcium.',
        nuance: 'Calorie-dense and high in sodium; typically contains dairy and tree nuts.',
        prepTip: 'Stir into pasta off the heat to keep the flavor bright.'
    },
    general: {
        Calories: 418,
        Water: 40
    },
    carbohydrates: {
        'Total Carbohydrates': 6,
        'Soluble Fiber': 0.5,
        'Insoluble Fiber': 1.5,
        'Total Sugars': 1.5
    },
    lipids: {
        'Total Fat': 41,
        'Saturated Fat': 7,
        'Monounsaturated Fat': 25,
        'Oleic Acid (C18:1)': 22.5,
        'Polyunsaturated Fat': 7
    },
    proteins_and_aminos: {
        'Total Protein': 5.5,
        Tryptophan: 0.066,
        Threonine: 0.22,
        Isoleucine: 0.22,
        Leucine: 0.385,
        Lysine: 0.347,
        Methionine: 0.099,
        Cystine: 0.099,
        Phenylalanine: 0.22,
        Tyrosine: 0.165,
        Valine: 0.302,
        Histidine: 0.138,
        Alanine: 0.33,
        Arginine: 0.495,
        'Aspartic Acid': 0.495,
        'Glutamic Acid': 0.935,
        Glycine: 0.33,
        Proline: 0.275,
        Serine: 0.275
    },
    nucleic_acids_and_purines: {
        'Total Purines': 30
    },
    vitamins: {
        'Vitamin E Total': 6,
        'Vitamin K1': 150
    },
    minerals: {
        Calcium: 250,
        Iron: 1.5,
        Magnesium: 60,
        Phosphorus: 180,
        Potassium: 250,
        Sodium: 700,
        Sulfur: 50,
        Chloride: 1050
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
