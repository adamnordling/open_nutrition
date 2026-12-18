import type { SparseFoodProfile } from '../../../types/food.ts';

export const palmKernelOil: SparseFoodProfile = {
    id: 'palm_kernel_oil',
    displayName: 'Palm Kernel Oil',
    aliases: ['palm kernel oil', 'palmkärnolja'],
    insights: {
        family: 'Elaeis guineensis (kernel oil)',
        tags: ['Lauric Acid', 'Saturated Fat', 'Shelf-Stable'],
        superpower: 'Rich in lauric acid (about 48%), similar in profile to coconut oil.',
        nuance: 'About 82% saturated fat; used mostly in processed foods and confectionery.',
        prepTip: 'Not typically used directly; read labels on processed foods.'
    },
    general: {
        Calories: 884
    },
    lipids: {
        'Total Fat': 100,
        'Saturated Fat': 81.5,
        'Caprylic Acid (C8:0)': 3300,
        'Capric Acid (C10:0)': 3400,
        'Lauric Acid (C12:0)': 47800,
        'Myristic Acid (C14:0)': 16300,
        'Palmitic Acid (C16:0)': 8800,
        'Stearic Acid (C18:0)': 2400,
        'Monounsaturated Fat': 11.4,
        'Oleic Acid (C18:1)': 11.4,
        'Polyunsaturated Fat': 1.6,
        'Omega-6 Total': 1.6,
        LA: 1.6
    },
    vitamins: {
        'Vitamin E Total': 3.8,
        'Alpha-Tocopherol': 3.8,
        'Vitamin K1': 5.5
    }
};
