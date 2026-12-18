import type { SparseFoodProfile } from '../../../types/food.ts';

export const capers: SparseFoodProfile = {
    id: 'capers',
    displayName: 'Capers (Pickled)',
    aliases: ['capers', 'caper', 'kapris'],
    insights: {
        family: 'Capparis spinosa (flower buds, brined)',
        tags: ['Quercetin', 'Kaempferol', 'High Sodium', 'Fermented'],
        superpower: 'One of the richest foods in quercetin (about 234 mg) and kaempferol (about 260 mg) per 100 g.',
        nuance: 'Extremely salty from brining (about 2350 mg sodium per 100 g), though a serving is only a teaspoon or two.',
        prepTip: 'Rinse briefly to cut the salt; add at the end of cooking.'
    },
    general: {
        Calories: 23,
        Water: 84
    },
    carbohydrates: {
        'Total Carbohydrates': 4.9,
        'Soluble Fiber': 0.8,
        'Insoluble Fiber': 2.4,
        'Total Sugars': 0.4
    },
    lipids: {
        'Total Fat': 0.9
    },
    proteins_and_aminos: {
        'Total Protein': 2.4,
        Tryptophan: 0.029,
        Threonine: 0.096,
        Isoleucine: 0.096,
        Leucine: 0.168,
        Lysine: 0.151,
        Methionine: 0.043,
        Cystine: 0.043,
        Phenylalanine: 0.096,
        Tyrosine: 0.072,
        Valine: 0.132,
        Histidine: 0.06,
        Alanine: 0.144,
        Arginine: 0.216,
        'Aspartic Acid': 0.216,
        'Glutamic Acid': 0.408,
        Glycine: 0.144,
        Proline: 0.12,
        Serine: 0.12
    },
    organic_acids: {
        'Acetic Acid': 600
    },
    nucleic_acids_and_purines: {
        'Total Purines': 40
    },
    vitamins: {
        'Vitamin A Total': 138,
        'Vitamin B2 (Riboflavin)': 0.14,
        'Vitamin B3 (Niacin)': 0.65,
        'Vitamin B6': 0.02,
        'Vitamin B9 (Folate DFE)': 23,
        'Vitamin C': 4.3,
        'Vitamin E Total': 0.88,
        'Vitamin K1': 24.6
    },
    minerals: {
        Calcium: 40,
        Iron: 1.7,
        Magnesium: 33,
        Phosphorus: 10,
        Potassium: 40,
        Sodium: 2348,
        Zinc: 0.32,
        Copper: 0.37,
        Manganese: 0.08,
        Sulfur: 22,
        Chloride: 3522
    },
    antinutrients: {
        'Phytic Acid': 30,
        'Oxalic Acid': 20,
        Tannins: 10,
        Saponins: 10
    },
    antioxidants: {
        'Total Polyphenols': 600,
        'Total Flavonoids': 500,
        Quercetin: 234,
        Kaempferol: 260
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
