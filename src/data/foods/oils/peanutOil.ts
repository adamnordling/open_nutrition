import type { SparseFoodProfile } from '../../../types/food.ts';

export const peanutOil: SparseFoodProfile = {
    id: 'peanut_oil',
    displayName: 'Peanut Oil',
    aliases: ['peanut oil', 'groundnut oil', 'jordnötsolja'],
    insights: {
        family: 'Arachis hypogaea (seed oil)',
        tags: ['Monounsaturated', 'Vitamin E', 'Heat Stable'],
        superpower: 'A stable frying oil with oleic acid and vitamin E.',
        nuance: 'Refined peanut oil is usually low in allergenic protein, but cold-pressed oil is not safe for peanut allergy.',
        prepTip: 'Common for stir-frying and deep-frying.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 16.9,
        'Palmitic Acid (C16:0)': 10000,
        'Stearic Acid (C18:0)': 2200,
        'Arachidic Acid (C20:0)': 1300,
        'Behenic Acid (C22:0)': 3000,
        'Monounsaturated Fat': 46.2,
        'Oleic Acid (C18:1)': 45,
        'Polyunsaturated Fat': 32,
        Phytosterols: 207,
        'Beta-Sitosterol': 130,
        Campesterol: 30,
        Stigmasterol: 20,
        'Omega-6 Total': 32,
        LA: 32
    },
    vitamins: {
        'Vitamin E Total': 15.7,
        'Alpha-Tocopherol': 15.7,
        'Vitamin K1': 0.7
    }
};
