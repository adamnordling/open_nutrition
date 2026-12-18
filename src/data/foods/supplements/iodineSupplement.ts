import type { SparseFoodProfile } from '../../../types/food.ts';

export const iodineSupplement: SparseFoodProfile = {
    id: 'iodine',
    displayName: 'Iodine (150 mcg dose)',
    aliases: ['iodine supplement', 'kelp tablet', 'iodine tablet', 'jod'],
    insights: {
        family: 'Supplement (Mineral)',
        tags: ['Iodine', 'Thyroid'],
        superpower: 'Feeds thyroid hormone production when salt and fish do not.',
        nuance: 'Too much can worsen thyroid disease, including Hashimoto and Graves.',
        prepTip: 'One dose is 150 mcg, logged as 1 g.'
    },
    minerals: { Iodine: 15000 }
};
