import type { SparseFoodProfile } from '../../../types/food.ts';

export const lard: SparseFoodProfile = {
    id: 'lard',
    displayName: 'Lard (Pork Fat)',
    aliases: ['lard', 'pork fat', 'ister', 'fläsk fett'],
    insights: {
        family: 'Sus scrofa domesticus (rendered fat)',
        tags: ['Oleic Acid', 'Cholesterol', 'Vitamin D'],
        superpower: 'A mostly monounsaturated animal fat that makes flaky pastry and fries at high heat.',
        nuance: 'About 39% saturated fat with 95 mg cholesterol per 100 g; vitamin D varies with the pig\'s sun exposure.',
        prepTip: 'Render slowly at low heat for a clean flavor.'
    },
    general: {
        Calories: 902
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 39.2,
        'Myristic Acid (C14:0)': 1300,
        'Palmitic Acid (C16:0)': 23800,
        'Stearic Acid (C18:0)': 13500,
        'Monounsaturated Fat': 45.1,
        'Oleic Acid (C18:1)': 43.5,
        'Palmitoleic Acid (C16:1)': 2.7,
        'Polyunsaturated Fat': 11.2,
        Cholesterol: 95,
        'Omega-3 Total': 1,
        ALA: 1,
        'Omega-6 Total': 10.2,
        LA: 10.2
    },
    vitamins: {
        'Vitamin E Total': 0.6,
        'Alpha-Tocopherol': 0.6
    }
};
