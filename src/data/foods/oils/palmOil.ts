import type { SparseFoodProfile } from '../../../types/food.ts';

export const palmOil: SparseFoodProfile = {
    id: 'palm_oil',
    displayName: 'Palm Oil (Refined)',
    aliases: ['palm oil', 'palmolja'],
    insights: {
        family: 'Elaeis guineensis (fruit oil)',
        tags: ['Tocotrienols', 'Saturated Fat', 'Heat Stable'],
        superpower: 'A semi-solid oil rich in tocotrienol forms of vitamin E (alpha, gamma, delta).',
        nuance: 'About 49% saturated fat; production has large deforestation impacts; red palm oil is far higher in carotenoids than refined.',
        prepTip: 'Stable for high-heat frying and long shelf life.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 49.3,
        'Myristic Acid (C14:0)': 1000,
        'Palmitic Acid (C16:0)': 43500,
        'Stearic Acid (C18:0)': 4300,
        'Arachidic Acid (C20:0)': 300,
        'Monounsaturated Fat': 37,
        'Oleic Acid (C18:1)': 36.6,
        'Polyunsaturated Fat': 9.3,
        'Trans Fat': 0.1,
        'Omega-3 Total': 0.2,
        ALA: 0.2,
        'Omega-6 Total': 9.1,
        LA: 9.1
    },
    vitamins: {
        'Vitamin E Total': 67.9,
        'Alpha-Tocopherol': 15.9,
        'Alpha-Tocotrienol': 20,
        'Gamma-Tocotrienol': 25,
        'Delta-Tocotrienol': 7,
        'Vitamin K1': 8
    }
};
