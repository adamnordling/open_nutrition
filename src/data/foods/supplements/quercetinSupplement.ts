import type { SparseFoodProfile } from '../../../types/food.ts';

export const quercetinSupplement: SparseFoodProfile = {
    id: 'quercetin',
    displayName: 'Quercetin (500 mg dose)',
    aliases: ['quercetin supplement'],
    insights: {
        family: 'Supplement (Flavonoid)',
        tags: ['Quercetin', 'Allergy', 'Immune'],
        superpower: 'A flavonoid with antihistamine and anti-inflammatory activity.',
        nuance: 'Can interact with some medications.',
        prepTip: 'One dose is 500 mg, logged as 1 g.'
    },
    antioxidants: { Quercetin: 50000 }
};
