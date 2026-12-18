import type { SparseFoodProfile } from '../../../types/food.ts';

export const sunflowerOil: SparseFoodProfile = {
    id: 'sunflower_oil',
    displayName: 'Sunflower Oil (Linoleic)',
    aliases: ['sunflower oil', 'solrosolja'],
    insights: {
        family: 'Helianthus annuus (seed oil)',
        tags: ['Vitamin E', 'Omega-6 (LA)', 'Neutral Flavor'],
        superpower: 'One of the richest oils in vitamin E (about 41 mg alpha-tocopherol per 100 g).',
        nuance: 'Very high in omega-6 linoleic acid and low in omega-3; polyunsaturated oils oxidize under repeated high heat.',
        prepTip: 'Use for light frying and dressings; store cool and dark.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 10.3,
        'Palmitic Acid (C16:0)': 5900,
        'Stearic Acid (C18:0)': 3200,
        'Arachidic Acid (C20:0)': 270,
        'Behenic Acid (C22:0)': 700,
        'Monounsaturated Fat': 19.5,
        'Oleic Acid (C18:1)': 18.7,
        'Polyunsaturated Fat': 65.7,
        'Trans Fat': 0.2,
        Phytosterols: 725,
        'Beta-Sitosterol': 452,
        Campesterol: 120,
        Stigmasterol: 50,
        'Omega-3 Total': 0.2,
        ALA: 0.2,
        'Omega-6 Total': 65.5,
        LA: 65.5
    },
    vitamins: {
        'Vitamin E Total': 42,
        'Alpha-Tocopherol': 41,
        'Gamma-Tocopherol': 1,
        'Vitamin K1': 5.4
    }
};
