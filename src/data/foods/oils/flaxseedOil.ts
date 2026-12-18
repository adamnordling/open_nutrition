import type { SparseFoodProfile } from '../../../types/food.ts';

export const flaxseedOil: SparseFoodProfile = {
    id: 'flaxseed_oil',
    displayName: 'Flaxseed (Linseed) Oil',
    aliases: ['flaxseed oil', 'linseed oil', 'flax oil', 'linfröolja', 'linolja'],
    insights: {
        family: 'Linum usitatissimum (seed oil)',
        tags: ['ALA Omega-3', 'Gamma-Tocopherol', 'Cold Use Only'],
        superpower: 'The richest plant source of ALA omega-3 (about 53%).',
        nuance: 'Oxidizes quickly: never heat it. Conversion of ALA to EPA and DHA is limited.',
        prepTip: 'Keep refrigerated in a dark bottle and add to cold foods; use within weeks of opening.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 9.4,
        'Palmitic Acid (C16:0)': 5000,
        'Stearic Acid (C18:0)': 4000,
        'Monounsaturated Fat': 20.2,
        'Oleic Acid (C18:1)': 19.5,
        'Polyunsaturated Fat': 66,
        'Omega-3 Total': 53.4,
        ALA: 53.4,
        'Omega-6 Total': 12.7,
        LA: 12.7
    },
    vitamins: {
        'Vitamin E Total': 45,
        'Gamma-Tocopherol': 45
    }
};
