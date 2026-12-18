import type { SparseFoodProfile } from '../../../types/food.ts';

export const vitaminD3: SparseFoodProfile = {
    id: 'vitamin_d3',
    displayName: 'Vitamin D3 (50 mcg dose)',
    aliases: ['vitamin d3', 'vitamin d', 'd3', 'cholecalciferol', 'd-vitamin'],
    insights: {
        family: 'Supplement (Fat-soluble vitamin)',
        tags: ['Vitamin D', 'Bone', 'Immune'],
        superpower: 'Replaces sunlight for the one vitamin few foods supply in quantity.',
        nuance: 'Fat-soluble: take with a meal. Very high long-term doses can raise blood calcium.',
        prepTip: 'One dose is 50 mcg (2000 IU), logged as 1 g.'
    },
    vitamins: { 'Vitamin D Total': 5000, 'Vitamin D3 (Cholecalciferol)': 5000 }
};
