import type { SparseFoodProfile } from '../../../types/food.ts';

export const redWine: SparseFoodProfile = {
    id: 'red_wine',
    displayName: 'Red Wine (12.5%)',
    aliases: ['red wine', 'wine', 'rödvin'],
    insights: {
        family: 'Fermented grape beverage',
        tags: ['Alcohol', 'Resveratrol', 'Polyphenols'],
        superpower: 'Rich in grape polyphenols such as resveratrol and anthocyanins.',
        nuance: 'The alcohol outweighs the polyphenols; any intake adds cancer risk, and tannins and histamine trigger some people.',
        prepTip: 'The same polyphenols come from grapes and berries without the alcohol.'
    },
    general: { Calories: 85, Water: 86, Alcohol: 9.9 },
    carbohydrates: { 'Total Carbohydrates': 2.6, 'Total Sugars': 0.6 },
    proteins_and_aminos: { 'Total Protein': 0.1 },
    vitamins: { 'Vitamin B2 (Riboflavin)': 0.03, 'Vitamin B6': 0.06 },
    minerals: {
        Potassium: 127,
        Magnesium: 12,
        Phosphorus: 23,
        Calcium: 8,
        Iron: 0.5,
        Manganese: 0.2,
        Sodium: 4,
        Zinc: 0.1
    },
    organic_acids: { 'Malic Acid': 100, 'Lactic Acid': 150, 'Acetic Acid': 40 },
    biogenic_amines: { Histamine: 0.15, Tyramine: 0.1 },
    antioxidants: {
        'Total Polyphenols': 190,
        'Total Flavonoids': 70,
        Anthocyanins: 20,
        Resveratrol: 0.3,
        Quercetin: 0.8
    }
};
