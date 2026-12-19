import type { SparseFoodProfile } from '../../../types/food.ts';

export const cocoaPowder: SparseFoodProfile = {
    id: 'cocoa_powder',
    displayName: 'Cocoa Powder (Unsweetened)',
    aliases: ['cocoa powder', 'cocoa', 'cacao powder', 'cacao', 'kakao', 'kakaopulver'],
    insights: {
        family: 'Theobroma cacao (Malvaceae, Seed)',
        tags: ['Flavanols', 'Magnesium', 'Iron', 'Theobromine'],
        superpower:
            'One of the richest foods in polyphenols (flavanols), plus magnesium (about 500 mg), iron, copper and fiber.',
        nuance: 'Contains theobromine (about 2000 mg) and some caffeine, plus cadmium and lead from soil; high in oxalate.',
        prepTip: 'Use raw or Dutch-process unsweetened powder; Dutch processing reduces flavanols.'
    },
    general: {
        Calories: 228,
        Water: 3,
        Caffeine: 230,
        Theobromine: 2057
    },
    carbohydrates: {
        'Total Carbohydrates': 57.9,
        'Soluble Fiber': 5,
        'Insoluble Fiber': 28.2,
        'Total Sugars': 1.8
    },
    lipids: {
        'Total Fat': 13.7,
        'Saturated Fat': 8.1,
        'Palmitic Acid (C16:0)': 3000,
        'Stearic Acid (C18:0)': 4500,
        'Monounsaturated Fat': 4.6,
        'Oleic Acid (C18:1)': 4.14,
        'Polyunsaturated Fat': 0.4,
        Phytosterols: 100,
        'Beta-Sitosterol': 60,
        Campesterol: 20,
        Stigmasterol: 10
    },
    proteins_and_aminos: {
        'Total Protein': 19.6,
        Tryptophan: 0.196,
        Threonine: 0.706,
        Isoleucine: 0.745,
        Leucine: 1.274,
        Lysine: 0.98,
        Methionine: 0.196,
        Cystine: 0.294,
        Phenylalanine: 0.784,
        Tyrosine: 0.588,
        Valine: 1.098,
        Histidine: 0.392,
        Alanine: 0.882,
        Arginine: 1.176,
        'Aspartic Acid': 2.352,
        'Glutamic Acid': 3.332,
        Glycine: 0.784,
        Proline: 0.784,
        Serine: 0.784
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.08,
        'Vitamin B2 (Riboflavin)': 0.24,
        'Vitamin B3 (Niacin)': 2.2,
        'Vitamin B6': 0.1,
        'Vitamin B9 (Folate DFE)': 32,
        'Vitamin E Total': 0.1,
        'Vitamin K1': 2.5,
        Choline: 120
    },
    minerals: {
        Calcium: 128,
        Iron: 13.9,
        Magnesium: 499,
        Phosphorus: 734,
        Potassium: 1524,
        Sodium: 21,
        Zinc: 6.8,
        Copper: 3.8,
        Manganese: 3.8,
        Selenium: 14.3,
        Sulfur: 176,
        Chloride: 31.5
    },
    antinutrients: {
        'Phytic Acid': 600,
        'Oxalic Acid': 500,
        Lectins: 1,
        Tannins: 2000,
        Saponins: 100,
        'Trypsin Inhibitors': 1
    },
    antioxidants: {
        'Total Polyphenols': 3400,
        'Total Flavonoids': 2500,
        Quercetin: 2
    },
    contaminants: {
        Cadmium: 80,
        Lead: 5
    },
    absorption: {
        'Total Protein': 0.75,
        Iron: 0.05,
        Zinc: 0.15,
        Magnesium: 0.35
    }
};
