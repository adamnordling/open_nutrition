import type { SparseFoodProfile } from '../../../types/food.ts';

export const nicotinamideRiboside: SparseFoodProfile = {
    id: 'nr',
    displayName: 'Nicotinamide Riboside (300 mg dose)',
    aliases: ['nicotinamide riboside', 'nr', 'niagen'],
    insights: {
        family: 'Supplement (Cellular bioactive)',
        tags: ['NAD+', 'Ageing'],
        superpower: 'A precursor of NAD+, the coenzyme behind cellular energy and repair.',
        nuance: 'Raises blood NAD+, but proven health benefits in people are still limited.',
        prepTip: 'One dose is 300 mg, logged as 1 g.'
    },
    cellular_bioactives: { 'Nicotinamide Riboside (NR)': 30000 }
};
