import type { SparseFoodProfile } from '../../../types/food.ts';

export const astaxanthinSupplement: SparseFoodProfile = {
    id: 'astaxanthin',
    displayName: 'Astaxanthin (4 mg dose)',
    aliases: ['astaxanthin supplement'],
    insights: {
        family: 'Supplement (Carotenoid)',
        tags: ['Astaxanthin', 'Skin', 'Eyes'],
        superpower: 'A powerful carotenoid antioxidant from algae, the pigment of salmon and krill.',
        nuance: 'Fat-soluble; take with a meal.',
        prepTip: 'One dose is 4 mg, logged as 1 g.'
    },
    antioxidants: { Astaxanthin: 400 }
};
