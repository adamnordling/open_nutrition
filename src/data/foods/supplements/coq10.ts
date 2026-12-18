import type { SparseFoodProfile } from '../../../types/food.ts';

export const coq10: SparseFoodProfile = {
    id: 'coq10',
    displayName: 'Coenzyme Q10 (100 mg dose)',
    aliases: ['coq10', 'coenzyme q10', 'ubiquinol', 'ubiquinone'],
    insights: {
        family: 'Supplement (Cellular bioactive)',
        tags: ['CoQ10', 'Mitochondria', 'Heart'],
        superpower: 'Fuels the energy-making step of mitochondria; body output falls with age and statin use.',
        nuance: 'Absorbed poorly without fat; may lower the effect of warfarin.',
        prepTip: 'One dose is 100 mg, logged as 1 g.'
    },
    cellular_bioactives: { 'Coenzyme Q10': 10000 }
};
