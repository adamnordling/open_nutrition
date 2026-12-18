import type { SparseFoodProfile } from '../../../types/food.ts';

export const pqq: SparseFoodProfile = {
    id: 'pqq',
    displayName: 'PQQ (20 mg dose)',
    aliases: ['pqq', 'pyrroloquinoline quinone'],
    insights: {
        family: 'Supplement (Cellular bioactive)',
        tags: ['PQQ', 'Mitochondria'],
        superpower: 'A redox cofactor that supports the growth of new mitochondria.',
        nuance: 'Human evidence is limited; no official requirement.',
        prepTip: 'One dose is 20 mg, logged as 1 g.'
    },
    cellular_bioactives: { 'Pyrroloquinoline Quinone (PQQ)': 2000000 }
};
