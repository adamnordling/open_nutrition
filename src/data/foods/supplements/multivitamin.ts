import type { SparseFoodProfile } from '../../../types/food.ts';

export const multivitamin: SparseFoodProfile = {
    id: 'multivitamin',
    displayName: 'Multivitamin and Mineral (1 tablet)',
    aliases: ['multivitamin', 'multivitamin and mineral', 'multi vitamin', 'multivitamin tablet'],
    insights: {
        family: 'Supplement (Multi-nutrient)',
        tags: ['Multivitamin', 'Insurance', 'Broad'],
        superpower: 'A safety net: about a full day of most vitamins and trace minerals in one tablet.',
        nuance: 'Does not replace food; fat-soluble vitamins in it add to what you eat, so keep other high doses in check.',
        prepTip: 'One tablet is logged as 1 g. Iron is included at 14 mg; use an iron-free version if you do not need it.'
    },
    vitamins: { 'Vitamin A Total': 80000, 'Vitamin C': 8000, 'Vitamin D Total': 2500, 'Vitamin D3 (Cholecalciferol)': 2500, 'Vitamin E Total': 1200, 'Alpha-Tocopherol': 1200, 'Vitamin K1': 7500, 'Vitamin B1 (Thiamine)': 110, 'Vitamin B2 (Riboflavin)': 140, 'Vitamin B3 (Niacin)': 1600, 'Vitamin B5 (Pantothenic Acid)': 600, 'Vitamin B6': 140, 'Vitamin B7 (Biotin)': 5000, 'Vitamin B9 (Folate DFE)': 20000, 'Vitamin B12': 250 },
    minerals: { Calcium: 12000, Magnesium: 10000, Zinc: 1000, Iron: 1400, Iodine: 15000, Selenium: 5500, Copper: 100, Manganese: 200, Chromium: 4000, Molybdenum: 5000 }
};
