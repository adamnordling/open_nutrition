import type { SparseFoodProfile } from '../../../types/food.ts';

export const jalapeno: SparseFoodProfile = {
    id: 'jalapeno',
    displayName: 'Jalapeño Pepper (Raw)',
    aliases: ['jalapeno', 'jalapeño', 'jalapeno pepper', 'green chili', 'green chilli'],
    insights: {
        family: 'Capsicum annuum (Solanaceae, Nightshade Family)',
        tags: ['Capsaicin', 'Vitamin C', 'Vitamin B6'],
        superpower: 'A mild-to-medium chilli with high vitamin C (about 119 mg) and vitamin B6, plus capsaicin.',
        nuance: 'A nightshade; capsaicin can irritate the stomach and aggravate reflux or hemorrhoids; seeds and membranes hold most of the heat.',
        prepTip: 'Wear gloves when cutting and remove the seeds and white ribs to lower heat.'
    },
    general: { Calories: 29, Water: 91.7 },
    carbohydrates: {
        'Total Carbohydrates': 6.5,
        'Soluble Fiber': 0.7,
        'Insoluble Fiber': 2.1,
        'Total Sugars': 4.1
    },
    lipids: {
        'Total Fat': 0.4
    },
    proteins_and_aminos: {
        'Total Protein': 0.9
    },
    vitamins: {
        'Vitamin A Total': 54,
        'Beta-Carotene': 640,
        'Vitamin B3 (Niacin)': 1.2,
        'Vitamin B6': 0.45,
        'Vitamin B9 (Folate DFE)': 27,
        'Vitamin C': 118.6,
        'Vitamin K1': 18.5
    },
    minerals: {
        Calcium: 12,
        Iron: 0.25,
        Magnesium: 15,
        Phosphorus: 26,
        Potassium: 248,
        Sodium: 3
    },
    antioxidants: {
        'Total Polyphenols': 150,
        Capsaicin: 40
    },
    absorption: { 'Total Protein': 0.75, Iron: 0.08 }
};
