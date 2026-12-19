import type { SparseFoodProfile } from '../../../types/food.ts';

export const highOleicSunflowerOil: SparseFoodProfile = {
    id: 'high_oleic_sunflower_oil',
    displayName: 'High-Oleic Sunflower Oil',
    aliases: ['high oleic sunflower oil', 'high-oleic sunflower oil', 'high oleic sunflower'],
    insights: {
        family: 'Helianthus annuus (high-oleic seed oil)',
        tags: ['Monounsaturated', 'Heat Stable', 'Vitamin E'],
        superpower:
            'Bred for oleic acid (about 83%), giving an oil that is far more heat-stable than regular sunflower oil.',
        nuance: 'Refined; little polyphenol content compared with extra virgin olive oil.',
        prepTip: 'A good neutral high-heat frying oil.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 9.7,
        'Palmitic Acid (C16:0)': 4000,
        'Stearic Acid (C18:0)': 4100,
        'Arachidic Acid (C20:0)': 300,
        'Behenic Acid (C22:0)': 800,
        'Monounsaturated Fat': 83.7,
        'Oleic Acid (C18:1)': 82,
        'Polyunsaturated Fat': 3.6,
        'Trans Fat': 0.2,
        Phytosterols: 400,
        'Beta-Sitosterol': 250,
        Campesterol: 70,
        Stigmasterol: 30,
        'Omega-3 Total': 0.1,
        ALA: 0.1,
        'Omega-6 Total': 3.5,
        LA: 3.5
    },
    vitamins: {
        'Vitamin E Total': 41,
        'Alpha-Tocopherol': 41,
        'Vitamin K1': 5.4
    }
};
