import type { SparseFoodProfile } from '../../../types/food.ts';

export const whiteBeans: SparseFoodProfile = {
    id: 'white_beans',
    displayName: 'White Beans (Boiled)',
    aliases: ['white beans', 'navy beans', 'cannellini beans', 'cannellini', 'vita bönor', 'vita bonor'],
    insights: {
        family: 'Phaseolus vulgaris (Fabaceae, Legume)',
        tags: ['Potassium', 'Inositol', 'Fiber', 'Plant Protein'],
        superpower: 'High in potassium (about 560 mg), inositol, folate and fiber, with mild flavor.',
        nuance: 'GOS and phytate; raw beans carry lectins and must be boiled.',
        prepTip: 'Soak and boil; canned beans are fine if rinsed to cut salt and gas.'
    },
    general: {
        Calories: 139,
        Water: 63
    },
    carbohydrates: {
        'Total Carbohydrates': 25.1,
        'Soluble Fiber': 1.7,
        GOS: 4,
        'Insoluble Fiber': 4.6,
        Starch: 14,
        'Resistant Starch': 3,
        'Total Sugars': 0.3,
        Sucrose: 0.1,
        Glucose: 0.1,
        Fructose: 0.1
    },
    lipids: {
        'Total Fat': 0.35,
        'Saturated Fat': 0.09,
        'Monounsaturated Fat': 0.06,
        'Oleic Acid (C18:1)': 0.054,
        'Polyunsaturated Fat': 0.17,
        Phytosterols: 30,
        'Beta-Sitosterol': 18,
        Campesterol: 6,
        Stigmasterol: 5,
        'Omega-3 Total': 0.09,
        ALA: 0.09,
        'Omega-6 Total': 0.08,
        LA: 0.08
    },
    proteins_and_aminos: {
        'Total Protein': 9.7,
        Tryptophan: 0.116,
        Threonine: 0.378,
        Isoleucine: 0.456,
        Leucine: 0.766,
        Lysine: 0.669,
        Methionine: 0.107,
        Cystine: 0.116,
        Phenylalanine: 0.514,
        Tyrosine: 0.272,
        Valine: 0.524,
        Histidine: 0.272,
        Alanine: 0.407,
        Arginine: 0.747,
        'Aspartic Acid': 1.164,
        'Glutamic Acid': 1.649,
        Glycine: 0.388,
        Proline: 0.436,
        Serine: 0.533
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
        'Total Purines': 70
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.16,
        'Vitamin B2 (Riboflavin)': 0.06,
        'Vitamin B3 (Niacin)': 0.24,
        'Vitamin B5 (Pantothenic Acid)': 0.35,
        'Vitamin B6': 0.1,
        'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 81,
        'Vitamin E Total': 0.5,
        'Alpha-Tocopherol': 0.07,
        'Gamma-Tocopherol': 0.4,
        'Vitamin K1': 3.5,
        Choline: 30
    },
    minerals: {
        Calcium: 90,
        Iron: 3.7,
        Magnesium: 63,
        Phosphorus: 113,
        Potassium: 561,
        Sodium: 6,
        Zinc: 1,
        Copper: 0.3,
        Manganese: 0.5,
        Selenium: 3,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 90,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 87,
        Chloride: 12
    },
    cellular_bioactives: {
        Inositol: 440,
        Spermidine: 3
    },
    antinutrients: {
        'Phytic Acid': 400,
        'Oxalic Acid': 20,
        Lectins: 1,
        Goitrogens: 0.2,
        Tannins: 80,
        Saponins: 150,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 150,
        'Total Flavonoids': 30,
        Quercetin: 0.3,
        Kaempferol: 0.3,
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
