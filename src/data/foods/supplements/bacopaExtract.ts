import type { SparseFoodProfile } from '../../../types/food.ts';

export const bacopaExtract: SparseFoodProfile = {
    id: 'bacopa',
    displayName: 'Bacopa Extract (150 mg bacosides dose)',
    aliases: ['bacopa', 'bacopa monnieri', 'bacosides'],
    insights: {
        family: 'Supplement (Adaptogen)',
        tags: ['Bacosides', 'Memory'],
        superpower: 'Improves memory retention in several trials after weeks of use.',
        nuance: 'Takes 8 to 12 weeks to work; can upset the stomach.',
        prepTip: 'One dose is 150 mg bacosides, logged as 1 g.'
    },
    myconutrients_and_adaptogens: { Bacosides: 15000 }
};
