import type { SparseFoodProfile } from '../../../types/food.ts';

export const ashwagandha: SparseFoodProfile = {
    id: 'ashwagandha',
    displayName: 'Ashwagandha Extract (30 mg withanolides dose)',
    aliases: ['ashwagandha', 'withania', 'withanolides'],
    insights: {
        family: 'Supplement (Adaptogen)',
        tags: ['Adaptogen', 'Stress', 'Cortisol'],
        superpower: 'Lowers perceived stress and cortisol in trials.',
        nuance: 'Can stimulate immune and thyroid activity; avoid with autoimmune or thyroid disease, and in pregnancy.',
        prepTip: 'One dose is about 600 mg extract with 30 mg withanolides, logged as 1 g.'
    },
    myconutrients_and_adaptogens: { Withanolides: 3000 }
};
