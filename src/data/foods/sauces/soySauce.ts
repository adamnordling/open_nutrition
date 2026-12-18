import type { SparseFoodProfile } from '../../../types/food.ts';

export const soySauce: SparseFoodProfile = {
    id: 'soy_sauce',
    displayName: 'Soy Sauce',
    aliases: ['soy sauce', 'shoyu', 'tamari', 'sojasås'],
    insights: {
        family: 'Fermented soybean and wheat sauce',
        tags: ['Fermented', 'Extremely High Sodium', 'Umami'],
        superpower: 'Fermented seasoning with intense umami from glutamate; about 5500 mg sodium per 100 g.',
        nuance: 'Very high in sodium (a tablespoon has about 900 mg), plus histamine and tyramine; contains gluten unless tamari.',
        prepTip: 'Use sparingly or choose reduced-sodium versions; tamari is gluten-free.'
    },
    general: {
        Calories: 53,
        Water: 71
    },
    carbohydrates: {
        'Total Carbohydrates': 4.9,
        'Total Sugars': 0.4
    },
    lipids: {
        'Total Fat': 0.6
    },
    proteins_and_aminos: {
        'Total Protein': 8.1,
        Tryptophan: 0.097,
        Threonine: 0.324,
        Isoleucine: 0.324,
        Leucine: 0.567,
        Lysine: 0.51,
        Methionine: 0.146,
        Cystine: 0.146,
        Phenylalanine: 0.324,
        Tyrosine: 0.243,
        Valine: 0.446,
        Histidine: 0.203,
        Alanine: 0.486,
        Arginine: 0.729,
        'Aspartic Acid': 0.729,
        'Glutamic Acid': 1.377,
        Glycine: 0.486,
        Proline: 0.405,
        Serine: 0.405
    },
    biogenic_amines: {
        Tyramine: 20,
        Histamine: 5
    },
    nucleic_acids_and_purines: {
        'Total Purines': 40
    },
    vitamins: {
        'Vitamin B3 (Niacin)': 3,
        'Vitamin B6': 0.2
    },
    minerals: {
        Calcium: 33,
        Iron: 1.4,
        Magnesium: 74,
        Phosphorus: 166,
        Potassium: 435,
        Sodium: 5493,
        Sulfur: 73,
        Chloride: 8239.5
    },
    antinutrients: {
        'Phytic Acid': 10,
        'Oxalic Acid': 5,
        Tannins: 5,
        Saponins: 5
    },
    antioxidants: {
        Isoflavones: 1
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
