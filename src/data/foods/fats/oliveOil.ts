import type { SparseFoodProfile } from '../../../types/food.ts';

export const oliveOil: SparseFoodProfile = {
    id: 'olive_oil',
    displayName: 'Extra Virgin Olive Oil',
    aliases: ['olive oil', 'olivolja'],
    insights: {
        family: 'Olea europaea (cold-pressed oil)',
        tags: ['Oleic acid', 'Polyphenols', 'Vitamin E'],
        superpower:
            'The best-studied healthy fat: oleic acid plus polyphenols that protect blood lipids and lower inflammation.',
        nuance: 'Almost no omega-3. About 14 g per tablespoon, so calories add up.',
        prepTip: 'Keep it dark and cool. It handles normal frying well.'
    },
    general: { Calories: 884, Water: 0.2 },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 13.8,
        'Palmitic Acid (C16:0)': 11290,
        'Stearic Acid (C18:0)': 1953,
        'Arachidic Acid (C20:0)': 414,
        'Behenic Acid (C22:0)': 129,
        'Monounsaturated Fat': 73,
        'Oleic Acid (C18:1)': 71.3,
        'Palmitoleic Acid (C16:1)': 1.26,
        'Polyunsaturated Fat': 10.5,
        Phytosterols: 221,
        'Beta-Sitosterol': 190,
        Campesterol: 8,
        Stigmasterol: 2,
        'Omega-3 Total': 0.76,
        ALA: 0.76,
        'Omega-6 Total': 9.76,
        LA: 9.76
    },
    vitamins: {
        'Vitamin E Total': 14.4,
        'Alpha-Tocopherol': 14.4,
        'Beta-Tocopherol': 0.1,
        'Gamma-Tocopherol': 0.8,
        'Vitamin K1': 60,
        Choline: 0.3
    },
    minerals: { Calcium: 1, Iron: 0.56, Potassium: 1, Sodium: 2 },
    antioxidants: { 'Total Polyphenols': 300, 'Total Flavonoids': 2, Apigenin: 0.2, 'Ursolic Acid': 1, Lignans: 0.4 }
};
