import type { SparseFoodProfile } from '../../../types/food.ts';

export const gingerFresh: SparseFoodProfile = {
    id: 'ginger_fresh',
    displayName: 'Ginger Root (Fresh)',
    aliases: ['fresh ginger', 'ginger root', 'färsk ingefära', 'ingefärsrot'],
    insights: {
        family: 'Zingiber officinale (Zingiberaceae, Rhizome)',
        tags: ['Gingerols', 'Anti-Nausea', 'Vitamin B6'],
        superpower: 'Fresh rhizome with gingerols and shogaols, traditionally used for nausea and digestion.',
        nuance: 'Fiber and pungent compounds can irritate reflux; high doses may thin blood slightly.',
        prepTip: 'Grate or slice into stir-fries, tea and marinades; peel with a spoon.'
    },
    general: {
        Calories: 80,
        Water: 78.9
    },
    carbohydrates: {
        'Total Carbohydrates': 17.8,
        'Soluble Fiber': 0.5,
        'Insoluble Fiber': 1.5,
        'Total Sugars': 1.7
    },
    lipids: {
        'Total Fat': 0.8
    },
    proteins_and_aminos: {
        'Total Protein': 1.8,
        Tryptophan: 0.022,
        Threonine: 0.072,
        Isoleucine: 0.072,
        Leucine: 0.126,
        Lysine: 0.113,
        Methionine: 0.032,
        Cystine: 0.032,
        Phenylalanine: 0.072,
        Tyrosine: 0.054,
        Valine: 0.099,
        Histidine: 0.045,
        Alanine: 0.108,
        Arginine: 0.162,
        'Aspartic Acid': 0.162,
        'Glutamic Acid': 0.306,
        Glycine: 0.108,
        Proline: 0.09,
        Serine: 0.09
    },
    nucleic_acids_and_purines: {
        'Total Purines': 20
    },
    vitamins: {
        'Vitamin B3 (Niacin)': 0.75,
        'Vitamin B5 (Pantothenic Acid)': 0.2,
        'Vitamin B6': 0.16,
        'Vitamin B9 (Folate DFE)': 11,
        'Vitamin C': 5,
        'Vitamin E Total': 0.26,
        'Vitamin K1': 0.1
    },
    minerals: {
        Calcium: 16,
        Iron: 0.6,
        Magnesium: 43,
        Phosphorus: 34,
        Potassium: 415,
        Sodium: 13,
        Zinc: 0.34,
        Copper: 0.23,
        Manganese: 0.23,
        Selenium: 0.7,
        Sulfur: 16,
        Chloride: 19.5
    },
    antinutrients: {
        'Phytic Acid': 30,
        'Oxalic Acid': 20,
        Tannins: 10,
        Saponins: 5
    },
    antioxidants: {
        'Total Polyphenols': 200,
        'Total Flavonoids': 8
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
