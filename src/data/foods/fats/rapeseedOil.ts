import type { SparseFoodProfile } from '../../../types/food.ts';

export const rapeseedOil: SparseFoodProfile = {
    id: 'rapeseed_oil',
    displayName: 'Rapeseed (Canola) Oil',
    aliases: ['rapeseed oil', 'canola oil', 'rapsolja'],
    insights: {
        family: 'Brassica napus (seed oil)',
        tags: ['ALA omega-3', 'Low saturated fat', 'Vitamin E'],
        superpower: 'The common cooking oil with the most omega-3 and the least saturated fat.',
        nuance: 'Refined oil has few polyphenols; cold-pressed keeps more.',
        prepTip: 'Good for frying and baking. Store away from light.'
    },
    general: { Calories: 884 },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 7.4,
        'Palmitic Acid (C16:0)': 4300,
        'Stearic Acid (C18:0)': 2090,
        'Arachidic Acid (C20:0)': 650,
        'Behenic Acid (C22:0)': 330,
        'Lignoceric Acid (C24:0)': 180,
        'Monounsaturated Fat': 63.3,
        'Oleic Acid (C18:1)': 61.7,
        'Palmitoleic Acid (C16:1)': 0.21,
        'Polyunsaturated Fat': 28.1,
        'Trans Fat': 0.4,
        Phytosterols: 700,
        'Beta-Sitosterol': 410,
        Campesterol: 240,
        'Omega-3 Total': 9.1,
        ALA: 9.1,
        'Omega-6 Total': 18.6,
        LA: 18.6
    },
    vitamins: {
        'Vitamin E Total': 17.5,
        'Alpha-Tocopherol': 17.5,
        'Gamma-Tocopherol': 27,
        'Delta-Tocopherol': 1,
        'Vitamin K1': 71,
        Choline: 0.2
    },
    antioxidants: { 'Total Polyphenols': 10 }
};
