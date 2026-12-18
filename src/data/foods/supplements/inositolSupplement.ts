import type { SparseFoodProfile } from '../../../types/food.ts';

export const inositolSupplement: SparseFoodProfile = {
    id: 'inositol',
    displayName: 'Myo-Inositol (1 g dose)',
    aliases: ['inositol', 'myo-inositol'],
    insights: {
        family: 'Supplement (Cellular bioactive)',
        tags: ['Inositol', 'PCOS', 'Mood'],
        superpower: 'A signalling sugar-alcohol used in insulin and mood pathways; studied in PCOS.',
        nuance: 'Large doses can cause loose stools.',
        prepTip: 'One dose is 1000 mg, logged as 1 g.'
    },
    cellular_bioactives: { Inositol: 100000 }
};
