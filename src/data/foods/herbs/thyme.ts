import type { SparseFoodProfile } from '../../../types/food.ts';

export const thyme: SparseFoodProfile = {
    id: 'thyme',
    displayName: 'Thyme (Fresh)',
    aliases: ['thyme', 'fresh thyme', 'timjan'],
    insights: {
        family: 'Thymus vulgaris (Lamiaceae, Herb)',
        tags: ['Vitamin C', 'Iron', 'Salicylic Acid', 'Thymol'],
        superpower: 'Dense in vitamin C (about 160 mg), iron, calcium and the antimicrobial phenol thymol.',
        nuance: 'Used in small quantities; thymol is concentrated in the essential oil.',
        prepTip: 'Add whole sprigs early in cooking and remove the woody stems.'
    },
    general: {
        Calories: 101,
        Water: 65.4
    },
    carbohydrates: {
        'Total Carbohydrates': 24.5,
        'Soluble Fiber': 3.5,
        'Insoluble Fiber': 10.5
    },
    lipids: {
        'Total Fat': 1.7
    },
    proteins_and_aminos: {
        'Total Protein': 5.6,
        Tryptophan: 0.067,
        Threonine: 0.224,
        Isoleucine: 0.224,
        Leucine: 0.392,
        Lysine: 0.353,
        Methionine: 0.101,
        Cystine: 0.101,
        Phenylalanine: 0.224,
        Tyrosine: 0.168,
        Valine: 0.308,
        Histidine: 0.14,
        Alanine: 0.336,
        Arginine: 0.504,
        'Aspartic Acid': 0.504,
        'Glutamic Acid': 0.952,
        Glycine: 0.336,
        Proline: 0.28,
        Serine: 0.28
    },
    organic_acids: {
        'Salicylic Acid': 180
    },
    nucleic_acids_and_purines: {
        'Total Purines': 50
    },
    vitamins: {
        'Vitamin A Total': 238,
        'Beta-Carotene': 2850,
        'Vitamin B6': 0.35,
        'Vitamin B9 (Folate DFE)': 45,
        'Vitamin C': 160.1,
        'Vitamin E Total': 1.7,
        'Vitamin K1': 170
    },
    minerals: {
        Calcium: 405,
        Iron: 17.5,
        Magnesium: 160,
        Phosphorus: 106,
        Potassium: 609,
        Sodium: 9,
        Zinc: 1.8,
        Copper: 0.55,
        Manganese: 1.7,
        Selenium: 3,
        Sulfur: 50,
        Chloride: 13.5
    },
    antinutrients: {
        'Phytic Acid': 200,
        'Oxalic Acid': 40,
        Tannins: 50,
        Saponins: 10
    },
    antioxidants: {
        'Total Polyphenols': 1500,
        'Total Flavonoids': 200,
        Apigenin: 5,
        Quercetin: 3
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
