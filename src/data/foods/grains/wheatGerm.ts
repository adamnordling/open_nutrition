import type { SparseFoodProfile } from '../../../types/food.ts';

export const wheatGerm: SparseFoodProfile = {
    id: 'wheat_germ',
    displayName: 'Wheat Germ (Toasted)',
    aliases: ['wheat germ', 'wheatgerm', 'vetegroddar', 'vetegroddar'],
    insights: {
        family: 'Triticum aestivum (embryo of the wheat kernel)',
        tags: ['Vitamin E', 'Spermidine', 'Thiamine', 'Zinc'],
        superpower:
            'The nutrient-dense embryo of wheat: very high in vitamin E, thiamine, folate, zinc, magnesium and spermidine.',
        nuance: 'Contains gluten and phytate; the oil goes rancid quickly once milled.',
        prepTip: 'Keep refrigerated and sprinkle on yoghurt, porridge or smoothies; use within a few months.'
    },
    general: {
        Calories: 360,
        Water: 3.5
    },
    carbohydrates: {
        'Total Carbohydrates': 51.8,
        'Soluble Fiber': 2,
        'Insoluble Fiber': 11.2,
        'Total Sugars': 7.9
    },
    lipids: {
        'Total Fat': 9.7,
        'Saturated Fat': 1.7,
        'Monounsaturated Fat': 1.4,
        'Oleic Acid (C18:1)': 1.26,
        'Polyunsaturated Fat': 5.5,
        Phytosterols: 400,
        'Beta-Sitosterol': 240,
        Campesterol: 80,
        Stigmasterol: 40,
        'Omega-3 Total': 0.7,
        ALA: 0.7,
        'Omega-6 Total': 4.8,
        LA: 4.8
    },
    proteins_and_aminos: {
        'Total Protein': 23.2,
        Tryptophan: 0.278,
        Threonine: 0.928,
        Isoleucine: 0.928,
        Leucine: 1.624,
        Lysine: 1.462,
        Methionine: 0.418,
        Cystine: 0.418,
        Phenylalanine: 0.928,
        Tyrosine: 0.696,
        Valine: 1.276,
        Histidine: 0.58,
        Alanine: 1.392,
        Arginine: 2.088,
        'Aspartic Acid': 2.088,
        'Glutamic Acid': 3.944,
        Glycine: 1.392,
        Proline: 1.16,
        Serine: 1.16
    },
    nucleic_acids_and_purines: {
        'Total Purines': 160
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 1.88,
        'Vitamin B2 (Riboflavin)': 0.5,
        'Vitamin B3 (Niacin)': 6.8,
        'Vitamin B5 (Pantothenic Acid)': 1.3,
        'Vitamin B6': 1.3,
        'Vitamin B9 (Folate DFE)': 281,
        'Vitamin E Total': 15,
        'Alpha-Tocopherol': 15,
        Choline: 152,
        Betaine: 1240
    },
    minerals: {
        Calcium: 39,
        Iron: 6.3,
        Magnesium: 239,
        Phosphorus: 842,
        Potassium: 892,
        Sodium: 12,
        Zinc: 12.3,
        Manganese: 17,
        Selenium: 79.2,
        Sulfur: 209,
        Chloride: 18
    },
    cellular_bioactives: {
        Spermidine: 35,
        Inositol: 100
    },
    antinutrients: {
        'Phytic Acid': 2500,
        'Oxalic Acid': 15,
        Lectins: 1,
        Tannins: 100,
        Saponins: 100,
        'Trypsin Inhibitors': 1
    },
    antioxidants: {
        'Total Polyphenols': 200,
        'Total Flavonoids': 10,
        Glutathione: 30
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
