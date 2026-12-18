import type { SparseFoodProfile } from '../../../types/food.ts';

export const cordycepsExtract: SparseFoodProfile = {
    id: 'cordyceps',
    displayName: 'Cordyceps Extract (5 mg cordycepin dose)',
    aliases: ['cordyceps', 'cordycepin'],
    insights: {
        family: 'Supplement (Medicinal mushroom)',
        tags: ['Cordycepin', 'Stamina'],
        superpower: 'Linked to better oxygen use and stamina in small studies.',
        nuance: 'Immune-active, so avoid with autoimmune conditions.',
        prepTip: 'One dose is 5 mg cordycepin, logged as 1 g.'
    },
    myconutrients_and_adaptogens: { Cordycepin: 500 }
};
