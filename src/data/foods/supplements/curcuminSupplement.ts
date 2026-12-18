import type { SparseFoodProfile } from '../../../types/food.ts';

export const curcuminSupplement: SparseFoodProfile = {
    id: 'curcumin',
    displayName: 'Curcumin with Piperine (500 mg dose)',
    aliases: ['curcumin', 'curcumin supplement', 'turmeric extract'],
    insights: {
        family: 'Supplement (Polyphenol)',
        tags: ['Curcumin', 'Inflammation'],
        superpower: 'The anti-inflammatory polyphenol of turmeric, absorbed far better with piperine.',
        nuance: 'Can interact with blood thinners; rare liver reports at high doses.',
        prepTip: 'One dose is 500 mg, logged as 1 g.'
    },
    antioxidants: { Curcumin: 50000 }
};
