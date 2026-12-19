import type { SparseFoodProfile } from '../../../types/food.ts';

export const beer: SparseFoodProfile = {
    id: 'beer',
    displayName: 'Beer (Lager, 4.5%)',
    aliases: ['beer', 'pilsner', 'folköl', 'starköl'],
    insights: {
        family: 'Fermented grain beverage',
        tags: ['Alcohol', 'Fermented', 'Silicon'],
        superpower: 'Provides silicon, B vitamins and some polyphenols, but alcohol outweighs these.',
        nuance: 'Alcohol is a toxin with no safe intake for cancer risk; beer also carries purines that raise uric acid.',
        prepTip: 'Count it as alcohol first: 330 ml is about 1.2 standard drinks.'
    },
    general: { Calories: 43, Water: 92.5, Alcohol: 3.5 },
    carbohydrates: { 'Total Carbohydrates': 3.6, 'Total Sugars': 0.1 },
    proteins_and_aminos: { 'Total Protein': 0.5 },
    vitamins: {
        'Vitamin B2 (Riboflavin)': 0.03,
        'Vitamin B3 (Niacin)': 0.5,
        'Vitamin B6': 0.05,
        'Vitamin B9 (Folate DFE)': 6
    },
    minerals: { Magnesium: 6, Phosphorus: 14, Potassium: 27, Sodium: 4, Calcium: 4, Selenium: 0.6, Silicon: 3 },
    nucleic_acids_and_purines: { 'Total Purines': 8 },
    biogenic_amines: { Histamine: 0.03, Tyramine: 0.05 },
    antioxidants: { 'Total Polyphenols': 40 }
};
