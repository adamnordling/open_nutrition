import type { SparseFoodProfile } from '../../../types/food.ts';

export const curryPowder: SparseFoodProfile = {
    id: 'curry_powder',
    displayName: 'Curry Powder',
    aliases: ['curry powder', 'curry', 'currypulver'],
    insights: {
        family: 'Mixed spice blend (turmeric, coriander, cumin, fenugreek)',
        tags: ['Curcumin', 'Iron', 'Manganese', 'Salicylates'],
        superpower:
            'A blend containing turmeric, so it supplies curcumin (about 500 mg per 100 g) along with iron, calcium and manganese.',
        nuance: 'Content varies by blend; may contain lead in poorly sourced products; high in salicylates (about 200 mg).',
        prepTip: 'Bloom in oil to unlock flavor; add black pepper and fat for curcumin absorption.'
    },
    general: {
        Calories: 325,
        Water: 8.8
    },
    carbohydrates: {
        'Total Carbohydrates': 55.8,
        'Soluble Fiber': 13.3,
        'Insoluble Fiber': 39.9
    },
    lipids: {
        'Total Fat': 14
    },
    proteins_and_aminos: {
        'Total Protein': 14.3,
        Tryptophan: 0.172,
        Threonine: 0.572,
        Isoleucine: 0.572,
        Leucine: 1.001,
        Lysine: 0.901,
        Methionine: 0.257,
        Cystine: 0.257,
        Phenylalanine: 0.572,
        Tyrosine: 0.429,
        Valine: 0.787,
        Histidine: 0.358,
        Alanine: 0.858,
        Arginine: 1.287,
        'Aspartic Acid': 1.287,
        'Glutamic Acid': 2.431,
        Glycine: 0.858,
        Proline: 0.715,
        Serine: 0.715
    },
    organic_acids: {
        'Salicylic Acid': 200
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.2,
        'Vitamin B2 (Riboflavin)': 0.3,
        'Vitamin B3 (Niacin)': 3.5,
        'Vitamin B6': 0.1,
        'Vitamin B9 (Folate DFE)': 52,
        'Vitamin C': 0.7,
        'Vitamin E Total': 25.3,
        'Vitamin K1': 99.8
    },
    minerals: {
        Calcium: 478,
        Iron: 19.1,
        Magnesium: 255,
        Phosphorus: 367,
        Potassium: 1543,
        Sodium: 52,
        Zinc: 4.1,
        Copper: 1.2,
        Manganese: 16.8,
        Selenium: 3.2,
        Sulfur: 129,
        Chloride: 78
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 200,
        Tannins: 50,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 1500,
        Curcumin: 500,
        'Total Flavonoids': 50
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
