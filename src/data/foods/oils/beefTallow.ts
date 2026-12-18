import type { SparseFoodProfile } from '../../../types/food.ts';

export const beefTallow: SparseFoodProfile = {
    id: 'beef_tallow',
    displayName: 'Beef Tallow',
    aliases: ['beef tallow', 'tallow', 'beef fat', 'talg', 'nötfett'],
    insights: {
        family: 'Bos taurus (rendered fat)',
        tags: ['Stearic Acid', 'CLA', 'Heat Stable'],
        superpower: 'A very heat-stable cooking fat with stearic and oleic acid and some conjugated linoleic acid.',
        nuance: 'About 50% saturated fat with 109 mg cholesterol per 100 g.',
        prepTip: 'Good for roasting and frying at high temperatures.'
    },
    general: {
        Calories: 902
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 49.8,
        'Myristic Acid (C14:0)': 3100,
        'Palmitic Acid (C16:0)': 25000,
        'Stearic Acid (C18:0)': 19000,
        'Monounsaturated Fat': 41.8,
        'Oleic Acid (C18:1)': 36,
        'Palmitoleic Acid (C16:1)': 3,
        'Polyunsaturated Fat': 4,
        'Conjugated Linoleic Acid (CLA)': 500,
        Cholesterol: 109,
        'Omega-3 Total': 0.6,
        ALA: 0.6,
        'Omega-6 Total': 3.1,
        LA: 3.1
    },
    vitamins: {
        'Vitamin E Total': 2.7,
        'Alpha-Tocopherol': 2.7
    }
};
