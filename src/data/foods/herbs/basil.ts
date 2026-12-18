import type { SparseFoodProfile } from '../../../types/food.ts';

export const basil: SparseFoodProfile = {
    id: 'basil',
    displayName: 'Basil (Fresh)',
    aliases: ['basil', 'fresh basil', 'sweet basil', 'basilika'],
    insights: {
        family: 'Ocimum basilicum (Lamiaceae, Herb)',
        tags: ['Vitamin K', 'Manganese', 'Calcium', 'Aromatic Oils'],
        superpower: 'High in vitamin K1 (about 415 mcg), manganese, calcium and vitamin A for a very low-calorie herb.',
        nuance: 'Estragole in the essential oil is a minor concern only at extreme intakes.',
        prepTip: 'Add at the end of cooking; it bruises and blackens when chopped early.'
    },
    general: {
        Calories: 23,
        Water: 92.1
    },
    carbohydrates: {
        'Total Carbohydrates': 2.7,
        'Soluble Fiber': 0.4,
        'Insoluble Fiber': 1.2
    },
    lipids: {
        'Total Fat': 0.6
    },
    proteins_and_aminos: {
        'Total Protein': 3.2,
        Tryptophan: 0.038,
        Threonine: 0.128,
        Isoleucine: 0.128,
        Leucine: 0.224,
        Lysine: 0.202,
        Methionine: 0.058,
        Cystine: 0.058,
        Phenylalanine: 0.128,
        Tyrosine: 0.096,
        Valine: 0.176,
        Histidine: 0.08,
        Alanine: 0.192,
        Arginine: 0.288,
        'Aspartic Acid': 0.288,
        'Glutamic Acid': 0.544,
        Glycine: 0.192,
        Proline: 0.16,
        Serine: 0.16
    },
    nucleic_acids_and_purines: {
        'Total Purines': 30
    },
    vitamins: {
        'Vitamin A Total': 264,
        'Beta-Carotene': 3142,
        'Lutein & Zeaxanthin': 5650,
        'Vitamin B2 (Riboflavin)': 0.08,
        'Vitamin B6': 0.16,
        'Vitamin B9 (Folate DFE)': 68,
        'Vitamin C': 18,
        'Vitamin E Total': 0.8,
        'Vitamin K1': 414.8
    },
    minerals: {
        Calcium: 177,
        Iron: 3.2,
        Magnesium: 64,
        Phosphorus: 56,
        Potassium: 295,
        Sodium: 4,
        Zinc: 0.8,
        Copper: 0.4,
        Manganese: 1.15,
        Selenium: 0.3,
        Sulfur: 29,
        Chloride: 10
    },
    antinutrients: {
        'Phytic Acid': 100,
        'Oxalic Acid': 40,
        Tannins: 10,
        Saponins: 10
    },
    antioxidants: {
        'Total Polyphenols': 300,
        'Total Flavonoids': 15,
        Apigenin: 1
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
