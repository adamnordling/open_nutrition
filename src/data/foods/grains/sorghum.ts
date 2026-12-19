import type { SparseFoodProfile } from '../../../types/food.ts';

export const sorghum: SparseFoodProfile = {
    id: 'sorghum',
    displayName: 'Sorghum (Whole Grain, Dry)',
    aliases: ['sorghum', 'milo', 'durra'],
    insights: {
        family: 'Sorghum bicolor (Poaceae, Cereal)',
        tags: ['Gluten-Free', 'Tannins', 'Magnesium', 'Slow Starch'],
        superpower:
            'A gluten-free whole grain with magnesium, iron, B vitamins and a slowly digested starch; dark varieties carry large polyphenol loads.',
        nuance: 'Tannin-rich varieties reduce iron and protein absorption.',
        prepTip: 'Simmer 50–60 minutes, or pop like popcorn.'
    },
    general: {
        Calories: 329,
        Water: 9.2
    },
    carbohydrates: {
        'Total Carbohydrates': 72.1,
        'Soluble Fiber': 1,
        'Insoluble Fiber': 5.3
    },
    lipids: {
        'Total Fat': 3.3,
        'Saturated Fat': 0.5
    },
    proteins_and_aminos: {
        'Total Protein': 11.3,
        Tryptophan: 0.141,
        Threonine: 0.384,
        Isoleucine: 0.475,
        Leucine: 0.904,
        Lysine: 0.339,
        Methionine: 0.226,
        Cystine: 0.226,
        Phenylalanine: 0.622,
        Tyrosine: 0.396,
        Valine: 0.622,
        Histidine: 0.249,
        Alanine: 0.452,
        Arginine: 0.565,
        'Aspartic Acid': 0.678,
        'Glutamic Acid': 3.39,
        Glycine: 0.452,
        Proline: 1.13,
        Serine: 0.565
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.33,
        'Vitamin B2 (Riboflavin)': 0.15,
        'Vitamin B3 (Niacin)': 2.9,
        'Vitamin B5 (Pantothenic Acid)': 0.37,
        'Vitamin B9 (Folate DFE)': 20
    },
    minerals: {
        Calcium: 13,
        Iron: 3.4,
        Magnesium: 165,
        Phosphorus: 289,
        Potassium: 363,
        Sodium: 6,
        Zinc: 1.7,
        Selenium: 12.2,
        Sulfur: 102,
        Chloride: 10
    },
    antinutrients: {
        'Phytic Acid': 700,
        'Oxalic Acid': 10,
        Lectins: 0.2,
        Tannins: 1000,
        Saponins: 50,
        'Trypsin Inhibitors': 0.3
    },
    antioxidants: {
        'Total Polyphenols': 600,
        'Total Flavonoids': 50
    },
    absorption: {
        'Total Protein': 0.7,
        Iron: 0.03,
        Zinc: 0.15
    }
};
