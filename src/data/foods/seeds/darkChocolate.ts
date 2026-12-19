import type { SparseFoodProfile } from '../../../types/food.ts';

export const darkChocolate: SparseFoodProfile = {
    id: 'dark_chocolate',
    displayName: 'Dark Chocolate (70-85% Cacao)',
    aliases: ['dark chocolate', 'chocolate', 'dark chocolate 70%', 'dark chocolate 85%', 'mörk choklad', 'choklad'],
    insights: {
        family: 'Theobroma cacao (processed seed)',
        tags: ['Magnesium', 'Iron', 'Flavanols', 'Copper'],
        superpower:
            'Rich in magnesium (about 230 mg), iron (about 12 mg), copper, manganese and cocoa flavanols; higher cacao means more of each and less sugar.',
        nuance: 'Calorie-dense and still sugary (about 24 g per 100 g); contains caffeine (about 80 mg), theobromine, cadmium and lead.',
        prepTip: 'Choose 85% or more to cut sugar; keep portions to 20–30 g.'
    },
    general: {
        Calories: 598,
        Water: 1.4,
        Caffeine: 80,
        Theobromine: 802
    },
    carbohydrates: {
        'Total Carbohydrates': 45.9,
        'Soluble Fiber': 2,
        'Insoluble Fiber': 8.9,
        'Total Sugars': 24,
        Sucrose: 24
    },
    lipids: {
        'Total Fat': 42.6,
        'Saturated Fat': 24.5,
        'Palmitic Acid (C16:0)': 10000,
        'Stearic Acid (C18:0)': 13000,
        'Monounsaturated Fat': 12.8,
        'Oleic Acid (C18:1)': 11.52,
        'Polyunsaturated Fat': 1.3,
        Phytosterols: 150,
        'Beta-Sitosterol': 90,
        Campesterol: 30,
        Stigmasterol: 15
    },
    proteins_and_aminos: {
        'Total Protein': 7.8,
        Tryptophan: 0.078,
        Threonine: 0.281,
        Isoleucine: 0.296,
        Leucine: 0.507,
        Lysine: 0.39,
        Methionine: 0.078,
        Cystine: 0.117,
        Phenylalanine: 0.312,
        Tyrosine: 0.234,
        Valine: 0.437,
        Histidine: 0.156,
        Alanine: 0.351,
        Arginine: 0.468,
        'Aspartic Acid': 0.936,
        'Glutamic Acid': 1.326,
        Glycine: 0.312,
        Proline: 0.312,
        Serine: 0.312
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.03,
        'Vitamin B2 (Riboflavin)': 0.08,
        'Vitamin B3 (Niacin)': 1,
        'Vitamin B9 (Folate DFE)': 12,
        'Vitamin E Total': 0.6,
        'Vitamin K1': 7.3,
        Choline: 60
    },
    minerals: {
        Calcium: 73,
        Iron: 11.9,
        Magnesium: 228,
        Phosphorus: 308,
        Potassium: 715,
        Sodium: 20,
        Zinc: 3.3,
        Copper: 1.8,
        Manganese: 1.95,
        Selenium: 6.8,
        Sulfur: 70,
        Chloride: 30
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 200,
        Lectins: 0.5,
        Tannins: 1000,
        Saponins: 50,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 1600,
        'Total Flavonoids': 1200
    },
    contaminants: {
        Cadmium: 40,
        Lead: 3
    },
    absorption: {
        'Total Protein': 0.75,
        Iron: 0.05,
        Zinc: 0.15
    }
};
