import type { SparseFoodProfile } from '../../../types/food.ts';

export const mineralWater: SparseFoodProfile = {
    id: 'mineral_water',
    displayName: 'Mineral Water',
    aliases: ['mineral water', 'sparkling water', 'soda water', 'mineralvatten', 'kolsyrat vatten'],
    insights: {
        family: 'Water',
        tags: ['Hydration', 'Calcium', 'Magnesium'],
        superpower: 'Hydration that also supplies calcium and magnesium in an easily absorbed form.',
        nuance: 'Carbonation can bloat some people, and the mineral content depends heavily on the brand.',
        prepTip: 'Check the label: high-calcium waters contribute meaningfully.'
    },
    general: { Water: 100 },
    minerals: { Calcium: 10, Magnesium: 2.5, Sodium: 2, Potassium: 0.5, Fluoride: 5 }
};
