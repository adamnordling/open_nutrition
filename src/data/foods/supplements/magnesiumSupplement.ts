import type { SparseFoodProfile } from '../../../types/food.ts';

export const magnesiumSupplement: SparseFoodProfile = {
    id: 'magnesium',
    displayName: 'Magnesium (200 mg dose)',
    aliases: ['magnesium supplement', 'magnesium citrate', 'magnesium glycinate', 'magnesium tablet'],
    insights: {
        family: 'Supplement (Mineral)',
        tags: ['Magnesium', 'Sleep', 'Muscle'],
        superpower: 'Fills the most common mineral gap; helps muscles, nerves and sleep.',
        nuance: 'Citrate can loosen the stomach; glycinate is gentler. Excess from supplements is excreted but can cause diarrhea.',
        prepTip: 'One dose is 200 mg elemental magnesium, logged as 1 g.'
    },
    minerals: { Magnesium: 20000 }
};
