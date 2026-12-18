import type { SparseFoodProfile } from '../../../types/food.ts';

export const colaDrink: SparseFoodProfile = {
    id: 'cola_drink',
    displayName: 'Cola (Sugar-Sweetened)',
    aliases: ['cola drink', 'coca-cola', 'pepsi', 'läsk'],
    insights: {
        family: 'Sweetened soft drink',
        tags: ['Sugar', 'Caffeine', 'Phosphorus'],
        superpower: 'Sugar and a little caffeine, with phosphoric acid.',
        nuance: 'The 35 g of sugar in a can and the phosphoric acid are both bad for teeth and bones.',
        prepTip: 'Keep it occasional; sparkling water with citrus is the swap.'
    },
    general: { Calories: 42, Water: 89, Caffeine: 10 },
    carbohydrates: { 'Total Carbohydrates': 10.6, 'Total Sugars': 10.6, 'Added Sugars': 10.6 },
    minerals: { Phosphorus: 15, Sodium: 4 }
};
