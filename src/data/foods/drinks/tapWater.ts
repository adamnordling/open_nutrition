import type { SparseFoodProfile } from '../../../types/food.ts';

export const tapWater: SparseFoodProfile = {
    id: 'tap_water',
    displayName: 'Tap Water',
    aliases: ['water', 'tap water', 'drinking water', 'vatten', 'kranvatten'],
    insights: {
        family: 'Water',
        tags: ['Hydration', 'Zero Calorie', 'Fluoride'],
        superpower: 'The baseline of hydration, with a little calcium, magnesium and (where added) fluoride.',
        nuance: 'Mineral and fluoride content varies by area.',
        prepTip: 'Drink steadily through the day; thirst lags behind need.'
    },
    general: { Water: 100 },
    minerals: { Calcium: 3, Magnesium: 0.7, Sodium: 1, Fluoride: 10 }
};
