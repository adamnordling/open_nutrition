import type { SparseFoodProfile } from '../../../types/food.ts';

export const coffee: SparseFoodProfile = {
    id: 'coffee',
    displayName: 'Brewed Coffee (Black)',
    aliases: ['coffee', 'brewed coffee', 'black coffee', 'filter coffee', 'kaffe', 'bryggkaffe'],
    insights: {
        family: 'Coffea arabica / canephora (roasted seed, brewed)',
        tags: ['Caffeine', 'Chlorogenic Acid', 'Polyphenols', 'Potassium'],
        superpower:
            'The largest source of polyphenols (chlorogenic acids) in many diets, with about 40 mg caffeine per 100 g plus riboflavin and potassium.',
        nuance: 'Caffeine can disturb sleep for up to 8 hours and raise blood pressure transiently; unfiltered coffee (French press, boiled) raises LDL through diterpenes.',
        prepTip: 'Filtered coffee avoids the cholesterol-raising diterpenes; stop caffeine at least 8 hours before bed.'
    },
    general: {
        Calories: 1,
        Water: 99.4,
        Caffeine: 40
    },
    lipids: {
        'Total Fat': 0.02
    },
    proteins_and_aminos: {
        'Total Protein': 0.12,
        Tryptophan: 0.001,
        Threonine: 0.005,
        Isoleucine: 0.005,
        Leucine: 0.008,
        Lysine: 0.008,
        Methionine: 0.002,
        Cystine: 0.002,
        Phenylalanine: 0.005,
        Tyrosine: 0.004,
        Valine: 0.007,
        Histidine: 0.003,
        Alanine: 0.007,
        Arginine: 0.011,
        'Aspartic Acid': 0.011,
        'Glutamic Acid': 0.02,
        Glycine: 0.007,
        Proline: 0.006,
        Serine: 0.006
    },
    vitamins: {
        'Vitamin B2 (Riboflavin)': 0.076,
        'Vitamin B3 (Niacin)': 0.191,
        'Vitamin B5 (Pantothenic Acid)': 0.254,
        'Vitamin B9 (Folate DFE)': 2,
        Choline: 2.6
    },
    minerals: {
        Calcium: 2,
        Iron: 0.01,
        Magnesium: 3,
        Phosphorus: 3,
        Potassium: 49,
        Sodium: 2,
        Zinc: 0.02,
        Copper: 0.02,
        Manganese: 0.05,
        Sulfur: 1,
        Chloride: 10
    },
    antinutrients: {
        Tannins: 30,
        'Oxalic Acid': 1
    },
    antioxidants: {
        'Total Polyphenols': 214,
        'Chlorogenic Acid': 80
    },
    contaminants: {
        Acrylamide: 0.7
    },
    absorption: {
        'Total Protein': 0.75,
        Iron: 0.02
    }
};
