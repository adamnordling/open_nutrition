import type { SparseFoodProfile } from '../../../types/food.ts';

export const riceBranOil: SparseFoodProfile = {
    id: 'rice_bran_oil',
    displayName: 'Rice Bran Oil',
    aliases: ['rice bran oil', 'riskliolja'],
    insights: {
        family: 'Oryza sativa (bran oil)',
        tags: ['Phytosterols', 'Tocotrienols', 'Heat Stable'],
        superpower:
            'Highest plant-sterol content of common oils (about 1050 mg per 100 g) and rich in tocotrienols and gamma-oryzanol.',
        nuance: 'Balanced fat profile but moderate omega-6.',
        prepTip: 'A stable, neutral oil suited to frying.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 19.7,
        'Palmitic Acid (C16:0)': 17000,
        'Stearic Acid (C18:0)': 1700,
        'Arachidic Acid (C20:0)': 600,
        'Monounsaturated Fat': 39.3,
        'Oleic Acid (C18:1)': 38.4,
        'Polyunsaturated Fat': 35,
        Phytosterols: 1050,
        'Beta-Sitosterol': 600,
        Campesterol: 200,
        Stigmasterol: 100,
        'Omega-3 Total': 1.2,
        ALA: 1.2,
        'Omega-6 Total': 33,
        LA: 33
    },
    vitamins: {
        'Vitamin E Total': 56.4,
        'Alpha-Tocopherol': 4.4,
        'Alpha-Tocotrienol': 9,
        'Gamma-Tocotrienol': 40,
        'Delta-Tocotrienol': 3
    }
};
