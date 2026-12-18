import type { SparseFoodProfile } from '../../../types/food.ts';

export const algaeOil: SparseFoodProfile = {
    id: 'algae_oil',
    displayName: 'Algae Oil (450 mg omega-3 dose)',
    aliases: ['algae oil', 'algal oil', 'vegan omega-3', 'algolja'],
    insights: {
        family: 'Supplement (Plant-based marine oil)',
        tags: ['DHA', 'EPA', 'Vegan'],
        superpower: 'The only plant-based source of preformed DHA and EPA, made from microalgae.',
        nuance: 'Usually more DHA than EPA; check the label if you want both.',
        prepTip: 'One dose is about 150 mg EPA and 300 mg DHA, logged as 1 g.'
    },
    general: { Calories: 900 },
    lipids: { 'Total Fat': 100, 'Saturated Fat': 20, 'Omega-3 Total': 45, EPA: 15, DHA: 30 }
};
