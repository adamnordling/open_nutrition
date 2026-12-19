import type { SparseFoodProfile } from '../../../types/food.ts';

export const oreganoDried: SparseFoodProfile = {
    id: 'oregano_dried',
    displayName: 'Oregano (Dried)',
    aliases: ['oregano', 'dried oregano', 'oregano dried'],
    insights: {
        family: 'Origanum vulgare (Lamiaceae, Dried herb)',
        tags: ['Polyphenols', 'Calcium', 'Iron', 'Vitamin K'],
        superpower:
            'Among the highest antioxidant herbs, with carvacrol and rosmarinic acid, plus iron, calcium and vitamin K1.',
        nuance: 'Serving is under 1 g; high concentration comes from dehydration.',
        prepTip: 'Rub between fingers to release oils; add toward the end of cooking.'
    },
    general: {
        Calories: 265,
        Water: 7.2
    },
    carbohydrates: {
        'Total Carbohydrates': 68.9,
        'Soluble Fiber': 10.6,
        'Insoluble Fiber': 31.9
    },
    lipids: {
        'Total Fat': 4.3
    },
    proteins_and_aminos: {
        'Total Protein': 9,
        Tryptophan: 0.108,
        Threonine: 0.36,
        Isoleucine: 0.36,
        Leucine: 0.63,
        Lysine: 0.567,
        Methionine: 0.162,
        Cystine: 0.162,
        Phenylalanine: 0.36,
        Tyrosine: 0.27,
        Valine: 0.495,
        Histidine: 0.225,
        Alanine: 0.54,
        Arginine: 0.81,
        'Aspartic Acid': 0.81,
        'Glutamic Acid': 1.53,
        Glycine: 0.54,
        Proline: 0.45,
        Serine: 0.45
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin A Total': 85,
        'Vitamin B3 (Niacin)': 4.6,
        'Vitamin B6': 1.2,
        'Vitamin B9 (Folate DFE)': 237,
        'Vitamin C': 2.3,
        'Vitamin E Total': 18.3,
        'Vitamin K1': 621.7
    },
    minerals: {
        Calcium: 1597,
        Iron: 36.8,
        Magnesium: 270,
        Phosphorus: 148,
        Potassium: 1260,
        Sodium: 25,
        Zinc: 4.4,
        Copper: 0.6,
        Manganese: 4.7,
        Selenium: 4.5,
        Sulfur: 81,
        Chloride: 37.5
    },
    antinutrients: {
        'Phytic Acid': 500,
        'Oxalic Acid': 100,
        Tannins: 100,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 2300,
        'Total Flavonoids': 300,
        Quercetin: 5,
        Apigenin: 20
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
