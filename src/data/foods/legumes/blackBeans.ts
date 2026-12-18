import type { SparseFoodProfile } from '../../../types/food.ts';

export const blackBeans: SparseFoodProfile = {
    id: 'black_beans',
    displayName: 'Black Beans (Boiled)',
    aliases: ['black beans', 'black bean', 'svarta bönor', 'svarta bonor', 'turtle beans'],
    insights: {
        family: 'Phaseolus vulgaris (Fabaceae, Legume)',
        tags: ['Anthocyanins', 'Fiber', 'Folate', 'Resistant Starch'],
        superpower: 'Fiber- and folate-rich beans whose dark hulls carry anthocyanin and other polyphenols.',
        nuance: 'Raw or undercooked beans contain toxic lectins; GOS can cause gas; phytate lowers iron and zinc uptake.',
        prepTip: 'Soak, discard the water and boil fully; add vitamin C at the meal to absorb more iron.'
    },
    general: {
        Calories: 132,
        Water: 65.9
    },
    carbohydrates: {
        'Total Carbohydrates': 23.7,
        'Soluble Fiber': 2.1,
        GOS: 3,
        'Insoluble Fiber': 6.6,
        Starch: 12.5,
        'Resistant Starch': 3,
        'Total Sugars': 0.3,
        Sucrose: 0.1,
        Glucose: 0.1,
        Fructose: 0.1
    },
    lipids: {
        'Total Fat': 0.54,
        'Saturated Fat': 0.14,
        'Monounsaturated Fat': 0.06,
        'Oleic Acid (C18:1)': 0.054,
        'Polyunsaturated Fat': 0.24,
        Phytosterols: 35,
        'Beta-Sitosterol': 21,
        Campesterol: 7,
        Stigmasterol: 5,
        'Omega-3 Total': 0.1,
        ALA: 0.1,
        'Omega-6 Total': 0.13,
        LA: 0.13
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
        'Total Purines': 70
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.24,
        'Vitamin B2 (Riboflavin)': 0.06,
        'Vitamin B3 (Niacin)': 0.5,
        'Vitamin B5 (Pantothenic Acid)': 0.24,
        'Vitamin B6': 0.07,
        'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 149,
        'Vitamin E Total': 0.87,
        'Alpha-Tocopherol': 0.13,
        'Gamma-Tocopherol': 0.7,
        'Vitamin K1': 2.8,
        Choline: 32.5
    },
    minerals: {
        Calcium: 27,
        Iron: 2.1,
        Magnesium: 70,
        Phosphorus: 140,
        Potassium: 355,
        Sodium: 1,
        Zinc: 1.12,
        Copper: 0.21,
        Manganese: 0.44,
        Selenium: 1.2,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 130,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 80,
        Chloride: 5
    },
    cellular_bioactives: {
        Inositol: 100,
        Spermidine: 3,
        'Coenzyme Q10': 0.1,
        Ergothioneine: 0.4
    },
    antinutrients: {
        'Phytic Acid': 350,
        'Oxalic Acid': 20,
        Lectins: 1,
        Goitrogens: 0.2,
        Tannins: 150,
        Saponins: 150,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 420,
        'Total Flavonoids': 100,
        Anthocyanins: 18,
        Quercetin: 0.5,
        Kaempferol: 0.5,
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
