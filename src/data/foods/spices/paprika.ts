import type { SparseFoodProfile } from '../../../types/food.ts';

export const paprika: SparseFoodProfile = {
    id: 'paprika',
    displayName: 'Paprika (Ground)',
    aliases: ['ground paprika', 'smoked paprika', 'paprikapulver'],
    insights: {
        family: 'Capsicum annuum (Solanaceae, Spice)',
        tags: ['Vitamin A', 'Vitamin E', 'Carotenoids', 'Salicylates'],
        superpower: 'Dried sweet peppers with high vitamin A (carotenoids such as capsanthin), vitamin E and iron.',
        nuance: 'A nightshade; high in salicylates (about 200 mg per 100 g).',
        prepTip: 'Bloom in oil briefly over low heat to release carotenoids; it burns easily.'
    },
    general: {
        Calories: 282,
        Water: 11.2
    },
    carbohydrates: {
        'Total Carbohydrates': 54,
        'Soluble Fiber': 8.7,
        'Insoluble Fiber': 26.2,
        'Total Sugars': 10.3
    },
    lipids: {
        'Total Fat': 12.9
    },
    proteins_and_aminos: {
        'Total Protein': 14.1,
        Tryptophan: 0.169,
        Threonine: 0.564,
        Isoleucine: 0.564,
        Leucine: 0.987,
        Lysine: 0.888,
        Methionine: 0.254,
        Cystine: 0.254,
        Phenylalanine: 0.564,
        Tyrosine: 0.423,
        Valine: 0.775,
        Histidine: 0.353,
        Alanine: 0.846,
        Arginine: 1.269,
        'Aspartic Acid': 1.269,
        'Glutamic Acid': 2.397,
        Glycine: 0.846,
        Proline: 0.705,
        Serine: 0.705
    },
    organic_acids: {
        'Salicylic Acid': 200
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin A Total': 2463,
        'Vitamin B1 (Thiamine)': 0.3,
        'Vitamin B2 (Riboflavin)': 1.2,
        'Vitamin B3 (Niacin)': 10.4,
        'Vitamin B6': 2.1,
        'Vitamin B9 (Folate DFE)': 49,
        'Vitamin C': 0.9,
        'Vitamin E Total': 29.1,
        'Vitamin K1': 80.3
    },
    minerals: {
        Calcium: 229,
        Iron: 21.1,
        Magnesium: 178,
        Phosphorus: 314,
        Potassium: 2280,
        Sodium: 68,
        Zinc: 4.3,
        Copper: 0.8,
        Manganese: 1.6,
        Selenium: 6.3,
        Sulfur: 127,
        Chloride: 102
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 50,
        Tannins: 20,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 500,
        'Total Flavonoids': 50,
        Capsaicin: 1
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
