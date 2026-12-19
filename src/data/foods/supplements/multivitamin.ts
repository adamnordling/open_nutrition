import type { SparseFoodProfile } from '../../../types/food.ts';

export const multivitamin: SparseFoodProfile = {
    id: 'multivitamin',
    displayName: 'Multivitamin and Mineral (1 tablet)',
    aliases: ['multivitamin', 'multivitamin and mineral', 'multi vitamin', 'multivitamin tablet'],
    insights: {
        family: 'Supplement (Multi-nutrient)',
        tags: ['Multivitamin', 'Insurance', 'Broad'],
        superpower:
            'A daily safety net: about a full day of most vitamins and trace minerals in one tablet, without iron.',
        nuance: 'Does not replace food; fat-soluble vitamins in it add to what you eat, so keep other high doses in check.',
        prepTip:
            'One tablet is logged as 1 g. Contains no iron; calcium and magnesium are low, so food still has to supply those.'
    },
    vitamins: {
        'Vitamin A Total': 90000,
        Retinol: 90000,
        'Vitamin D Total': 1000,
        'Vitamin D3 (Cholecalciferol)': 1000,
        'Vitamin E Total': 1000,
        'Alpha-Tocopherol': 1000,
        'Vitamin K1': 7500,
        'Vitamin C': 7500,
        'Vitamin B1 (Thiamine)': 140,
        'Vitamin B2 (Riboflavin)': 160,
        'Vitamin B3 (Niacin)': 1900,
        'Vitamin B5 (Pantothenic Acid)': 600,
        'Vitamin B6': 160,
        'Vitamin B7 (Biotin)': 5000,
        'Vitamin B9 (Folate DFE)': 30000,
        'Vitamin B12': 200
    },
    minerals: {
        Calcium: 20000,
        Magnesium: 5630,
        Zinc: 900,
        Copper: 90,
        Manganese: 200,
        Selenium: 6000,
        Chromium: 4000,
        Molybdenum: 5000,
        Iodine: 15000
    }
};
