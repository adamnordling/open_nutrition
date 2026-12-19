import type { SparseFoodProfile } from '../../../types/food.ts';

export const wheatBran: SparseFoodProfile = {
    id: 'wheat_bran',
    displayName: 'Wheat Bran',
    aliases: ['wheat bran', 'bran', 'vetekli', 'vetekli'],
    insights: {
        family: 'Triticum aestivum (outer layers of the wheat kernel)',
        tags: ['Insoluble Fiber', 'Magnesium', 'Manganese', 'Betaine'],
        superpower:
            'The highest-fiber common food (about 43 g per 100 g), plus very high magnesium, manganese, selenium and betaine.',
        nuance: 'Very high in phytate (about 4000 mg), which reduces zinc, iron and calcium absorption; contains gluten.',
        prepTip:
            'Start with a tablespoon in porridge or yoghurt and drink more fluids; soaking or fermenting lowers phytate.'
    },
    general: {
        Calories: 216,
        Water: 9.9
    },
    carbohydrates: {
        'Total Carbohydrates': 64.5,
        'Soluble Fiber': 3,
        'Insoluble Fiber': 39.8,
        'Total Sugars': 0.4
    },
    lipids: {
        'Total Fat': 4.3,
        'Saturated Fat': 0.6,
        'Monounsaturated Fat': 0.6,
        'Oleic Acid (C18:1)': 0.54,
        'Polyunsaturated Fat': 2.2,
        Phytosterols: 200,
        'Beta-Sitosterol': 120,
        Campesterol: 40,
        Stigmasterol: 20,
        'Omega-3 Total': 0.2,
        ALA: 0.2,
        'Omega-6 Total': 2,
        LA: 2
    },
    proteins_and_aminos: {
        'Total Protein': 15.6,
        Tryptophan: 0.195,
        Threonine: 0.53,
        Isoleucine: 0.655,
        Leucine: 1.248,
        Lysine: 0.468,
        Methionine: 0.312,
        Cystine: 0.312,
        Phenylalanine: 0.858,
        Tyrosine: 0.546,
        Valine: 0.858,
        Histidine: 0.343,
        Alanine: 0.624,
        Arginine: 0.78,
        'Aspartic Acid': 0.936,
        'Glutamic Acid': 4.68,
        Glycine: 0.624,
        Proline: 1.56,
        Serine: 0.78
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.52,
        'Vitamin B2 (Riboflavin)': 0.58,
        'Vitamin B3 (Niacin)': 13.6,
        'Vitamin B5 (Pantothenic Acid)': 2.2,
        'Vitamin B6': 1.3,
        'Vitamin B9 (Folate DFE)': 79,
        'Vitamin E Total': 1.5,
        'Vitamin K1': 1.9,
        Choline: 74,
        Betaine: 1340
    },
    minerals: {
        Calcium: 73,
        Iron: 10.6,
        Magnesium: 611,
        Phosphorus: 1013,
        Potassium: 1182,
        Sodium: 2,
        Zinc: 7.3,
        Copper: 1,
        Manganese: 11.5,
        Selenium: 77.6,
        Sulfur: 140,
        Chloride: 10
    },
    antinutrients: {
        'Phytic Acid': 4000,
        'Oxalic Acid': 20,
        Lectins: 1,
        Tannins: 100,
        Saponins: 100,
        'Trypsin Inhibitors': 1
    },
    antioxidants: {
        'Total Polyphenols': 700,
        'Total Flavonoids': 10,
        Lignans: 0.3
    },
    absorption: {
        'Total Protein': 0.75,
        Iron: 0.03,
        Zinc: 0.12,
        Magnesium: 0.25,
        Calcium: 0.1
    }
};
