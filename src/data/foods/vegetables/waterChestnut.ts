import type { SparseFoodProfile } from '../../../types/food.ts';

export const waterChestnut: SparseFoodProfile = {
    id: 'water_chestnut',
    displayName: 'Water Chestnut (Raw)',
    aliases: ['water chestnut', 'water chestnuts', 'vattenkastanj', 'vattenkastanjer'],
    insights: {
        family: 'Eleocharis dulcis (Cyperaceae, Corm)',
        tags: ['Crunchy', 'Potassium', 'Low Fat'],
        superpower: 'Stays crisp when cooked and supplies potassium and manganese with almost no fat.',
        nuance: 'Eat cooked or blanched; raw corms from the wild can carry parasites.',
        prepTip: 'Canned or frozen versions are pre-blanched and ready for stir-fries.'
    },
    general: { Calories: 97, Water: 73.5 },
    carbohydrates: { 'Total Carbohydrates': 23.9, 'Insoluble Fiber': 2.2, 'Soluble Fiber': 0.8, 'Total Sugars': 4.8 },
    lipids: { 'Total Fat': 0.1, 'Saturated Fat': 0.03 },
    proteins_and_aminos: { 'Total Protein': 1.4 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.14,
        'Vitamin B2 (Riboflavin)': 0.2,
        'Vitamin B3 (Niacin)': 1,
        'Vitamin B6': 0.33,
        'Vitamin B9 (Folate DFE)': 16,
        'Vitamin C': 4
    },
    minerals: {
        Calcium: 11,
        Iron: 0.06,
        Magnesium: 22,
        Phosphorus: 63,
        Potassium: 584,
        Sodium: 14,
        Zinc: 0.38,
        Copper: 0.33,
        Manganese: 0.33,
        Selenium: 0.7
    },
    absorption: { Iron: 0.05 }
};
