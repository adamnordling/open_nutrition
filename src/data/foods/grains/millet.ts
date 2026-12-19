import type { SparseFoodProfile } from '../../../types/food.ts';

export const millet: SparseFoodProfile = {
    id: 'millet',
    displayName: 'Millet (Cooked)',
    aliases: ['millet', 'pearl millet', 'hirs'],
    insights: {
        family: 'Panicum miliaceum (Poaceae, Cereal)',
        tags: ['Gluten-Free', 'Magnesium', 'Alkaline', 'Goitrogens'],
        superpower:
            'A gluten-free grain with magnesium, phosphorus and B vitamins, cooking to a fluffy, mild-tasting side.',
        nuance: 'Contains goitrogenic flavonoids that may matter with iodine deficiency or thyroid disease; phytate lowers mineral uptake.',
        prepTip: 'Toast dry before simmering for a nuttier flavor; soaking lowers phytate.'
    },
    general: {
        Calories: 119,
        Water: 71.4
    },
    carbohydrates: {
        'Total Carbohydrates': 23.7,
        'Insoluble Fiber': 1.3
    },
    lipids: {
        'Total Fat': 1,
        'Saturated Fat': 0.2,
        'Monounsaturated Fat': 0.2,
        'Oleic Acid (C18:1)': 0.18,
        'Polyunsaturated Fat': 0.5,
        'Omega-6 Total': 0.4,
        LA: 0.4
    },
    proteins_and_aminos: {
        'Total Protein': 3.5,
        Tryptophan: 0.044,
        Threonine: 0.119,
        Isoleucine: 0.147,
        Leucine: 0.28,
        Lysine: 0.105,
        Methionine: 0.07,
        Cystine: 0.07,
        Phenylalanine: 0.193,
        Tyrosine: 0.123,
        Valine: 0.193,
        Histidine: 0.077,
        Alanine: 0.14,
        Arginine: 0.175,
        'Aspartic Acid': 0.21,
        'Glutamic Acid': 1.05,
        Glycine: 0.14,
        Proline: 0.35,
        Serine: 0.175
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.1,
        'Vitamin B2 (Riboflavin)': 0.08,
        'Vitamin B3 (Niacin)': 1.3,
        'Vitamin B6': 0.08,
        'Vitamin B9 (Folate DFE)': 19
    },
    minerals: {
        Calcium: 3,
        Iron: 0.6,
        Magnesium: 44,
        Phosphorus: 100,
        Potassium: 62,
        Sodium: 2,
        Zinc: 0.9,
        Manganese: 0.27,
        Sulfur: 32,
        Chloride: 10
    },
    antinutrients: {
        'Phytic Acid': 150,
        'Oxalic Acid': 5,
        Lectins: 0.1,
        Goitrogens: 0.5,
        Tannins: 50,
        Saponins: 50,
        'Trypsin Inhibitors': 0.2
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
