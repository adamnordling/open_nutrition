import type { SparseFoodProfile } from '../../../types/food.ts';

export const coconutOil: SparseFoodProfile = {
    id: 'coconut_oil',
    displayName: 'Coconut Oil',
    aliases: ['coconut oil', 'kokosolja'],
    insights: {
        family: 'Cocos nucifera (fruit oil)',
        tags: ['Saturated fat', 'Lauric acid', 'Heat stable'],
        superpower: 'Very stable for high heat, with some quickly used medium-chain fats.',
        nuance: 'Over 80% saturated: raises LDL cholesterol more than plant oils do.',
        prepTip: 'Use for flavour rather than as your everyday fat.'
    },
    general: { Calories: 892 },
    lipids: {
        'Total Fat': 99,
        'Saturated Fat': 82.5,
        'Caproic Acid (C6:0)': 520,
        'Caprylic Acid (C8:0)': 6800,
        'Capric Acid (C10:0)': 5400,
        'Lauric Acid (C12:0)': 41800,
        'Myristic Acid (C14:0)': 16700,
        'Palmitic Acid (C16:0)': 8600,
        'Stearic Acid (C18:0)': 2500,
        'Arachidic Acid (C20:0)': 100,
        'Monounsaturated Fat': 6.3,
        'Oleic Acid (C18:1)': 6.2,
        'Polyunsaturated Fat': 1.7,
        Phytosterols: 86,
        'Beta-Sitosterol': 50,
        Campesterol: 8,
        Stigmasterol: 12,
        'Omega-3 Total': 0.02,
        ALA: 0.02,
        'Omega-6 Total': 1.68,
        LA: 1.68
    },
    vitamins: { 'Vitamin E Total': 0.1, 'Alpha-Tocopherol': 0.1, 'Vitamin K1': 0.6, Choline: 0.3 },
    antioxidants: { 'Total Polyphenols': 5 }
};
