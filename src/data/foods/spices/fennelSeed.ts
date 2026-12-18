import type { SparseFoodProfile } from '../../../types/food.ts';

export const fennelSeed: SparseFoodProfile = {
    id: 'fennel_seed',
    displayName: 'Fennel Seed',
    aliases: ['fennel seed', 'fennel seeds', 'fänkålsfrön'],
    insights: {
        family: 'Foeniculum vulgare (Apiaceae, Spice)',
        tags: ['Calcium', 'Fiber', 'Anethole', 'Digestion'],
        superpower: 'High in fiber, calcium, iron and the carminative anethole, traditionally chewed after meals.',
        nuance: 'Contains estragole at high intakes; typical serving is under 2 g.',
        prepTip: 'Chew a few seeds after meals or toast and crush for flavor.'
    },
    general: {
        Calories: 345,
        Water: 8.8
    },
    carbohydrates: {
        'Total Carbohydrates': 52.3,
        'Soluble Fiber': 9.9,
        'Insoluble Fiber': 29.8
    },
    lipids: {
        'Total Fat': 14.9
    },
    proteins_and_aminos: {
        'Total Protein': 15.8,
        Tryptophan: 0.19,
        Threonine: 0.632,
        Isoleucine: 0.632,
        Leucine: 1.106,
        Lysine: 0.995,
        Methionine: 0.284,
        Cystine: 0.284,
        Phenylalanine: 0.632,
        Tyrosine: 0.474,
        Valine: 0.869,
        Histidine: 0.395,
        Alanine: 0.948,
        Arginine: 1.422,
        'Aspartic Acid': 1.422,
        'Glutamic Acid': 2.686,
        Glycine: 0.948,
        Proline: 0.79,
        Serine: 0.79
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.4,
        'Vitamin B2 (Riboflavin)': 0.35,
        'Vitamin B3 (Niacin)': 6,
        'Vitamin B6': 0.5,
        'Vitamin C': 21
    },
    minerals: {
        Calcium: 1196,
        Iron: 18.5,
        Magnesium: 385,
        Phosphorus: 487,
        Potassium: 1694,
        Sodium: 88,
        Zinc: 3.7,
        Copper: 1.1,
        Manganese: 6.5,
        Selenium: 5,
        Sulfur: 142,
        Chloride: 132
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 50,
        Tannins: 50,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 600,
        'Total Flavonoids': 50
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
