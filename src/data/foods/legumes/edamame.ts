import type { SparseFoodProfile } from '../../../types/food.ts';

export const edamame: SparseFoodProfile = {
    id: 'edamame',
    displayName: 'Edamame (Boiled)',
    aliases: ['edamame', 'green soybeans', 'edamame beans', 'edamamebönor'],
    insights: {
        family: 'Glycine max (Fabaceae, Immature soybean)',
        tags: ['Complete Protein', 'Folate', 'Vitamin K', 'Isoflavones'],
        superpower: 'Young soybeans with complete protein plus unusually high folate and vitamin K1 for a legume.',
        nuance: 'Soy allergen; less phytate than mature soybeans, but still goitrogenic with low iodine intake.',
        prepTip: 'Boil or steam in the pod for 5 minutes and salt lightly.'
    },
    general: {
        Calories: 121,
        Water: 72
    },
    carbohydrates: {
        'Total Carbohydrates': 8.9,
        'Soluble Fiber': 0.8,
        GOS: 1.5,
        'Insoluble Fiber': 4.4,
        Starch: 0.5,
        'Total Sugars': 2.2,
        Sucrose: 2,
        Glucose: 0.1,
        Fructose: 0.1
    },
    lipids: {
        'Total Fat': 5.2,
        'Saturated Fat': 0.6,
        'Monounsaturated Fat': 1.1,
        'Oleic Acid (C18:1)': 0.99,
        'Polyunsaturated Fat': 2.7,
        Phytosterols: 60,
        'Beta-Sitosterol': 36,
        Campesterol: 12,
        Stigmasterol: 9,
        'Omega-3 Total': 0.4,
        ALA: 0.4,
        'Omega-6 Total': 2.2,
        LA: 2.2
    },
    proteins_and_aminos: {
        'Total Protein': 11.9,
        Tryptophan: 0.155,
        Threonine: 0.476,
        Isoleucine: 0.595,
        Leucine: 1,
        Lysine: 0.785,
        Methionine: 0.149,
        Cystine: 0.149,
        Phenylalanine: 0.631,
        Tyrosine: 0.452,
        Valine: 0.619,
        Histidine: 0.286,
        Alanine: 0.535,
        Arginine: 0.869,
        'Aspartic Acid': 1.428,
        'Glutamic Acid': 2.261,
        Glycine: 0.512,
        Proline: 0.643,
        Serine: 0.619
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
        'Total Purines': 80
    },
    vitamins: {
        'Beta-Carotene': 9,
        'Vitamin B1 (Thiamine)': 0.2,
        'Vitamin B2 (Riboflavin)': 0.15,
        'Vitamin B3 (Niacin)': 0.92,
        'Vitamin B5 (Pantothenic Acid)': 0.4,
        'Vitamin B6': 0.1,
        'Vitamin B7 (Biotin)': 10,
        'Vitamin B9 (Folate DFE)': 311,
        'Vitamin C': 6.1,
        'Vitamin E Total': 0.68,
        'Alpha-Tocopherol': 0.1,
        'Gamma-Tocopherol': 0.54,
        'Vitamin K1': 26.7,
        Choline: 56
    },
    minerals: {
        Calcium: 63,
        Iron: 2.3,
        Magnesium: 64,
        Phosphorus: 169,
        Potassium: 436,
        Sodium: 6,
        Zinc: 1.37,
        Copper: 0.33,
        Manganese: 1,
        Selenium: 1.3,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 100,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 107,
        Chloride: 12
    },
    cellular_bioactives: {
        Inositol: 40,
        Spermidine: 6
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 15,
        Lectins: 0.5,
        Goitrogens: 1,
        Tannins: 60,
        Saponins: 600,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 100,
        'Total Flavonoids': 30,
        Isoflavones: 20,
        Quercetin: 0.2,
        Glutathione: 2
    },
    contaminants: {
        'Inorganic Arsenic': 0.5,
        Cadmium: 1,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.9,
        Iron: 0.08,
        Zinc: 0.25
    }
};
