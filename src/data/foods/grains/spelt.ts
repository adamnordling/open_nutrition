import type { SparseFoodProfile } from '../../../types/food.ts';

export const spelt: SparseFoodProfile = {
    id: 'spelt',
    displayName: 'Spelt (Cooked)',
    aliases: ['spelt', 'dinkel', 'spelt wheat', 'dinkelvete'],
    insights: {
        family: 'Triticum spelta (ancient wheat)',
        tags: ['Fiber', 'Magnesium', 'Protein', 'Contains Gluten'],
        superpower:
            'An ancient wheat with more protein and fiber than refined wheat, and good magnesium and phosphorus.',
        nuance: 'Contains gluten; not suitable for coeliac disease.',
        prepTip: 'Soak overnight and boil 45–60 minutes, or use the flour in sourdough.'
    },
    general: {
        Calories: 127,
        Water: 70
    },
    carbohydrates: {
        'Total Carbohydrates': 26.4,
        'Soluble Fiber': 0.6,
        'Insoluble Fiber': 3.3
    },
    lipids: {
        'Total Fat': 0.8,
        'Saturated Fat': 0.1,
        'Monounsaturated Fat': 0.1,
        'Oleic Acid (C18:1)': 0.09,
        'Polyunsaturated Fat': 0.4
    },
    proteins_and_aminos: {
        'Total Protein': 5.5,
        Tryptophan: 0.069,
        Threonine: 0.187,
        Isoleucine: 0.231,
        Leucine: 0.44,
        Lysine: 0.165,
        Methionine: 0.11,
        Cystine: 0.11,
        Phenylalanine: 0.302,
        Tyrosine: 0.193,
        Valine: 0.302,
        Histidine: 0.121,
        Alanine: 0.22,
        Arginine: 0.275,
        'Aspartic Acid': 0.33,
        'Glutamic Acid': 1.65,
        Glycine: 0.22,
        Proline: 0.55,
        Serine: 0.275
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.1
    },
    minerals: {
        Calcium: 7,
        Magnesium: 44,
        Phosphorus: 150,
        Potassium: 143,
        Sodium: 8,
        Sulfur: 50,
        Chloride: 12
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 10,
        Lectins: 0.5,
        Tannins: 30,
        Saponins: 20,
        'Trypsin Inhibitors': 0.2
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
