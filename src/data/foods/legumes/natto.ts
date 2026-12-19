import type { SparseFoodProfile } from '../../../types/food.ts';

export const natto: SparseFoodProfile = {
    id: 'natto',
    displayName: 'Natto (Fermented Soybeans)',
    aliases: ['natto', 'nattō', 'fermented soybeans'],
    insights: {
        family: 'Bacillus subtilis-fermented soybeans',
        tags: ['Vitamin K2 (MK-7)', 'Fermented', 'Isoflavones', 'Iron'],
        superpower:
            'By far the richest food source of vitamin K2 as MK-7 (about 1000 mcg per 100 g), plus fiber, iron and protein.',
        nuance: 'Strong flavor and sticky texture; contains vitamin K that interferes with warfarin; soy allergen.',
        prepTip: 'Stir vigorously before eating and serve cold or at room temperature; heating does not remove MK-7.'
    },
    general: {
        Calories: 212,
        Water: 55
    },
    carbohydrates: {
        'Total Carbohydrates': 14.4,
        'Soluble Fiber': 1,
        GOS: 1,
        'Insoluble Fiber': 4.4,
        Starch: 1,
        'Total Sugars': 4,
        Sucrose: 1,
        Glucose: 1.5,
        Fructose: 0.5
    },
    lipids: {
        'Total Fat': 11,
        'Saturated Fat': 1.6,
        'Monounsaturated Fat': 2.3,
        'Oleic Acid (C18:1)': 2.07,
        'Polyunsaturated Fat': 6.2,
        Phytosterols: 100,
        'Beta-Sitosterol': 60,
        Campesterol: 20,
        Stigmasterol: 15,
        'Omega-3 Total': 0.7,
        ALA: 0.7,
        'Omega-6 Total': 5.4,
        LA: 5.4
    },
    proteins_and_aminos: {
        'Total Protein': 17.7,
        Tryptophan: 0.23,
        Threonine: 0.708,
        Isoleucine: 0.885,
        Leucine: 1.487,
        Lysine: 1.168,
        Methionine: 0.221,
        Cystine: 0.221,
        Phenylalanine: 0.938,
        Tyrosine: 0.673,
        Valine: 0.92,
        Histidine: 0.425,
        Alanine: 0.796,
        Arginine: 1.292,
        'Aspartic Acid': 2.124,
        'Glutamic Acid': 3.363,
        Glycine: 0.761,
        Proline: 0.956,
        Serine: 0.92
    },
    organic_acids: {
        'Citric Acid': 100,
        'Malic Acid': 30
    },
    biogenic_amines: {
        Histamine: 1,
        Tyramine: 1,
        Phenylethylamine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 113
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.16,
        'Vitamin B2 (Riboflavin)': 0.56,
        'Vitamin B3 (Niacin)': 1.1,
        'Vitamin B5 (Pantothenic Acid)': 1.5,
        'Vitamin B6': 0.24,
        'Vitamin B7 (Biotin)': 25,
        'Vitamin B9 (Folate DFE)': 8,
        'Vitamin C': 13,
        'Vitamin E Total': 0.5,
        'Alpha-Tocopherol': 0.07,
        'Gamma-Tocopherol': 0.4,
        'Vitamin K1': 23,
        'Vitamin K2 (MK-7)': 1000,
        Choline: 70
    },
    minerals: {
        Calcium: 217,
        Iron: 8.6,
        Magnesium: 115,
        Phosphorus: 174,
        Potassium: 729,
        Sodium: 7,
        Zinc: 3,
        Copper: 0.73,
        Manganese: 1.5,
        Selenium: 8.8,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 100,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 159,
        Chloride: 14
    },
    cellular_bioactives: {
        Inositol: 50,
        Spermidine: 10
    },
    antinutrients: {
        'Phytic Acid': 200,
        'Oxalic Acid': 15,
        Lectins: 0.3,
        Goitrogens: 0.5,
        Tannins: 50,
        Saponins: 500,
        'Trypsin Inhibitors': 0.3
    },
    antioxidants: {
        'Total Polyphenols': 100,
        'Total Flavonoids': 40,
        Isoflavones: 80,
        Glutathione: 2
    },
    contaminants: {
        'Inorganic Arsenic': 0.5,
        Cadmium: 1,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.9,
        Iron: 0.1,
        Zinc: 0.25,
        Calcium: 0.25
    }
};
