import type { SparseFoodProfile } from '../../../types/food.ts';

export const ergothioneineSupplement: SparseFoodProfile = {
    id: 'ergothioneine',
    displayName: 'Ergothioneine (5 mg dose)',
    aliases: ['ergothioneine', 'ergo'],
    insights: {
        family: 'Supplement (Cellular bioactive)',
        tags: ['Ergothioneine', 'Antioxidant', 'Mushroom'],
        superpower: 'A mushroom-derived antioxidant that the body has a dedicated transporter for.',
        nuance: 'Mushrooms already supply it; supplements add little beyond that.',
        prepTip: 'One dose is 5 mg, logged as 1 g.'
    },
    cellular_bioactives: { Ergothioneine: 500 }
};
