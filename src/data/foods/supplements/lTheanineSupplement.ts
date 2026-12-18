import type { SparseFoodProfile } from '../../../types/food.ts';

export const lTheanineSupplement: SparseFoodProfile = {
    id: 'l_theanine',
    displayName: 'L-Theanine (200 mg dose)',
    aliases: ['l-theanine', 'theanine', 'l theanine'],
    insights: {
        family: 'Supplement (Cellular bioactive)',
        tags: ['Calm', 'Focus', 'Tea'],
        superpower: 'Promotes calm focus and softens the jitter of caffeine.',
        nuance: 'Mild effects; no known serious risks.',
        prepTip: 'One dose is 200 mg, logged as 1 g.'
    },
    cellular_bioactives: { 'L-Theanine': 20000 }
};
