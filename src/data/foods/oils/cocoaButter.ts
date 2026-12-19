import type { SparseFoodProfile } from '../../../types/food.ts';

export const cocoaButter: SparseFoodProfile = {
    id: 'cocoa_butter',
    displayName: 'Cocoa Butter',
    aliases: ['cocoa butter', 'cacao butter', 'kakaosmör'],
    insights: {
        family: 'Theobroma cacao (seed fat)',
        tags: ['Stearic Acid', 'Saturated Fat', 'Shelf-Stable'],
        superpower:
            'A solid fat rich in stearic acid (about 33%), which has less impact on LDL than other saturated fats.',
        nuance: 'About 60% saturated fat; used mostly in chocolate and cosmetics.',
        prepTip: 'Mild chocolate flavor; melts at body temperature.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 59.7,
        'Palmitic Acid (C16:0)': 25000,
        'Stearic Acid (C18:0)': 33000,
        'Arachidic Acid (C20:0)': 1000,
        'Monounsaturated Fat': 32.9,
        'Oleic Acid (C18:1)': 32,
        'Polyunsaturated Fat': 3,
        'Omega-3 Total': 0.2,
        ALA: 0.2,
        'Omega-6 Total': 2.8,
        LA: 2.8
    }
};
