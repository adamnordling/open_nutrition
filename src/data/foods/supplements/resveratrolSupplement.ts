import type { SparseFoodProfile } from '../../../types/food.ts';

export const resveratrolSupplement: SparseFoodProfile = {
    id: 'resveratrol',
    displayName: 'Resveratrol (150 mg dose)',
    aliases: ['resveratrol supplement'],
    insights: {
        family: 'Supplement (Polyphenol)',
        tags: ['Resveratrol', 'Longevity'],
        superpower: 'A wine and grape polyphenol studied for heart and ageing effects.',
        nuance: 'Poor bioavailability; effects in humans remain modest.',
        prepTip: 'One dose is 150 mg, logged as 1 g.'
    },
    antioxidants: { Resveratrol: 15000 }
};
