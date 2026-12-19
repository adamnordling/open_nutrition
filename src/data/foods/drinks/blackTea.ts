import type { SparseFoodProfile } from '../../../types/food.ts';

export const blackTea: SparseFoodProfile = {
    id: 'black_tea',
    displayName: 'Brewed Black Tea',
    aliases: ['black tea', 'tea', 'brewed tea', 'earl grey', 'te', 'svart te'],
    insights: {
        family: 'Camellia sinensis (fermented leaf, brewed)',
        tags: ['Theaflavins', 'Caffeine', 'L-Theanine', 'Fluoride'],
        superpower:
            'Provides about 20 mg caffeine per 100 g with L-theanine, theaflavins and a modest polyphenol load.',
        nuance: 'Tannins reduce non-heme iron absorption when taken with meals; tea is a notable fluoride source.',
        prepTip: 'Drink between meals if you have low iron; steep 3–5 minutes.'
    },
    general: {
        Calories: 1,
        Water: 99.7,
        Caffeine: 20
    },
    carbohydrates: {
        'Total Carbohydrates': 0.3
    },
    minerals: {
        Magnesium: 3,
        Potassium: 37,
        Sodium: 3,
        Manganese: 0.2,
        Fluoride: 340,
        Chloride: 10
    },
    cellular_bioactives: {
        'L-Theanine': 6
    },
    antinutrients: {
        Tannins: 100,
        'Oxalic Acid': 25
    },
    antioxidants: {
        'Total Polyphenols': 124,
        'Total Flavonoids': 60,
        EGCG: 5,
        Quercetin: 1
    },
    absorption: {
        Iron: 0.02
    }
};
