import type { SparseFoodProfile } from '../../../types/food.ts';

export const miso: SparseFoodProfile = {
    id: 'miso',
    displayName: 'Miso (Soybean Paste)',
    aliases: ['miso', 'miso paste', 'soybean paste'],
    insights: {
        family: 'Aspergillus-fermented soybeans (Glycine max)',
        tags: ['Fermented', 'Isoflavones', 'Vitamin K', 'High Sodium'],
        superpower:
            'Fermented soybean paste with protein, fiber, isoflavones and vitamin K1; very concentrated flavor, so a little goes a long way.',
        nuance: 'Very high in sodium (about 3700 mg per 100 g), though normal servings are only 10–20 g.',
        prepTip: 'Add at the end of cooking, off the boil, to keep the live cultures.'
    },
    general: {
        Calories: 199,
        Water: 43
    },
    carbohydrates: {
        'Total Carbohydrates': 26.5,
        'Soluble Fiber': 1,
        'Insoluble Fiber': 4.4,
        'Total Sugars': 6.2
    },
    lipids: {
        'Total Fat': 6,
        'Saturated Fat': 1,
        'Monounsaturated Fat': 1.2,
        'Oleic Acid (C18:1)': 1.08,
        'Polyunsaturated Fat': 3.2,
        Phytosterols: 60,
        'Beta-Sitosterol': 36,
        Campesterol: 12,
        Stigmasterol: 6,
        'Omega-3 Total': 0.4,
        ALA: 0.4,
        'Omega-6 Total': 2.8,
        LA: 2.8
    },
    proteins_and_aminos: {
        'Total Protein': 11.7,
        Tryptophan: 0.14,
        Threonine: 0.468,
        Isoleucine: 0.468,
        Leucine: 0.819,
        Lysine: 0.737,
        Methionine: 0.211,
        Cystine: 0.211,
        Phenylalanine: 0.468,
        Tyrosine: 0.351,
        Valine: 0.643,
        Histidine: 0.292,
        Alanine: 0.702,
        Arginine: 1.053,
        'Aspartic Acid': 1.053,
        'Glutamic Acid': 1.989,
        Glycine: 0.702,
        Proline: 0.585,
        Serine: 0.585
    },
    biogenic_amines: {
        Histamine: 2,
        Tyramine: 3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.1,
        'Vitamin B2 (Riboflavin)': 0.2,
        'Vitamin B3 (Niacin)': 0.9,
        'Vitamin B5 (Pantothenic Acid)': 0.3,
        'Vitamin B6': 0.2,
        'Vitamin B9 (Folate DFE)': 19,
        'Vitamin K1': 29.3,
        Choline: 81
    },
    minerals: {
        Calcium: 57,
        Iron: 2.5,
        Magnesium: 48,
        Phosphorus: 159,
        Potassium: 210,
        Sodium: 3728,
        Zinc: 2.6,
        Copper: 0.4,
        Sulfur: 105,
        Chloride: 5592
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 10,
        Lectins: 0.2,
        Goitrogens: 0.5,
        Tannins: 20,
        Saponins: 100,
        'Trypsin Inhibitors': 0.2
    },
    antioxidants: {
        'Total Polyphenols': 100,
        Isoflavones: 41
    },
    absorption: {
        'Total Protein': 0.85,
        Iron: 0.08,
        Zinc: 0.2
    }
};
