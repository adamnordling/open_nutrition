import type { SparseFoodProfile } from '../../../types/food.ts';

export const cornOil: SparseFoodProfile = {
    id: 'corn_oil',
    displayName: 'Corn Oil',
    aliases: ['corn oil', 'maize oil', 'majsolja'],
    insights: {
        family: 'Zea mays (germ oil)',
        tags: ['Phytosterols', 'Gamma-Tocopherol', 'Omega-6 (LA)'],
        superpower: 'One of the richest oils in plant sterols (about 970 mg per 100 g) and gamma-tocopherol.',
        nuance: 'Very high in omega-6 and low in omega-3.',
        prepTip: 'Good neutral frying oil at medium heat.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 12.9,
        'Palmitic Acid (C16:0)': 10900,
        'Stearic Acid (C18:0)': 1800,
        'Arachidic Acid (C20:0)': 400,
        'Monounsaturated Fat': 27.6,
        'Oleic Acid (C18:1)': 27.3,
        'Polyunsaturated Fat': 54.7,
        'Trans Fat': 0.3,
        Phytosterols: 970,
        'Beta-Sitosterol': 620,
        Campesterol: 180,
        Stigmasterol: 40,
        'Omega-3 Total': 1.2,
        ALA: 1.2,
        'Omega-6 Total': 53.5,
        LA: 53.5
    },
    vitamins: {
        'Vitamin E Total': 76.3,
        'Alpha-Tocopherol': 14.3,
        'Gamma-Tocopherol': 60,
        'Delta-Tocopherol': 2,
        'Vitamin K1': 2.9
    }
};
