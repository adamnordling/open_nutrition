import type { SparseFoodProfile } from '../../../types/food.ts';

export const safflowerOil: SparseFoodProfile = {
    id: 'safflower_oil',
    displayName: 'Safflower Oil (Linoleic)',
    aliases: ['safflower oil', 'safflorolja'],
    insights: {
        family: 'Carthamus tinctorius (seed oil)',
        tags: ['Omega-6 (LA)', 'Vitamin E', 'Low Saturated Fat'],
        superpower: 'The highest linoleic acid and lowest saturated-fat content of common oils (about 7%).',
        nuance: 'Almost no omega-3; oxidizes readily at high heat in its linoleic form.',
        prepTip: 'Best used cold or at low heat; the high-oleic version is better for frying.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 7,
        'Palmitic Acid (C16:0)': 5400,
        'Stearic Acid (C18:0)': 1800,
        'Monounsaturated Fat': 14,
        'Oleic Acid (C18:1)': 13.5,
        'Polyunsaturated Fat': 75,
        Phytosterols: 444,
        'Beta-Sitosterol': 250,
        Campesterol: 70,
        Stigmasterol: 40,
        'Omega-3 Total': 0.1,
        ALA: 0.1,
        'Omega-6 Total': 74.5,
        LA: 74.5
    },
    vitamins: {
        'Vitamin E Total': 34.1,
        'Alpha-Tocopherol': 34.1,
        'Vitamin K1': 7.1
    }
};
