import type { SparseFoodProfile } from '../../../types/food.ts';

export const seleniumSupplement: SparseFoodProfile = {
    id: 'selenium',
    displayName: 'Selenium (100 mcg dose)',
    aliases: ['selenium supplement', 'selenomethionine', 'selenium tablet', 'selen'],
    insights: {
        family: 'Supplement (Mineral)',
        tags: ['Selenium', 'Thyroid', 'Antioxidant'],
        superpower: 'Powers thyroid enzymes and antioxidant defences.',
        nuance: 'The gap between enough and too much is small; do not exceed 400 mcg a day from all sources.',
        prepTip: 'One dose is 100 mcg, logged as 1 g.'
    },
    minerals: { Selenium: 10000 }
};
