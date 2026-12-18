import type { SparseFoodProfile } from '../../../types/food.ts';

export const cardamom: SparseFoodProfile = {
    id: 'cardamom',
    displayName: 'Cardamom (Ground)',
    aliases: ['cardamom', 'ground cardamom', 'kardemumma'],
    insights: {
        family: 'Elettaria cardamomum (Zingiberaceae, Spice)',
        tags: ['Manganese', 'Iron', 'Aromatic'],
        superpower: 'High in manganese (about 28 mg), iron and magnesium with a sweet, aromatic flavor.',
        nuance: 'Serving is about 1 g.',
        prepTip: 'Crush whole pods for the best flavor in coffee, baking and rice.'
    },
    general: {
        Calories: 311,
        Water: 8.3
    },
    carbohydrates: {
        'Total Carbohydrates': 68.5,
        'Soluble Fiber': 7,
        'Insoluble Fiber': 21
    },
    lipids: {
        'Total Fat': 6.7
    },
    proteins_and_aminos: {
        'Total Protein': 10.8,
        Tryptophan: 0.13,
        Threonine: 0.432,
        Isoleucine: 0.432,
        Leucine: 0.756,
        Lysine: 0.68,
        Methionine: 0.194,
        Cystine: 0.194,
        Phenylalanine: 0.432,
        Tyrosine: 0.324,
        Valine: 0.594,
        Histidine: 0.27,
        Alanine: 0.648,
        Arginine: 0.972,
        'Aspartic Acid': 0.972,
        'Glutamic Acid': 1.836,
        Glycine: 0.648,
        Proline: 0.54,
        Serine: 0.54
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B2 (Riboflavin)': 0.2,
        'Vitamin B3 (Niacin)': 1.1,
        'Vitamin B6': 0.2,
        'Vitamin C': 21
    },
    minerals: {
        Calcium: 383,
        Iron: 13.97,
        Magnesium: 229,
        Phosphorus: 178,
        Potassium: 1119,
        Sodium: 18,
        Zinc: 7.5,
        Copper: 0.4,
        Manganese: 28,
        Sulfur: 97,
        Chloride: 27
    },
    antinutrients: {
        'Phytic Acid': 100,
        'Oxalic Acid': 50,
        Tannins: 50,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 400
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
