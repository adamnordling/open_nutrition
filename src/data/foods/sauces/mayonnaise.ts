import type { SparseFoodProfile } from '../../../types/food.ts';

export const mayonnaise: SparseFoodProfile = {
    id: 'mayonnaise',
    displayName: 'Mayonnaise',
    aliases: ['mayonnaise', 'mayo', 'majonnäs', 'majonnas'],
    insights: {
        family: 'Egg-and-oil emulsion',
        tags: ['High Fat', 'Vitamin K', 'Omega-6'],
        superpower:
            'Mostly vegetable oil (about 75% fat), so it supplies vitamin K1 and vitamin E from the oil, with some choline from egg yolk.',
        nuance: 'Very calorie-dense (680 kcal per 100 g) and high in omega-6 linoleic acid.',
        prepTip: 'A tablespoon is about 100 kcal; use as a flavoring.'
    },
    general: {
        Calories: 680,
        Water: 15
    },
    carbohydrates: {
        'Total Carbohydrates': 0.6,
        'Total Sugars': 0.6
    },
    lipids: {
        'Total Fat': 74.9,
        'Saturated Fat': 11.2,
        'Monounsaturated Fat': 17,
        'Oleic Acid (C18:1)': 15.3,
        'Polyunsaturated Fat': 40,
        'Omega-3 Total': 4,
        ALA: 4,
        'Omega-6 Total': 35,
        LA: 35,
        Cholesterol: 42
    },
    proteins_and_aminos: {
        'Total Protein': 1,
        Tryptophan: 0.012,
        Threonine: 0.04,
        Isoleucine: 0.04,
        Leucine: 0.07,
        Lysine: 0.063,
        Methionine: 0.018,
        Cystine: 0.018,
        Phenylalanine: 0.04,
        Tyrosine: 0.03,
        Valine: 0.055,
        Histidine: 0.025,
        Alanine: 0.06,
        Arginine: 0.09,
        'Aspartic Acid': 0.09,
        'Glutamic Acid': 0.17,
        Glycine: 0.06,
        Proline: 0.05,
        Serine: 0.05
    },
    organic_acids: {
        'Acetic Acid': 300
    },
    nucleic_acids_and_purines: {
        'Total Purines': 5
    },
    vitamins: {
        'Vitamin E Total': 5,
        'Alpha-Tocopherol': 5,
        'Vitamin K1': 150,
        Choline: 20
    },
    minerals: {
        Calcium: 8,
        Iron: 0.3,
        Magnesium: 2,
        Phosphorus: 27,
        Potassium: 20,
        Sodium: 635,
        Sulfur: 9,
        Chloride: 952.5
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
