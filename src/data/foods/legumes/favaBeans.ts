import type { SparseFoodProfile } from '../../../types/food.ts';

export const favaBeans: SparseFoodProfile = {
    id: 'fava_beans',
    displayName: 'Fava Beans (Boiled)',
    aliases: ['fava beans', 'fava bean', 'broad beans', 'broad bean', 'favabönor', 'bondbönor'],
    insights: {
        family: 'Vicia faba (Fabaceae, Legume)',
        tags: ['Folate', 'Fiber', 'Plant Protein', 'L-DOPA'],
        superpower: 'Fiber- and folate-rich legume that also contains L-DOPA, the precursor to dopamine.',
        nuance: 'Can cause favism, a serious hemolytic reaction, in people with G6PD deficiency; avoid them if you have it.',
        prepTip: 'Double-peel mature beans to remove the tough skin.'
    },
    general: {
        Calories: 110,
        Water: 71
    },
    carbohydrates: {
        'Total Carbohydrates': 19.7,
        'Soluble Fiber': 1.6,
        GOS: 2.5,
        'Insoluble Fiber': 3.8,
        Starch: 11,
        'Resistant Starch': 2,
        'Total Sugars': 1.8,
        Sucrose: 0.8,
        Glucose: 0.2,
        Fructose: 0.2
    },
    lipids: {
        'Total Fat': 0.4,
        'Saturated Fat': 0.07,
        'Monounsaturated Fat': 0.12,
        'Oleic Acid (C18:1)': 0.108,
        'Polyunsaturated Fat': 0.2,
        Phytosterols: 30,
        'Beta-Sitosterol': 18,
        Campesterol: 6,
        Stigmasterol: 5,
        'Omega-3 Total': 0.04,
        ALA: 0.04,
        'Omega-6 Total': 0.16,
        LA: 0.16
    },
    proteins_and_aminos: {
        'Total Protein': 7.6,
        Tryptophan: 0.091,
        Threonine: 0.296,
        Isoleucine: 0.357,
        Leucine: 0.6,
        Lysine: 0.524,
        Methionine: 0.084,
        Cystine: 0.091,
        Phenylalanine: 0.403,
        Tyrosine: 0.213,
        Valine: 0.41,
        Histidine: 0.213,
        Alanine: 0.319,
        Arginine: 0.585,
        'Aspartic Acid': 0.912,
        'Glutamic Acid': 1.292,
        Glycine: 0.304,
        Proline: 0.342,
        Serine: 0.418
    },
    organic_acids: {
        'Citric Acid': 200,
        'Malic Acid': 30
    },
    biogenic_amines: {
        Histamine: 0.1,
        Tyramine: 5
    },
    nucleic_acids_and_purines: {
        'Total Purines': 70
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.1,
        'Vitamin B2 (Riboflavin)': 0.1,
        'Vitamin B3 (Niacin)': 0.8,
        'Vitamin B5 (Pantothenic Acid)': 0.3,
        'Vitamin B6': 0.07,
        'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 104,
        'Vitamin C': 0.3,
        'Vitamin E Total': 0.02,
        'Gamma-Tocopherol': 0.02,
        'Vitamin K1': 2.5,
        Choline: 40
    },
    minerals: {
        Calcium: 36,
        Iron: 1.5,
        Magnesium: 43,
        Phosphorus: 125,
        Potassium: 268,
        Sodium: 5,
        Zinc: 1.01,
        Copper: 0.13,
        Manganese: 0.3,
        Selenium: 2,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 90,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 68,
        Chloride: 10
    },
    cellular_bioactives: {
        Inositol: 90,
        Spermidine: 3
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 15,
        Lectins: 1,
        Goitrogens: 0.2,
        Tannins: 100,
        Saponins: 150,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 200,
        'Total Flavonoids': 20,
        Quercetin: 0.3,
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
