import type { SparseFoodProfile } from '../../../types/food.ts';

export const omega3FishOil: SparseFoodProfile = {
    id: 'omega3_fish_oil',
    displayName: 'Omega-3 Fish Oil (600 mg omega-3 dose)',
    aliases: ['fish oil', 'omega-3', 'omega 3', 'fiskolja', 'omega-3 fish oil'],
    insights: {
        family: 'Supplement (Marine oil)',
        tags: ['EPA', 'DHA', 'Heart', 'Fish'],
        superpower: 'A direct source of EPA and DHA, the long-chain omega-3s that most diets lack.',
        nuance: 'Oxidises easily; choose fresh, purified oil. Thins the blood slightly at high doses.',
        prepTip: 'Take with a fatty meal. One dose is about 360 mg EPA and 240 mg DHA, logged as 1 g.'
    },
    general: { Calories: 900 },
    lipids: { 'Total Fat': 100, 'Saturated Fat': 25, 'Omega-3 Total': 60, EPA: 36, DHA: 24 }
};
