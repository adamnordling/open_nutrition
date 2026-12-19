import type { SparseFoodProfile } from '../../../types/food.ts';

export const lupinBeans: SparseFoodProfile = {
    id: 'lupin_beans',
    displayName: 'Lupin Beans (Boiled)',
    aliases: ['lupin beans', 'lupini beans', 'lupini', 'lupin', 'lupinbönor'],
    insights: {
        family: 'Lupinus albus (Fabaceae, Legume)',
        tags: ['High Protein', 'Folate', 'Low Starch', 'Fiber'],
        superpower:
            'A high-protein, low-starch legume (about 16 g protein, 355 mcg folate cooked) that is also rich in prebiotic fiber.',
        nuance: 'Lupin is a recognized allergen and may cross-react with peanut; bitter varieties must be debittered.',
        prepTip: 'Buy ready-brined and rinse; eat as a snack or in salads.'
    },
    general: {
        Calories: 119,
        Water: 71
    },
    carbohydrates: {
        'Total Carbohydrates': 9.9,
        'Soluble Fiber': 1.5,
        GOS: 4,
        'Insoluble Fiber': 3.1,
        Starch: 0.5,
        'Total Sugars': 0.5,
        Sucrose: 0.5
    },
    lipids: {
        'Total Fat': 2.9,
        'Saturated Fat': 0.4,
        'Monounsaturated Fat': 0.9,
        'Oleic Acid (C18:1)': 0.81,
        'Polyunsaturated Fat': 1.1,
        Phytosterols: 60,
        'Beta-Sitosterol': 36,
        Campesterol: 12,
        Stigmasterol: 9,
        'Omega-3 Total': 0.1,
        ALA: 0.1,
        'Omega-6 Total': 0.95,
        LA: 0.95
    },
    proteins_and_aminos: {
        'Total Protein': 15.6,
        Tryptophan: 0.187,
        Threonine: 0.608,
        Isoleucine: 0.733,
        Leucine: 1.232,
        Lysine: 1.076,
        Methionine: 0.172,
        Cystine: 0.187,
        Phenylalanine: 0.827,
        Tyrosine: 0.437,
        Valine: 0.842,
        Histidine: 0.437,
        Alanine: 0.655,
        Arginine: 1.201,
        'Aspartic Acid': 1.872,
        'Glutamic Acid': 2.652,
        Glycine: 0.624,
        Proline: 0.702,
        Serine: 0.858
    },
    organic_acids: {
        'Citric Acid': 200,
        'Malic Acid': 30
    },
    biogenic_amines: {
        Histamine: 0.1,
        Tyramine: 0.1
    },
    nucleic_acids_and_purines: {
        'Total Purines': 60
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.13,
        'Vitamin B2 (Riboflavin)': 0.12,
        'Vitamin B3 (Niacin)': 0.4,
        'Vitamin B5 (Pantothenic Acid)': 0.3,
        'Vitamin B6': 0.1,
        'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 355,
        'Vitamin C': 1,
        'Vitamin E Total': 0.5,
        'Alpha-Tocopherol': 0.07,
        'Gamma-Tocopherol': 0.4,
        'Vitamin K1': 3,
        Choline: 40
    },
    minerals: {
        Calcium: 51,
        Iron: 1.2,
        Magnesium: 54,
        Phosphorus: 187,
        Potassium: 245,
        Sodium: 4,
        Zinc: 1.4,
        Copper: 0.2,
        Manganese: 0.5,
        Selenium: 3,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 90,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 140,
        Chloride: 8
    },
    cellular_bioactives: {
        Inositol: 60,
        Spermidine: 3
    },
    antinutrients: {
        'Phytic Acid': 200,
        'Oxalic Acid': 15,
        Lectins: 0.5,
        Goitrogens: 0.2,
        Tannins: 40,
        Saponins: 100,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 100,
        'Total Flavonoids': 15,
        Glutathione: 2
    },
    contaminants: {
        'Inorganic Arsenic': 0.5,
        Cadmium: 1,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.82,
        Iron: 0.08,
        Zinc: 0.2
    }
};
