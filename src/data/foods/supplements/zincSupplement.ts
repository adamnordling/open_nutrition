import type { SparseFoodProfile } from '../../../types/food.ts';

export const zincSupplement: SparseFoodProfile = {
    id: 'zinc',
    displayName: 'Zinc (15 mg dose)',
    aliases: ['zinc supplement', 'zinc tablet', 'zinc picolinate', 'zinc bisglycinate'],
    insights: {
        family: 'Supplement (Mineral)',
        tags: ['Zinc', 'Immune', 'Skin'],
        superpower: 'Supports immunity, skin and testosterone; common shortfall on plant-based diets.',
        nuance: 'Long-term high doses block copper absorption. Take with food to avoid nausea.',
        prepTip: 'One dose is 15 mg, logged as 1 g.'
    },
    minerals: { Zinc: 1500 }
};
