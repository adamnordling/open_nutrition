import type { SparseFoodProfile } from '../../../types/food.ts';

export const nutmeg: SparseFoodProfile = {
    id: 'nutmeg',
    displayName: 'Nutmeg (Ground)',
    aliases: ['nutmeg', 'ground nutmeg', 'muskot'],
    insights: {
        family: 'Myristica fragrans (Myristicaceae, Spice)',
        tags: ['Manganese', 'Myristicin', 'Aromatic'],
        superpower: 'A warming spice with manganese, magnesium and fat-soluble aromatic compounds.',
        nuance: 'Large amounts (over 5 g) contain myristicin, which can cause hallucinations, nausea and toxicity.',
        prepTip: 'Grate fresh and use only a pinch.'
    },
    general: {
        Calories: 525,
        Water: 6.2
    },
    carbohydrates: {
        'Total Carbohydrates': 49.3,
        'Soluble Fiber': 5.2,
        'Insoluble Fiber': 15.6,
        'Total Sugars': 28.5
    },
    lipids: {
        'Total Fat': 36.3
    },
    proteins_and_aminos: {
        'Total Protein': 5.8,
        Tryptophan: 0.07,
        Threonine: 0.232,
        Isoleucine: 0.232,
        Leucine: 0.406,
        Lysine: 0.365,
        Methionine: 0.104,
        Cystine: 0.104,
        Phenylalanine: 0.232,
        Tyrosine: 0.174,
        Valine: 0.319,
        Histidine: 0.145,
        Alanine: 0.348,
        Arginine: 0.522,
        'Aspartic Acid': 0.522,
        'Glutamic Acid': 0.986,
        Glycine: 0.348,
        Proline: 0.29,
        Serine: 0.29
    },
    nucleic_acids_and_purines: {
        'Total Purines': 50
    },
    vitamins: {
        'Vitamin A Total': 5,
        'Vitamin B1 (Thiamine)': 0.35,
        'Vitamin B2 (Riboflavin)': 0.06,
        'Vitamin B3 (Niacin)': 1.3,
        'Vitamin B6': 0.16,
        'Vitamin B9 (Folate DFE)': 76,
        'Vitamin C': 3
    },
    minerals: {
        Calcium: 184,
        Iron: 3,
        Magnesium: 183,
        Phosphorus: 213,
        Potassium: 350,
        Sodium: 16,
        Zinc: 2.2,
        Copper: 1,
        Manganese: 2.9,
        Selenium: 1.6,
        Sulfur: 52,
        Chloride: 24
    },
    antinutrients: {
        'Phytic Acid': 50,
        'Oxalic Acid': 50,
        Tannins: 20,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 300
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
