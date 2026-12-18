import type { SparseFoodProfile } from '../../../types/food.ts';

export const creatineSupplement: SparseFoodProfile = {
    id: 'creatine',
    displayName: 'Creatine Monohydrate (1 g dose)',
    aliases: ['creatine', 'creatine monohydrate', 'kreatin'],
    insights: {
        family: 'Supplement (Cellular bioactive)',
        tags: ['Creatine', 'Muscle', 'Brain'],
        superpower: 'Refills the quick energy store in muscle and brain; one of the best-proven supplements.',
        nuance: 'Draws water into muscle; keep fluids up, and kidney disease needs medical advice.',
        prepTip: 'Usual intake is 3 to 5 g a day, which is several doses logged as grams.'
    },
    cellular_bioactives: { Creatine: 100000 }
};
