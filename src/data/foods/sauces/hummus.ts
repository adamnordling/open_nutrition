import type { SparseFoodProfile } from '../../../types/food.ts';

export const hummus: SparseFoodProfile = {
    id: 'hummus',
    displayName: 'Hummus',
    aliases: ['hummus', 'houmous', 'chickpea dip'],
    insights: {
        family: 'Chickpea and tahini dip',
        tags: ['Plant Protein', 'Fiber', 'Folate', 'Calcium'],
        superpower:
            'Chickpeas and tahini together supply fiber, folate, iron, zinc and plant protein with healthy fats.',
        nuance: 'Calorie-dense and moderately high in sodium in store-bought versions.',
        prepTip: 'Use as a spread or dip with raw vegetables.'
    },
    general: {
        Calories: 229,
        Water: 56
    },
    carbohydrates: {
        'Total Carbohydrates': 14.9,
        'Soluble Fiber': 1.4,
        'Insoluble Fiber': 4.1,
        'Total Sugars': 0.3
    },
    lipids: {
        'Total Fat': 17.1,
        'Saturated Fat': 2.5,
        'Monounsaturated Fat': 6.5,
        'Oleic Acid (C18:1)': 5.85,
        'Polyunsaturated Fat': 7.5,
        'Omega-3 Total': 0.3,
        ALA: 0.3,
        'Omega-6 Total': 7,
        LA: 7
    },
    proteins_and_aminos: {
        'Total Protein': 7.4,
        Tryptophan: 0.089,
        Threonine: 0.296,
        Isoleucine: 0.296,
        Leucine: 0.518,
        Lysine: 0.466,
        Methionine: 0.133,
        Cystine: 0.133,
        Phenylalanine: 0.296,
        Tyrosine: 0.222,
        Valine: 0.407,
        Histidine: 0.185,
        Alanine: 0.444,
        Arginine: 0.666,
        'Aspartic Acid': 0.666,
        'Glutamic Acid': 1.258,
        Glycine: 0.444,
        Proline: 0.37,
        Serine: 0.37
    },
    nucleic_acids_and_purines: {
        'Total Purines': 40
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.1,
        'Vitamin B6': 0.2,
        'Vitamin B9 (Folate DFE)': 80,
        'Vitamin E Total': 1.5,
        'Vitamin K1': 4
    },
    minerals: {
        Calcium: 38,
        Iron: 2.4,
        Magnesium: 71,
        Phosphorus: 176,
        Potassium: 228,
        Sodium: 379,
        Zinc: 1.8,
        Copper: 0.3,
        Manganese: 0.8,
        Sulfur: 67,
        Chloride: 568.5
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
