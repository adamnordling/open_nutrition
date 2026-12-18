import type { SparseFoodProfile } from '../../../types/food.ts';

export const lCarnitineSupplement: SparseFoodProfile = {
    id: 'l_carnitine',
    displayName: 'L-Carnitine (500 mg dose)',
    aliases: ['l-carnitine', 'carnitine'],
    insights: {
        family: 'Supplement (Cellular bioactive)',
        tags: ['Carnitine', 'Fat Burning'],
        superpower: 'Shuttles fatty acids into mitochondria to be burned; low on plant-only diets.',
        nuance: 'Gut bacteria turn excess into TMAO, a heart-risk marker; do not overdo it.',
        prepTip: 'One dose is 500 mg, logged as 1 g.'
    },
    cellular_bioactives: { Carnitine: 50000 }
};
