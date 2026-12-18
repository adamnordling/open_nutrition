import type { SparseFoodProfile } from '../../../types/food.ts';

export const whiteWine: SparseFoodProfile = {
    id: 'white_wine',
    displayName: 'White Wine (12%)',
    aliases: ['white wine', 'vitt vin', 'vitvin'],
    insights: {
        family: 'Fermented grape beverage',
        tags: ['Alcohol', 'Sulphites'],
        superpower: 'Fewer polyphenols than red, with a little potassium.',
        nuance: 'Alcohol raises cancer and liver risk; sulphites trigger some asthmatics.',
        prepTip: 'Count it as alcohol: 150 ml is about 1.4 standard drinks.'
    },
    general: { Calories: 82, Water: 87, Alcohol: 9.5 },
    carbohydrates: { 'Total Carbohydrates': 2.6, 'Total Sugars': 1 },
    proteins_and_aminos: { 'Total Protein': 0.1 },
    minerals: { Potassium: 71, Magnesium: 10, Phosphorus: 18, Calcium: 9, Iron: 0.3, Sodium: 5 },
    organic_acids: { 'Malic Acid': 150, 'Acetic Acid': 30 },
    biogenic_amines: { Histamine: 0.05 },
    antioxidants: { 'Total Polyphenols': 20 }
};
