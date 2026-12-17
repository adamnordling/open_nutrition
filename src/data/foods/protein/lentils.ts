import type { SparseFoodProfile } from '../../../types/food.ts';

export const lentils: SparseFoodProfile = {
    id: 'lentils',
    displayName: 'Lentils (Boiled)',
    aliases: ['lentils', 'lentil', 'linser'],
    insights: {
        family: 'Lens culinaris (legume)',
        tags: ['Folate', 'Fiber', 'Plant protein'],
        superpower: 'Folate, fiber, iron and protein together, with a gentle effect on blood sugar.',
        nuance: 'Phytate and polyphenols lower iron and zinc uptake, and GOS can cause gas.',
        prepTip: 'Add vitamin C at the meal to absorb more iron. Rinsing canned lentils cuts gas and salt.'
    },
    general: { Calories: 116, Water: 70 },
    carbohydrates: {
        'Total Carbohydrates': 20, 'Soluble Fiber': 1, 'Insoluble Fiber': 6.9, Pectin: 0.3, GOS: 2.5, Starch: 10,
        'Resistant Starch': 3, 'Total Sugars': 1.8, Sucrose: 1.3, Glucose: 0.2, Fructose: 0.2
    },
    lipids: {
        'Total Fat': 0.38, 'Saturated Fat': 0.05, 'Palmitic Acid (C16:0)': 45, 'Stearic Acid (C18:0)': 5,
        'Monounsaturated Fat': 0.06, 'Oleic Acid (C18:1)': 0.06, 'Polyunsaturated Fat': 0.18,
        Phytosterols: 30, 'Beta-Sitosterol': 22, Campesterol: 3, Stigmasterol: 4, Phosphatidylcholine: 120,
        Phosphatidylethanolamine: 40, 'Omega-3 Total': 0.037, ALA: 0.037, 'Omega-6 Total': 0.14, LA: 0.14
    },
    proteins_and_aminos: {
        'Total Protein': 9, Tryptophan: 0.08, Threonine: 0.32, Isoleucine: 0.39, Leucine: 0.65, Lysine: 0.63, Methionine: 0.08,
        Cystine: 0.12, Phenylalanine: 0.45, Tyrosine: 0.24, Valine: 0.45, Histidine: 0.25, Alanine: 0.38, Arginine: 0.7,
        'Aspartic Acid': 1.0, 'Glutamic Acid': 1.4, Glycine: 0.37, Proline: 0.38, Serine: 0.42
    },
    organic_acids: { 'Citric Acid': 200, 'Malic Acid': 30 },
    biogenic_amines: { Histamine: 0.1, Tyramine: 0.1 },
    nucleic_acids_and_purines: { 'Total Purines': 50, RNA: 150, DNA: 20 },
    vitamins: {
        'Vitamin A Total': 0.4, 'Beta-Carotene': 5, 'Vitamin B1 (Thiamine)': 0.17, 'Vitamin B2 (Riboflavin)': 0.07,
        'Vitamin B3 (Niacin)': 1.06, 'Vitamin B5 (Pantothenic Acid)': 0.64, 'Vitamin B6': 0.18, 'Vitamin B7 (Biotin)': 5,
        'Vitamin B9 (Folate DFE)': 181, 'Vitamin C': 1.5, 'Vitamin E Total': 0.11, 'Alpha-Tocopherol': 0.11,
        'Gamma-Tocopherol': 1.2, 'Vitamin K1': 1.7, Choline: 33, Betaine: 1
    },
    minerals: {
        Calcium: 19, Iron: 3.33, Magnesium: 36, Phosphorus: 180, Potassium: 369, Sodium: 2, Zinc: 1.27, Copper: 0.25,
        Manganese: 0.49, Selenium: 2.8, Iodine: 1, Chromium: 2, Molybdenum: 148, Fluoride: 10, Boron: 0.7, Silicon: 2,
        Sulfur: 80, Chloride: 30, Lithium: 1, Vanadium: 0.3, Cobalt: 2, Strontium: 0.5, Nickel: 120, Germanium: 0.05,
        Rubidium: 300, Tin: 0.02
    },
    cellular_bioactives: { Inositol: 100, Spermidine: 3, 'Coenzyme Q10': 0.1, Carnitine: 0.5 },
    antinutrients: {
        'Phytic Acid': 250, 'Oxalic Acid': 10, Lectins: 0.5, Goitrogens: 0.2, Tannins: 100, Saponins: 120,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 260, 'Total Flavonoids': 30, Quercetin: 0.2, Kaempferol: 0.5, Lignans: 0.03, Glutathione: 3,
        Melatonin: 0.01
    },
    contaminants: { Mercury: 0.1, 'Inorganic Arsenic': 0.5, Cadmium: 1, Lead: 0.5 },
    absorption: {
        'Total Protein': 0.82, Iron: 0.08, Zinc: 0.2, Calcium: 0.22, Magnesium: 0.3, 'Vitamin B9 (Folate DFE)': 0.5
    }
};
