import type { SparseFoodProfile } from '../../../types/food.ts';

export const greenTeaExtract: SparseFoodProfile = {
    id: 'green_tea_extract',
    displayName: 'Green Tea Extract (300 mg EGCG dose)',
    aliases: ['green tea extract', 'egcg'],
    insights: {
        family: 'Supplement (Catechin)',
        tags: ['EGCG', 'Antioxidant'],
        superpower: 'Concentrated EGCG, the main antioxidant of green tea.',
        nuance: 'High doses on an empty stomach have caused liver injury; take with food.',
        prepTip: 'One dose is 300 mg EGCG, logged as 1 g.'
    },
    antioxidants: { EGCG: 30000 }
};
