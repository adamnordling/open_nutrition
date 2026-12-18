import type { SparseFoodProfile } from '../../../types/food.ts';

export const carnosineSupplement: SparseFoodProfile = {
    id: 'carnosine',
    displayName: 'Carnosine (500 mg dose)',
    aliases: ['carnosine', 'beta-alanine'],
    insights: {
        family: 'Supplement (Cellular bioactive)',
        tags: ['Carnosine', 'Muscle', 'Antioxidant'],
        superpower: 'A buffer and antioxidant dipeptide found in muscle and brain.',
        nuance: 'Mostly broken down in digestion; beta-alanine raises it more reliably.',
        prepTip: 'One dose is 500 mg, logged as 1 g.'
    },
    cellular_bioactives: { Carnosine: 50000 }
};
