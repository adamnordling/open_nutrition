import type { SparseFoodProfile } from '../../../types/food.ts';

export const spermidineSupplement: SparseFoodProfile = {
    id: 'spermidine',
    displayName: 'Spermidine (1 mg dose)',
    aliases: ['spermidine', 'wheat germ extract'],
    insights: {
        family: 'Supplement (Cellular bioactive)',
        tags: ['Spermidine', 'Autophagy'],
        superpower: 'Switches on autophagy, the cell clean-up process, in laboratory studies.',
        nuance: 'Human evidence is early; wheat-germ-based, so not suitable for gluten sensitivity.',
        prepTip: 'One dose is 1 mg, logged as 1 g.'
    },
    cellular_bioactives: { Spermidine: 100 }
};
