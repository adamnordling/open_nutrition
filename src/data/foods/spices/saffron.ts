import type { SparseFoodProfile } from '../../../types/food.ts';

export const saffron: SparseFoodProfile = {
    id: 'saffron',
    displayName: 'Saffron',
    aliases: ['saffron', 'saffran'],
    insights: {
        family: 'Crocus sativus (Iridaceae, Spice)',
        tags: ['Crocin', 'Manganese', 'Vitamin C', 'Mood'],
        superpower: 'Contains crocin and safranal, studied for mood and eye health; also manganese and vitamin C.',
        nuance: 'The most expensive spice by weight; typical serving is under 0.5 g so nutrient intake is negligible.',
        prepTip: 'Steep threads in warm water or milk for 15 minutes before use.'
    },
    general: {
        Calories: 310,
        Water: 11.9
    },
    carbohydrates: {
        'Total Carbohydrates': 65.4,
        'Soluble Fiber': 1,
        'Insoluble Fiber': 2.9
    },
    lipids: {
        'Total Fat': 5.9
    },
    proteins_and_aminos: {
        'Total Protein': 11.4,
        Tryptophan: 0.137,
        Threonine: 0.456,
        Isoleucine: 0.456,
        Leucine: 0.798,
        Lysine: 0.718,
        Methionine: 0.205,
        Cystine: 0.205,
        Phenylalanine: 0.456,
        Tyrosine: 0.342,
        Valine: 0.627,
        Histidine: 0.285,
        Alanine: 0.684,
        Arginine: 1.026,
        'Aspartic Acid': 1.026,
        'Glutamic Acid': 1.938,
        Glycine: 0.684,
        Proline: 0.57,
        Serine: 0.57
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.12,
        'Vitamin B2 (Riboflavin)': 0.27,
        'Vitamin B3 (Niacin)': 1.5,
        'Vitamin B6': 1.01,
        'Vitamin B9 (Folate DFE)': 93,
        'Vitamin C': 80.8
    },
    minerals: {
        Calcium: 111,
        Iron: 11.1,
        Magnesium: 264,
        Phosphorus: 252,
        Potassium: 1724,
        Sodium: 148,
        Zinc: 1.1,
        Copper: 0.3,
        Manganese: 28.4,
        Selenium: 5.6,
        Sulfur: 103,
        Chloride: 222
    },
    antinutrients: {
        'Phytic Acid': 100,
        'Oxalic Acid': 50,
        Tannins: 20,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 700,
        'Total Flavonoids': 200,
        Kaempferol: 200
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
