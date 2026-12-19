import type { SparseFoodProfile } from '../../../types/food.ts';

export const orangeJuice: SparseFoodProfile = {
    id: 'orange_juice',
    displayName: 'Orange Juice (Fresh)',
    aliases: ['orange juice', 'apelsinjuice'],
    insights: {
        family: 'Fruit juice',
        tags: ['Vitamin C', 'Folate', 'Potassium'],
        superpower: 'A quick source of vitamin C, folate and potassium.',
        nuance: 'Has the sugar of the fruit without most of its fiber, so it raises blood sugar fast.',
        prepTip: 'Keep to one small glass, and eat the whole fruit more often.'
    },
    general: { Calories: 45, Water: 88 },
    carbohydrates: {
        'Total Carbohydrates': 10.4,
        'Total Sugars': 8.4,
        Sucrose: 3.5,
        Glucose: 2.4,
        Fructose: 2.5,
        'Soluble Fiber': 0.2
    },
    proteins_and_aminos: { 'Total Protein': 0.7 },
    vitamins: {
        'Vitamin C': 50,
        'Vitamin B9 (Folate DFE)': 30,
        'Vitamin B1 (Thiamine)': 0.09,
        'Vitamin B6': 0.04,
        'Vitamin A Total': 10
    },
    minerals: { Potassium: 200, Magnesium: 11, Phosphorus: 17, Calcium: 11, Iron: 0.2 },
    organic_acids: { 'Citric Acid': 800 },
    antioxidants: { 'Total Flavonoids': 30 }
};
