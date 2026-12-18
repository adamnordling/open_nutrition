import type { SparseFoodProfile } from '../../../types/food.ts';

export const cinnamon: SparseFoodProfile = {
    id: 'cinnamon',
    displayName: 'Cinnamon (Ground)',
    aliases: ['cinnamon', 'ground cinnamon', 'cassia', 'kanel'],
    insights: {
        family: 'Cinnamomum spp. (Lauraceae, Spice)',
        tags: ['Manganese', 'Calcium', 'Polyphenols', 'Coumarin'],
        superpower: 'A manganese- and calcium-rich spice with proanthocyanidin polyphenols.',
        nuance: 'Cassia cinnamon contains coumarin, which can harm the liver in high daily doses; Ceylon cinnamon has far less.',
        prepTip: 'Use Ceylon cinnamon if you take more than 1 teaspoon daily.'
    },
    general: {
        Calories: 247,
        Water: 10.6
    },
    carbohydrates: {
        'Total Carbohydrates': 80.6,
        'Soluble Fiber': 13.3,
        'Insoluble Fiber': 39.8,
        'Total Sugars': 2.2
    },
    lipids: {
        'Total Fat': 1.2
    },
    proteins_and_aminos: {
        'Total Protein': 4,
        Tryptophan: 0.048,
        Threonine: 0.16,
        Isoleucine: 0.16,
        Leucine: 0.28,
        Lysine: 0.252,
        Methionine: 0.072,
        Cystine: 0.072,
        Phenylalanine: 0.16,
        Tyrosine: 0.12,
        Valine: 0.22,
        Histidine: 0.1,
        Alanine: 0.24,
        Arginine: 0.36,
        'Aspartic Acid': 0.36,
        'Glutamic Acid': 0.68,
        Glycine: 0.24,
        Proline: 0.2,
        Serine: 0.2
    },
    nucleic_acids_and_purines: {
        'Total Purines': 50
    },
    vitamins: {
        'Vitamin A Total': 15,
        'Vitamin B3 (Niacin)': 1.3,
        'Vitamin C': 3.8,
        'Vitamin E Total': 2.3,
        'Vitamin K1': 31.2
    },
    minerals: {
        Calcium: 1002,
        Iron: 8.3,
        Magnesium: 60,
        Phosphorus: 64,
        Potassium: 431,
        Sodium: 10,
        Zinc: 1.8,
        Copper: 0.3,
        Manganese: 17.5,
        Selenium: 3.1,
        Sulfur: 36,
        Chloride: 15
    },
    antinutrients: {
        'Phytic Acid': 100,
        'Oxalic Acid': 300,
        Tannins: 500,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 2500,
        'Total Flavonoids': 100
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
