import type { SparseFoodProfile } from '../../../types/food.ts';

export const oatBran: SparseFoodProfile = {
    id: 'oat_bran',
    displayName: 'Oat Bran (Raw)',
    aliases: ['oat bran', 'havrekli'],
    insights: {
        family: 'Avena sativa (outer layers of oat groats)',
        tags: ['Beta-Glucan', 'Manganese', 'Phosphorus', 'LDL Lowering'],
        superpower:
            'Concentrated beta-glucan (about 7 g per 100 g), the soluble fiber that lowers LDL cholesterol, plus manganese, magnesium and thiamine.',
        nuance: 'Oats are often cross-contaminated with gluten unless labelled gluten-free; high in phytate.',
        prepTip:
            'Cook as a hot cereal or stir into smoothies; 3 g beta-glucan a day (about 40 g oat bran) is the effective dose.'
    },
    general: {
        Calories: 246,
        Water: 6.6
    },
    carbohydrates: {
        'Total Carbohydrates': 66.2,
        'Soluble Fiber': 8,
        'Beta-Glucan': 7,
        'Insoluble Fiber': 7.4,
        'Total Sugars': 1.2
    },
    lipids: {
        'Total Fat': 7,
        'Saturated Fat': 1.2,
        'Monounsaturated Fat': 2.2,
        'Oleic Acid (C18:1)': 1.98,
        'Polyunsaturated Fat': 2.5,
        Phytosterols: 100,
        'Beta-Sitosterol': 60,
        Campesterol: 20,
        Stigmasterol: 10,
        'Omega-3 Total': 0.1,
        ALA: 0.1,
        'Omega-6 Total': 2.3,
        LA: 2.3
    },
    proteins_and_aminos: {
        'Total Protein': 17.3,
        Tryptophan: 0.216,
        Threonine: 0.588,
        Isoleucine: 0.727,
        Leucine: 1.384,
        Lysine: 0.519,
        Methionine: 0.346,
        Cystine: 0.346,
        Phenylalanine: 0.952,
        Tyrosine: 0.606,
        Valine: 0.952,
        Histidine: 0.381,
        Alanine: 0.692,
        Arginine: 0.865,
        'Aspartic Acid': 1.038,
        'Glutamic Acid': 5.19,
        Glycine: 0.692,
        Proline: 1.73,
        Serine: 0.865
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 1.17,
        'Vitamin B2 (Riboflavin)': 0.22,
        'Vitamin B3 (Niacin)': 0.9,
        'Vitamin B6': 0.17,
        'Vitamin B9 (Folate DFE)': 52
    },
    minerals: {
        Calcium: 58,
        Iron: 5.4,
        Magnesium: 235,
        Phosphorus: 734,
        Potassium: 566,
        Sodium: 4,
        Zinc: 3.1,
        Manganese: 5.6,
        Selenium: 45.2,
        Sulfur: 156,
        Chloride: 10
    },
    antinutrients: {
        'Phytic Acid': 1800,
        'Oxalic Acid': 15,
        Lectins: 0.5,
        Tannins: 50,
        Saponins: 100,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 100,
        'Total Flavonoids': 5,
        Lignans: 0.1
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.04,
        Zinc: 0.15
    }
};
