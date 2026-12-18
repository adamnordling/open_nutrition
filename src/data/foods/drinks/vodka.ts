import type { SparseFoodProfile } from '../../../types/food.ts';

export const vodka: SparseFoodProfile = {
    id: 'vodka',
    displayName: 'Spirits (Vodka, 40%)',
    aliases: ['vodka', 'spirits', 'whisky', 'sprit', 'brännvin'],
    insights: {
        family: 'Distilled beverage',
        tags: ['Alcohol', 'Empty Calories'],
        superpower: 'Alcohol and calories only, with no nutrients.',
        nuance: 'Alcohol is a toxin; 40 ml is about 1.3 standard drinks.',
        prepTip: 'Count it as alcohol first, and never on an empty stomach.'
    },
    general: { Calories: 231, Water: 66, Alcohol: 31.5 }
};
