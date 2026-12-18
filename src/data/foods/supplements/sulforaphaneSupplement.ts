import type { SparseFoodProfile } from '../../../types/food.ts';

export const sulforaphaneSupplement: SparseFoodProfile = {
    id: 'sulforaphane',
    displayName: 'Sulforaphane (15 mg dose)',
    aliases: ['sulforaphane supplement', 'broccoli sprout extract', 'glucoraphanin'],
    insights: {
        family: 'Supplement (Isothiocyanate)',
        tags: ['Sulforaphane', 'Detox'],
        superpower: 'Switches on the body\'s own antioxidant and detox enzymes.',
        nuance: 'Works best with active myrosinase; eating broccoli sprouts does the same.',
        prepTip: 'One dose is 15 mg, logged as 1 g.'
    },
    antioxidants: { Sulforaphane: 1500 }
};
