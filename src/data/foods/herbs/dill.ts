import type { SparseFoodProfile } from '../../../types/food.ts';

export const dill: SparseFoodProfile = {
    id: 'dill',
    displayName: 'Dill (Fresh)',
    aliases: ['dill', 'fresh dill', 'dill weed', 'dill fresh', 'dillört'],
    insights: {
        family: 'Anethum graveolens (Apiaceae, Herb)',
        tags: ['Vitamin C', 'Manganese', 'Calcium', 'Folate'],
        superpower: 'Provides vitamin C (about 85 mg), folate, manganese, calcium and iron for a leafy herb.',
        nuance: 'Typically eaten in small quantities.',
        prepTip: 'Add at the end of cooking or use fresh over fish and potatoes.'
    },
    general: {
        Calories: 43,
        Water: 85.9
    },
    carbohydrates: {
        'Total Carbohydrates': 7,
        'Soluble Fiber': 0.5,
        'Insoluble Fiber': 1.6
    },
    lipids: {
        'Total Fat': 1.1
    },
    proteins_and_aminos: {
        'Total Protein': 3.5,
        Tryptophan: 0.042,
        Threonine: 0.14,
        Isoleucine: 0.14,
        Leucine: 0.245,
        Lysine: 0.221,
        Methionine: 0.063,
        Cystine: 0.063,
        Phenylalanine: 0.14,
        Tyrosine: 0.105,
        Valine: 0.193,
        Histidine: 0.088,
        Alanine: 0.21,
        Arginine: 0.315,
        'Aspartic Acid': 0.315,
        'Glutamic Acid': 0.595,
        Glycine: 0.21,
        Proline: 0.175,
        Serine: 0.175
    },
    nucleic_acids_and_purines: {
        'Total Purines': 30
    },
    vitamins: {
        'Vitamin A Total': 386,
        'Beta-Carotene': 4600,
        'Lutein & Zeaxanthin': 6700,
        'Vitamin B1 (Thiamine)': 0.06,
        'Vitamin B2 (Riboflavin)': 0.3,
        'Vitamin B3 (Niacin)': 1.6,
        'Vitamin B6': 0.15,
        'Vitamin B9 (Folate DFE)': 150,
        'Vitamin C': 85,
        'Vitamin E Total': 1.7
    },
    minerals: {
        Calcium: 208,
        Iron: 6.6,
        Magnesium: 55,
        Phosphorus: 66,
        Potassium: 738,
        Sodium: 61,
        Zinc: 0.9,
        Copper: 0.15,
        Manganese: 1.3,
        Sulfur: 32,
        Chloride: 91.5
    },
    antinutrients: {
        'Phytic Acid': 100,
        'Oxalic Acid': 40,
        Tannins: 10,
        Saponins: 10
    },
    antioxidants: {
        'Total Polyphenols': 250,
        'Total Flavonoids': 12,
        Quercetin: 5,
        Kaempferol: 4
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
