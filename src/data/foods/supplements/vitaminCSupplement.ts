import type { SparseFoodProfile } from '../../../types/food.ts';

export const vitaminCSupplement: SparseFoodProfile = {
    id: 'vitamin_c',
    displayName: 'Vitamin C (500 mg dose)',
    aliases: ['vitamin c supplement', 'ascorbic acid', 'c-vitamin', 'vitamin c tablet'],
    insights: {
        family: 'Supplement (Water-soluble vitamin)',
        tags: ['Vitamin C', 'Iron Absorption', 'Antioxidant'],
        superpower: 'Boosts iron absorption from plant food and supports collagen and immunity.',
        nuance: 'Absorption falls steeply above a few hundred mg; the rest passes through.',
        prepTip: 'One dose is 500 mg, logged as 1 g.'
    },
    vitamins: { 'Vitamin C': 50000 }
};
