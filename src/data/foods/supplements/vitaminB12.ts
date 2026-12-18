import type { SparseFoodProfile } from '../../../types/food.ts';

export const vitaminB12: SparseFoodProfile = {
    id: 'vitamin_b12',
    displayName: 'Vitamin B12 (500 mcg dose)',
    aliases: ['vitamin b12', 'b12', 'methylcobalamin', 'cobalamin', 'b12-vitamin'],
    insights: {
        family: 'Supplement (Water-soluble vitamin)',
        tags: ['B12', 'Vegan Essential', 'Nerves'],
        superpower: 'The vitamin plants do not supply; essential for nerves and red blood cells.',
        nuance: 'Absorption saturates at a few mcg per dose, so much of a large dose is excreted.',
        prepTip: 'One dose is 500 mcg, logged as 1 g.'
    },
    vitamins: { 'Vitamin B12': 50000 }
};
