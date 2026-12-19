import type { SparseFoodProfile } from '../../../types/food.ts';

export const nutritionalYeast: SparseFoodProfile = {
    id: 'nutritional_yeast',
    displayName: 'Nutritional Yeast (Fortified)',
    aliases: ['nutritional yeast', 'nooch', 'yeast flakes', 'näringsjäst', 'naringsjast'],
    insights: {
        family: 'Deactivated Saccharomyces cerevisiae',
        tags: ['Vitamin B12', 'B-Vitamins', 'Plant Protein', 'Beta-Glucan'],
        superpower:
            'Deactivated yeast flakes rich in B vitamins and protein; fortified versions supply B12, making them a common vegan B12 source.',
        nuance: 'B vitamin and B12 content depends entirely on fortification and brand (check the label); unfortified yeast contains no B12. High in purines.',
        prepTip: 'Sprinkle on food at the end for a cheesy flavor; store dry and dark.'
    },
    general: {
        Calories: 360,
        Water: 5
    },
    carbohydrates: {
        'Total Carbohydrates': 36,
        'Soluble Fiber': 4,
        'Beta-Glucan': 4,
        'Insoluble Fiber': 18,
        'Total Sugars': 1
    },
    lipids: {
        'Total Fat': 4,
        'Saturated Fat': 0.6,
        'Monounsaturated Fat': 0.5,
        'Oleic Acid (C18:1)': 0.45,
        'Polyunsaturated Fat': 1.5,
        'Omega-6 Total': 1.4,
        LA: 1.4
    },
    proteins_and_aminos: {
        'Total Protein': 50,
        Tryptophan: 0.65,
        Threonine: 2.5,
        Isoleucine: 2.5,
        Leucine: 4,
        Lysine: 3.75,
        Methionine: 0.75,
        Cystine: 0.5,
        Phenylalanine: 2.25,
        Tyrosine: 2,
        Valine: 2.75,
        Histidine: 1.25,
        Alanine: 3,
        Arginine: 2.25,
        'Aspartic Acid': 4.5,
        'Glutamic Acid': 6,
        Glycine: 2,
        Proline: 2,
        Serine: 2.5
    },
    nucleic_acids_and_purines: {
        'Total Purines': 1800
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 40,
        'Vitamin B2 (Riboflavin)': 40,
        'Vitamin B3 (Niacin)': 300,
        'Vitamin B6': 40,
        'Vitamin B9 (Folate DFE)': 1500,
        'Vitamin B12': 50,
        Choline: 70
    },
    minerals: {
        Calcium: 50,
        Iron: 3,
        Magnesium: 140,
        Phosphorus: 1100,
        Potassium: 1900,
        Sodium: 50,
        Zinc: 9,
        Selenium: 15,
        Sulfur: 450,
        Chloride: 75
    },
    cellular_bioactives: {
        Inositol: 200
    },
    antinutrients: {
        'Phytic Acid': 100,
        'Oxalic Acid': 5,
        Tannins: 5,
        Saponins: 5
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.1,
        Zinc: 0.3,
        'Vitamin B12': 0.5
    }
};
