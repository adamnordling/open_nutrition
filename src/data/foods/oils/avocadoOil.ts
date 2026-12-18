import type { SparseFoodProfile } from '../../../types/food.ts';

export const avocadoOil: SparseFoodProfile = {
    id: 'avocado_oil',
    displayName: 'Avocado Oil',
    aliases: ['avocado oil', 'avokadoolja'],
    insights: {
        family: 'Persea americana (fruit oil)',
        tags: ['Monounsaturated', 'Heat Stable', 'Lutein'],
        superpower: 'High in oleic acid with one of the highest smoke points of any plant oil, and some vitamin E.',
        nuance: 'Refined versions lose most carotenoids and polyphenols.',
        prepTip: 'Use for high-heat cooking and dressings.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 11.6,
        'Palmitic Acid (C16:0)': 10000,
        'Stearic Acid (C18:0)': 700,
        'Monounsaturated Fat': 70.6,
        'Oleic Acid (C18:1)': 67.9,
        'Palmitoleic Acid (C16:1)': 2,
        'Polyunsaturated Fat': 13.5,
        Phytosterols: 80,
        'Beta-Sitosterol': 76,
        Campesterol: 4,
        'Omega-3 Total': 1,
        ALA: 1,
        'Omega-6 Total': 12.5,
        LA: 12.5
    },
    vitamins: {
        'Vitamin E Total': 2.1,
        'Alpha-Tocopherol': 2.1
    }
};
