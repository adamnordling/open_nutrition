import type { SparseFoodProfile } from '../../../types/food.ts';

export const hotSauce: SparseFoodProfile = {
    id: 'hot_sauce',
    displayName: 'Hot Sauce (Louisiana Style)',
    aliases: ['hot sauce', 'tabasco', 'sriracha', 'chili sauce', 'chilli sauce', 'chilisås'],
    insights: {
        family: 'Fermented chilli sauce',
        tags: ['Capsaicin', 'Low Calorie', 'High Sodium'],
        superpower: 'A very low-calorie way to add capsaicin; fermented versions also contain organic acids.',
        nuance: 'Sodium ranges widely (about 600–2600 mg per 100 g); can aggravate reflux.',
        prepTip: 'A few drops go a long way; look for fermented versions without added sugar.'
    },
    general: {
        Calories: 11,
        Water: 90
    },
    carbohydrates: {
        'Total Carbohydrates': 0.8
    },
    lipids: {
        'Total Fat': 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 0.5,
        Tryptophan: 0.006,
        Threonine: 0.02,
        Isoleucine: 0.02,
        Leucine: 0.035,
        Lysine: 0.032,
        Methionine: 0.009,
        Cystine: 0.009,
        Phenylalanine: 0.02,
        Tyrosine: 0.015,
        Valine: 0.028,
        Histidine: 0.013,
        Alanine: 0.03,
        Arginine: 0.045,
        'Aspartic Acid': 0.045,
        'Glutamic Acid': 0.085,
        Glycine: 0.03,
        Proline: 0.025,
        Serine: 0.025
    },
    organic_acids: {
        'Acetic Acid': 700,
        'Lactic Acid': 200
    },
    nucleic_acids_and_purines: {
        'Total Purines': 5
    },
    vitamins: {
        'Vitamin A Total': 40,
        'Vitamin C': 2
    },
    minerals: {
        Calcium: 8,
        Iron: 0.4,
        Magnesium: 8,
        Phosphorus: 15,
        Potassium: 115,
        Sodium: 2643,
        Sulfur: 5,
        Chloride: 3964.5
    },
    antioxidants: {
        Capsaicin: 10
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
