import type { SparseFoodProfile } from '../../../types/food.ts';

export const chickpeas: SparseFoodProfile = {
    id: 'chickpeas',
    displayName: 'Chickpeas (Boiled)',
    aliases: ['chickpeas', 'chickpea', 'garbanzo beans', 'garbanzo', 'kikärtor', 'kikartor'],
    insights: {
        family: 'Cicer arietinum (Fabaceae, Legume)',
        tags: ['Folate', 'Zinc', 'Fiber', 'Plant Protein'],
        superpower: 'Versatile legume with folate (about 172 mcg), zinc, manganese and slowly digested carbohydrate.',
        nuance: 'Rich in saponins, GOS and phytate; large portions can cause gas.',
        prepTip: 'Soak and boil; canned chickpeas are fine rinsed. Blend with tahini for hummus to add calcium and fat.'
    },
    general: {
        Calories: 164,
        Water: 60.2
    },
    carbohydrates: {
        'Total Carbohydrates': 27.4,
        'Soluble Fiber': 2,
        GOS: 3,
        'Insoluble Fiber': 5.6,
        Starch: 14,
        'Resistant Starch': 2.5,
        'Total Sugars': 4.8,
        Sucrose: 2.5,
        Glucose: 0.3,
        Fructose: 0.3
    },
    lipids: {
        'Total Fat': 2.6,
        'Saturated Fat': 0.27,
        'Monounsaturated Fat': 0.58,
        'Oleic Acid (C18:1)': 0.522,
        'Polyunsaturated Fat': 1.16,
        Phytosterols: 35,
        'Beta-Sitosterol': 21,
        Campesterol: 7,
        Stigmasterol: 5,
        'Omega-3 Total': 0.1,
        ALA: 0.1,
        'Omega-6 Total': 1.05,
        LA: 1.05
    },
    proteins_and_aminos: {
        'Total Protein': 8.9,
        Tryptophan: 0.107,
        Threonine: 0.347,
        Isoleucine: 0.418,
        Leucine: 0.703,
        Lysine: 0.614,
        Methionine: 0.098,
        Cystine: 0.107,
        Phenylalanine: 0.472,
        Tyrosine: 0.249,
        Valine: 0.481,
        Histidine: 0.249,
        Alanine: 0.374,
        Arginine: 0.685,
        'Aspartic Acid': 1.068,
        'Glutamic Acid': 1.513,
        Glycine: 0.356,
        Proline: 0.401,
        Serine: 0.49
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
        'Vitamin B1 (Thiamine)': 0.12,
        'Vitamin B2 (Riboflavin)': 0.06,
        'Vitamin B3 (Niacin)': 0.53,
        'Vitamin B5 (Pantothenic Acid)': 0.29,
        'Vitamin B6': 0.14,
        'Vitamin B7 (Biotin)': 5,
        'Vitamin B9 (Folate DFE)': 172,
        'Vitamin C': 1.3,
        'Vitamin E Total': 0.35,
        'Alpha-Tocopherol': 0.05,
        'Gamma-Tocopherol': 0.28,
        'Vitamin K1': 4,
        Choline: 43
    },
    minerals: {
        Calcium: 49,
        Iron: 2.9,
        Magnesium: 48,
        Phosphorus: 168,
        Potassium: 291,
        Sodium: 7,
        Zinc: 1.53,
        Copper: 0.35,
        Manganese: 1,
        Selenium: 3.7,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 90,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 80,
        Chloride: 14
    },
    cellular_bioactives: {
        Inositol: 100,
        Spermidine: 3
    },
    antinutrients: {
        'Phytic Acid': 400,
        'Oxalic Acid': 15,
        Lectins: 0.5,
        Goitrogens: 0.2,
        Tannins: 40,
        Saponins: 1400,
        'Trypsin Inhibitors': 0.3
    },
    antioxidants: {
        'Total Polyphenols': 190,
        'Total Flavonoids': 20,
        Quercetin: 0.2,
        Kaempferol: 0.2,
        Isoflavones: 0.2,
        Glutathione: 3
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
