import type { SparseFoodProfile } from '../../../types/food.ts';

export const kombucha: SparseFoodProfile = {
    id: 'kombucha',
    displayName: 'Kombucha',
    aliases: ['kombucha', 'fermented tea'],
    insights: {
        family: 'Fermented tea',
        tags: ['Fermented', 'Acetic Acid'],
        superpower: 'A lightly fizzy fermented tea with organic acids and polyphenols.',
        nuance: 'Contains trace alcohol (under 0.5%) and varies a lot between brands.',
        prepTip: 'Choose low-sugar versions; some brands add a lot.'
    },
    general: { Calories: 13, Water: 98, Caffeine: 3 },
    carbohydrates: { 'Total Carbohydrates': 3, 'Total Sugars': 2.5 },
    organic_acids: { 'Acetic Acid': 300 },
    antioxidants: { 'Total Polyphenols': 20 },
    biogenic_amines: { Histamine: 0.05 }
};
