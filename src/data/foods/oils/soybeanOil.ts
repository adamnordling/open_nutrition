import type { SparseFoodProfile } from '../../../types/food.ts';

export const soybeanOil: SparseFoodProfile = {
    id: 'soybean_oil',
    displayName: 'Soybean Oil',
    aliases: ['soybean oil', 'soy oil', 'sojaolja'],
    insights: {
        family: 'Glycine max (seed oil)',
        tags: ['Vitamin K1', 'Gamma-Tocopherol', 'Omega-3 (ALA)'],
        superpower:
            'The most-consumed oil globally; supplies vitamin K1 (about 184 mcg), gamma- and delta-tocopherol and some ALA.',
        nuance: 'High in omega-6 linoleic acid; often hydrogenated in processed foods.',
        prepTip: 'Use for general cooking and dressings; a neutral flavor.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 15.6,
        'Palmitic Acid (C16:0)': 10600,
        'Stearic Acid (C18:0)': 3900,
        'Arachidic Acid (C20:0)': 400,
        'Behenic Acid (C22:0)': 500,
        'Monounsaturated Fat': 22.8,
        'Oleic Acid (C18:1)': 22.7,
        'Polyunsaturated Fat': 57.7,
        'Trans Fat': 0.5,
        Phytosterols: 270,
        'Beta-Sitosterol': 150,
        Campesterol: 60,
        Stigmasterol: 60,
        'Omega-3 Total': 6.8,
        ALA: 6.8,
        'Omega-6 Total': 51,
        LA: 51
    },
    vitamins: {
        'Vitamin E Total': 93.2,
        'Alpha-Tocopherol': 8.2,
        'Gamma-Tocopherol': 64,
        'Delta-Tocopherol': 21,
        'Vitamin K1': 184
    }
};
