import type { SparseFoodProfile } from '../../../types/food.ts';

export const grapeseedOil: SparseFoodProfile = {
    id: 'grapeseed_oil',
    displayName: 'Grapeseed Oil',
    aliases: ['grapeseed oil', 'grape seed oil', 'druvkärneolja'],
    insights: {
        family: 'Vitis vinifera (seed oil)',
        tags: ['Omega-6 (LA)', 'Vitamin E', 'Neutral Flavor'],
        superpower: 'A neutral oil with notable vitamin E (alpha-tocopherol about 29 mg).',
        nuance: 'Very high in omega-6 linoleic acid; low in omega-3.',
        prepTip: 'Use for dressings and light sautéing.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 9.6,
        'Palmitic Acid (C16:0)': 6600,
        'Stearic Acid (C18:0)': 3000,
        'Monounsaturated Fat': 16.1,
        'Oleic Acid (C18:1)': 15.8,
        'Polyunsaturated Fat': 69.9,
        'Omega-3 Total': 0.1,
        ALA: 0.1,
        'Omega-6 Total': 69.6,
        LA: 69.6
    },
    vitamins: {
        'Vitamin E Total': 28.8,
        'Alpha-Tocopherol': 28.8
    }
};
