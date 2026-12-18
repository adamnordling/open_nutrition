import type { SparseFoodProfile } from '../../../types/food.ts';

export const ironSupplement: SparseFoodProfile = {
    id: 'iron',
    displayName: 'Iron (14 mg dose)',
    aliases: ['iron supplement', 'iron bisglycinate', 'ferrous', 'iron tablet', 'järn'],
    insights: {
        family: 'Supplement (Mineral)',
        tags: ['Iron', 'Anemia'],
        superpower: 'Corrects iron deficiency when diet cannot, common in menstruating women and vegans.',
        nuance: 'Only take it if you are low: iron overload is harmful. Constipating; take apart from coffee, tea and calcium.',
        prepTip: 'One dose is 14 mg, logged as 1 g.'
    },
    minerals: { Iron: 1400 }
};
