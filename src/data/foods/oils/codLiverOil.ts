import type { SparseFoodProfile } from '../../../types/food.ts';

export const codLiverOil: SparseFoodProfile = {
    id: 'cod_liver_oil',
    displayName: 'Cod Liver Oil',
    aliases: ['cod liver oil', 'torskleverolja', 'fish liver oil'],
    insights: {
        family: 'Gadus morhua (liver oil)',
        tags: ['Vitamin A', 'Vitamin D', 'EPA and DHA'],
        superpower:
            'The classic natural source of vitamin D (about 250 mcg per 100 g) and preformed vitamin A (about 30,000 mcg), plus EPA and DHA.',
        nuance: 'Easy to overdose on vitamin A: one tablespoon can exceed daily upper limits; avoid in pregnancy.',
        prepTip: 'Stay at or under 1 teaspoon a day; store cold and avoid rancid oil.'
    },
    general: {
        Calories: 902
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 22.6,
        'Monounsaturated Fat': 46.7,
        'Polyunsaturated Fat': 22.5,
        Cholesterol: 570,
        'Omega-3 Total': 18.8,
        ALA: 0.9,
        EPA: 6.9,
        DHA: 11,
        'Omega-6 Total': 0.9,
        LA: 0.9
    },
    vitamins: {
        'Vitamin A Total': 30000,
        Retinol: 30000,
        'Vitamin D Total': 250,
        'Vitamin D3 (Cholecalciferol)': 250,
        'Vitamin E Total': 22.3,
        'Alpha-Tocopherol': 22.3
    }
};
