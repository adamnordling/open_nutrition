import type { SparseFoodProfile } from '../../../types/food.ts';

export const brewersYeast: SparseFoodProfile = {
    id: 'brewers_yeast',
    displayName: "Brewer's Yeast (Dried)",
    aliases: ["brewer's yeast", 'brewers yeast', 'brewer yeast', 'ölgäst', 'bryggerijäst'],
    insights: {
        family: 'Saccharomyces cerevisiae (dried by-product of brewing)',
        tags: ['Chromium', 'Selenium', 'B-Vitamins', 'Folate'],
        superpower:
            'A concentrated source of B vitamins (especially thiamine and folate), protein and trace minerals such as chromium and selenium.',
        nuance: 'Very high in purines (about 1800 mg per 100 g): avoid with gout. Contains no B12 unless fortified; may cause gas.',
        prepTip: 'Start with a teaspoon in smoothies or soups; bitter flavor.'
    },
    general: {
        Calories: 315,
        Water: 5
    },
    carbohydrates: {
        'Total Carbohydrates': 38,
        'Soluble Fiber': 4,
        'Beta-Glucan': 4,
        'Insoluble Fiber': 16,
        'Total Sugars': 1
    },
    lipids: {
        'Total Fat': 1.5,
        'Saturated Fat': 0.2,
        'Monounsaturated Fat': 0.2,
        'Oleic Acid (C18:1)': 0.18,
        'Polyunsaturated Fat': 0.8,
        'Omega-6 Total': 0.5,
        LA: 0.5
    },
    proteins_and_aminos: {
        'Total Protein': 44,
        Tryptophan: 0.572,
        Threonine: 2.2,
        Isoleucine: 2.2,
        Leucine: 3.52,
        Lysine: 3.3,
        Methionine: 0.66,
        Cystine: 0.44,
        Phenylalanine: 1.98,
        Tyrosine: 1.76,
        Valine: 2.42,
        Histidine: 1.1,
        Alanine: 2.64,
        Arginine: 1.98,
        'Aspartic Acid': 3.96,
        'Glutamic Acid': 5.28,
        Glycine: 1.76,
        Proline: 1.76,
        Serine: 2.2
    },
    nucleic_acids_and_purines: {
        'Total Purines': 1800
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 15.6,
        'Vitamin B2 (Riboflavin)': 4.3,
        'Vitamin B3 (Niacin)': 40,
        'Vitamin B6': 4,
        'Vitamin B9 (Folate DFE)': 2300,
        Choline: 100
    },
    minerals: {
        Calcium: 100,
        Iron: 18,
        Magnesium: 230,
        Phosphorus: 1700,
        Potassium: 1900,
        Sodium: 100,
        Zinc: 8,
        Selenium: 60,
        Chromium: 100,
        Sulfur: 396,
        Chloride: 150
    },
    cellular_bioactives: {
        Inositol: 270
    },
    antinutrients: {
        'Phytic Acid': 1000,
        'Oxalic Acid': 5,
        Tannins: 5,
        Saponins: 5
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.1,
        Zinc: 0.3
    }
};
