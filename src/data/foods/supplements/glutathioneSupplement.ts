import type { SparseFoodProfile } from '../../../types/food.ts';

export const glutathioneSupplement: SparseFoodProfile = {
    id: 'glutathione',
    displayName: 'Glutathione (250 mg dose)',
    aliases: ['glutathione supplement', 'reduced glutathione'],
    insights: {
        family: 'Supplement (Antioxidant)',
        tags: ['Glutathione', 'Detox'],
        superpower: 'The body\'s master antioxidant; liposomal forms absorb best.',
        nuance: 'Mostly broken down in digestion; N-acetylcysteine raises it more reliably.',
        prepTip: 'One dose is 250 mg, logged as 1 g.'
    },
    antioxidants: { Glutathione: 25000 }
};
