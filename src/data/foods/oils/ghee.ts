import type { SparseFoodProfile } from '../../../types/food.ts';

export const ghee: SparseFoodProfile = {
    id: 'ghee',
    displayName: 'Ghee (Clarified Butter)',
    aliases: ['ghee', 'clarified butter', 'smörolja', 'klarat smör'],
    insights: {
        family: 'Clarified cow-milk fat',
        tags: ['Butyrate', 'Vitamin A', 'Heat Stable'],
        superpower:
            'Butter with water and milk solids removed: lactose- and casein-free with butyric acid and vitamin A.',
        nuance: 'About 62% saturated fat; calorie-dense.',
        prepTip: 'Excellent for high-heat cooking; keeps for months.'
    },
    general: {
        Calories: 876
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 61.9,
        'Butyric Acid (C4:0)': 3200,
        'Caproic Acid (C6:0)': 1950,
        'Caprylic Acid (C8:0)': 1170,
        'Capric Acid (C10:0)': 2550,
        'Lauric Acid (C12:0)': 2970,
        'Myristic Acid (C14:0)': 10600,
        'Pentadecanoic Acid (C15:0)': 1100,
        'Palmitic Acid (C16:0)': 26800,
        'Stearic Acid (C18:0)': 11100,
        'Monounsaturated Fat': 28.7,
        'Oleic Acid (C18:1)': 22,
        'Polyunsaturated Fat': 3.7,
        'Conjugated Linoleic Acid (CLA)': 490,
        Cholesterol: 256,
        'Omega-3 Total': 0.4,
        ALA: 0.4,
        'Omega-6 Total': 2.7,
        LA: 2.7
    },
    vitamins: {
        'Vitamin A Total': 840,
        Retinol: 840,
        'Vitamin E Total': 2.8,
        'Alpha-Tocopherol': 2.8,
        'Vitamin K1': 8.6
    }
};
