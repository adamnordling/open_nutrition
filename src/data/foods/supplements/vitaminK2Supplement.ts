import type { SparseFoodProfile } from '../../../types/food.ts';

export const vitaminK2Supplement: SparseFoodProfile = {
    id: 'vitamin_k2',
    displayName: 'Vitamin K2 MK-7 (100 mcg dose)',
    aliases: ['vitamin k2', 'mk-7', 'menaquinone', 'k2 supplement'],
    insights: {
        family: 'Supplement (Fat-soluble vitamin)',
        tags: ['Vitamin K2', 'Bone', 'Arteries'],
        superpower: 'Directs calcium into bone rather than arteries; rare in foods outside natto and cheese.',
        nuance: 'Interferes with warfarin and other blood thinners; ask your doctor first.',
        prepTip: 'One dose is 100 mcg, logged as 1 g.'
    },
    vitamins: { 'Vitamin K2 (MK-7)': 10000 }
};
