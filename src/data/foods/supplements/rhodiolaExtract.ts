import type { SparseFoodProfile } from '../../../types/food.ts';

export const rhodiolaExtract: SparseFoodProfile = {
    id: 'rhodiola',
    displayName: 'Rhodiola Extract (15 mg dose)',
    aliases: ['rhodiola', 'rhodiola rosea', 'salidroside'],
    insights: {
        family: 'Supplement (Adaptogen)',
        tags: ['Adaptogen', 'Fatigue'],
        superpower: 'Reduces mental fatigue under stress.',
        nuance: 'Can be stimulating; best taken in the morning.',
        prepTip: 'One dose is 15 mg salidroside and rosavins, logged as 1 g.'
    },
    myconutrients_and_adaptogens: { 'Salidroside & Rosavin': 1500 }
};
