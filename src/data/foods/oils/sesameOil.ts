import type { SparseFoodProfile } from '../../../types/food.ts';

export const sesameOil: SparseFoodProfile = {
    id: 'sesame_oil',
    displayName: 'Sesame Oil',
    aliases: ['sesame oil', 'toasted sesame oil', 'sesamolja'],
    insights: {
        family: 'Sesamum indicum (seed oil)',
        tags: ['Lignans', 'Gamma-Tocopherol', 'Phytosterols'],
        superpower:
            'Rich in sesame lignans (sesamin) and phytosterols, with stable antioxidants that keep the oil from going rancid.',
        nuance: 'High in omega-6; allergen. Toasted oil is for flavoring, not high-heat cooking.',
        prepTip: 'Add toasted sesame oil at the end of cooking for flavor.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 14.2,
        'Palmitic Acid (C16:0)': 8900,
        'Stearic Acid (C18:0)': 4800,
        'Arachidic Acid (C20:0)': 600,
        'Monounsaturated Fat': 39.7,
        'Oleic Acid (C18:1)': 39.3,
        'Polyunsaturated Fat': 41.7,
        Phytosterols: 865,
        'Beta-Sitosterol': 400,
        Campesterol: 100,
        Stigmasterol: 40,
        'Omega-3 Total': 0.3,
        ALA: 0.3,
        'Omega-6 Total': 41.3,
        LA: 41.3
    },
    vitamins: {
        'Vitamin E Total': 41.4,
        'Alpha-Tocopherol': 1.4,
        'Gamma-Tocopherol': 40,
        'Vitamin K1': 13.6
    }
};
