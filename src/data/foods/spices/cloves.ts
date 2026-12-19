import type { SparseFoodProfile } from '../../../types/food.ts';

export const cloves: SparseFoodProfile = {
    id: 'cloves',
    displayName: 'Cloves (Ground)',
    aliases: ['cloves', 'ground cloves', 'clove', 'nejlikor', 'kryddnejlikor'],
    insights: {
        family: 'Syzygium aromaticum (Myrtaceae, Spice)',
        tags: ['Manganese', 'Polyphenols', 'Eugenol', 'Calcium'],
        superpower:
            'The most antioxidant-dense food measured (about 15,000 mg polyphenols per 100 g) and extremely high in manganese (about 60 mg).',
        nuance: 'Eugenol is toxic to the liver at high doses and may interact with blood thinners; serving is only a pinch.',
        prepTip: 'Use whole in stews or ground sparingly in baking.'
    },
    general: {
        Calories: 274,
        Water: 9.9
    },
    carbohydrates: {
        'Total Carbohydrates': 65.5,
        'Soluble Fiber': 8.5,
        'Insoluble Fiber': 25.4,
        'Total Sugars': 2.4
    },
    lipids: {
        'Total Fat': 13
    },
    proteins_and_aminos: {
        'Total Protein': 6,
        Tryptophan: 0.072,
        Threonine: 0.24,
        Isoleucine: 0.24,
        Leucine: 0.42,
        Lysine: 0.378,
        Methionine: 0.108,
        Cystine: 0.108,
        Phenylalanine: 0.24,
        Tyrosine: 0.18,
        Valine: 0.33,
        Histidine: 0.15,
        Alanine: 0.36,
        Arginine: 0.54,
        'Aspartic Acid': 0.54,
        'Glutamic Acid': 1.02,
        Glycine: 0.36,
        Proline: 0.3,
        Serine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 50
    },
    vitamins: {
        'Vitamin A Total': 8,
        'Vitamin B1 (Thiamine)': 0.1,
        'Vitamin B2 (Riboflavin)': 0.2,
        'Vitamin B3 (Niacin)': 1.5,
        'Vitamin B6': 0.4,
        'Vitamin B9 (Folate DFE)': 68,
        'Vitamin C': 80.8,
        'Vitamin E Total': 8.8,
        'Vitamin K1': 141.8
    },
    minerals: {
        Calcium: 632,
        Iron: 11.8,
        Magnesium: 259,
        Phosphorus: 104,
        Potassium: 1020,
        Sodium: 277,
        Zinc: 2.3,
        Copper: 0.4,
        Manganese: 60.1,
        Selenium: 7.2,
        Sulfur: 54,
        Chloride: 415.5
    },
    antinutrients: {
        'Phytic Acid': 100,
        'Oxalic Acid': 100,
        Tannins: 200,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 15000,
        'Total Flavonoids': 1000,
        Kaempferol: 10
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
