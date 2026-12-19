import type { SparseFoodProfile } from '../../../types/food.ts';

export const garlicPowder: SparseFoodProfile = {
    id: 'garlic_powder',
    displayName: 'Garlic Powder',
    aliases: ['garlic powder', 'dried garlic', 'garlic granules', 'vitlökspulver'],
    insights: {
        family: 'Allium sativum (dehydrated)',
        tags: ['Allicin Precursors', 'Manganese', 'Concentrated', 'High FODMAP'],
        superpower:
            'Concentrated garlic with alliin that forms allicin when moistened; high manganese, vitamin B6 and selenium.',
        nuance: 'Very high in fructans; lower allicin yield than crushed fresh garlic.',
        prepTip: 'Add water or cook with moisture to activate; fresh garlic is stronger.'
    },
    general: {
        Calories: 331,
        Water: 6.5
    },
    carbohydrates: {
        'Total Carbohydrates': 72.7,
        'Soluble Fiber': 2.3,
        'Insoluble Fiber': 6.8,
        'Total Sugars': 2.4
    },
    lipids: {
        'Total Fat': 0.7
    },
    proteins_and_aminos: {
        'Total Protein': 16.6,
        Tryptophan: 0.199,
        Threonine: 0.664,
        Isoleucine: 0.664,
        Leucine: 1.162,
        Lysine: 1.046,
        Methionine: 0.299,
        Cystine: 0.299,
        Phenylalanine: 0.664,
        Tyrosine: 0.498,
        Valine: 0.913,
        Histidine: 0.415,
        Alanine: 0.996,
        Arginine: 1.494,
        'Aspartic Acid': 1.494,
        'Glutamic Acid': 2.822,
        Glycine: 0.996,
        Proline: 0.83,
        Serine: 0.83
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.4,
        'Vitamin B2 (Riboflavin)': 0.14,
        'Vitamin B3 (Niacin)': 0.7,
        'Vitamin B6': 1.65,
        'Vitamin B9 (Folate DFE)': 124,
        'Vitamin C': 1.2
    },
    minerals: {
        Calcium: 79,
        Iron: 5.65,
        Magnesium: 77,
        Phosphorus: 414,
        Potassium: 1193,
        Sodium: 60,
        Zinc: 2.99,
        Copper: 0.5,
        Manganese: 0.8,
        Selenium: 23.8,
        Sulfur: 149,
        Chloride: 90
    },
    antinutrients: {
        'Phytic Acid': 200,
        'Oxalic Acid': 40,
        Tannins: 50,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 300,
        Allicin: 100
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
