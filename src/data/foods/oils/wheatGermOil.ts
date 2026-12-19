import type { SparseFoodProfile } from '../../../types/food.ts';

export const wheatGermOil: SparseFoodProfile = {
    id: 'wheat_germ_oil',
    displayName: 'Wheat Germ Oil',
    aliases: ['wheat germ oil', 'vetegroddsolja'],
    insights: {
        family: 'Triticum aestivum (germ oil)',
        tags: ['Vitamin E', 'Omega-6 (LA)', 'Cold Use Only'],
        superpower:
            'The most vitamin E-rich oil (about 149 mg alpha-tocopherol per 100 g), with beta-tocopherol and omega-3 ALA.',
        nuance: 'Oxidizes quickly; contains gluten traces.',
        prepTip: 'Use cold by the teaspoon; refrigerate after opening.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 18.8,
        'Palmitic Acid (C16:0)': 16500,
        'Stearic Acid (C18:0)': 1400,
        'Monounsaturated Fat': 15.2,
        'Oleic Acid (C18:1)': 15,
        'Polyunsaturated Fat': 61.7,
        'Omega-3 Total': 6.9,
        ALA: 6.9,
        'Omega-6 Total': 54.8,
        LA: 54.8
    },
    vitamins: {
        'Vitamin E Total': 223,
        'Alpha-Tocopherol': 149,
        'Beta-Tocopherol': 71,
        'Delta-Tocopherol': 3,
        'Vitamin K1': 24.7
    }
};
