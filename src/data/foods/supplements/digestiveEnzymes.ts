import type { SparseFoodProfile } from '../../../types/food.ts';

export const digestiveEnzymes: SparseFoodProfile = {
    id: 'digestive_enzymes',
    displayName: 'Digestive Enzymes (bromelain and papain dose)',
    aliases: ['digestive enzymes', 'bromelain', 'papain'],
    insights: {
        family: 'Supplement (Enzyme)',
        tags: ['Bromelain', 'Papain', 'Digestion'],
        superpower: 'Plant protein-digesting enzymes that may ease heavy meals.',
        nuance: 'Not a requirement; bromelain can thin the blood slightly.',
        prepTip: 'One dose is 100 mg bromelain and 100 mg papain, logged as 1 g.'
    },
    bioactive_enzymes: { Bromelain: 10000, Papain: 10000 }
};
