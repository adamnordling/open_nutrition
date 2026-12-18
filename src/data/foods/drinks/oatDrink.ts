import type { SparseFoodProfile } from '../../../types/food.ts';

export const oatDrink: SparseFoodProfile = {
    id: 'oat_drink',
    displayName: 'Oat Drink (Fortified)',
    aliases: ['oat drink', 'oat milk', 'havredryck', 'havremjölk'],
    insights: {
        family: 'Plant milk',
        tags: ['Fortified', 'Calcium', 'B12', 'Vegan'],
        superpower: 'A fortified plant milk that brings calcium, vitamin D, B12 and iodine to a vegan day.',
        nuance: 'Low in protein, and the starch is quickly digested; check that the carton says fortified.',
        prepTip: 'Shake before pouring, since the added minerals settle.'
    },
    general: { Calories: 45, Water: 90 },
    carbohydrates: { 'Total Carbohydrates': 6.5, 'Total Sugars': 3.5, 'Soluble Fiber': 0.4 },
    lipids: { 'Total Fat': 1.5, 'Saturated Fat': 0.2 },
    proteins_and_aminos: { 'Total Protein': 0.4 },
    vitamins: { 'Vitamin D Total': 0.75, 'Vitamin B12': 0.38, 'Vitamin B2 (Riboflavin)': 0.21 },
    minerals: { Calcium: 120, Iodine: 22, Sodium: 40, Phosphorus: 30 }
};
