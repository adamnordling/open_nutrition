import type { SparseFoodProfile } from '../../../types/food.ts';

export const energyDrink: SparseFoodProfile = {
    id: 'energy_drink',
    displayName: 'Energy Drink',
    aliases: ['energy drink', 'red bull', 'monster', 'energidryck'],
    insights: {
        family: 'Caffeinated soft drink',
        tags: ['Caffeine', 'Sugar', 'B Vitamins'],
        superpower: 'Fast caffeine and added B vitamins.',
        nuance: 'A 500 ml can carries about 160 mg caffeine and over 50 g sugar, and the B vitamins are not why to drink it.',
        prepTip: 'The sugar-free versions avoid the sugar, but still count towards the 400 mg caffeine limit.'
    },
    general: { Calories: 46, Water: 88, Caffeine: 32 },
    carbohydrates: { 'Total Carbohydrates': 11.3, 'Total Sugars': 11, 'Added Sugars': 11 },
    vitamins: {
        'Vitamin B3 (Niacin)': 3.2,
        'Vitamin B5 (Pantothenic Acid)': 0.8,
        'Vitamin B6': 0.8,
        'Vitamin B12': 0.8
    },
    minerals: { Sodium: 8 }
};
