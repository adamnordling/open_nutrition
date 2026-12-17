import type { SparseFoodProfile } from '../../../types/food.ts';

export const buckwheat: SparseFoodProfile = {
    id: 'buckwheat',
    displayName: 'Buckwheat Groats (Boiled)',
    aliases: ['buckwheat', 'bovete'],
    insights: {
        family: 'Fagopyrum esculentum (pseudocereal)',
        tags: ['Gluten-free', 'Rutin', 'Magnesium'],
        superpower: 'Not a wheat at all: gluten-free, rich in rutin and with a well-balanced protein.',
        nuance: 'A known allergen for a small number of people.',
        prepTip: 'Toast the groats dry first for a nutty flavour.'
    },
    general: { Calories: 92, Water: 76 },
    carbohydrates: { 'Total Carbohydrates': 19.9, 'Soluble Fiber': 0.9, 'Insoluble Fiber': 1.8, Starch: 16, 'Resistant Starch': 1.5, 'Total Sugars': 0.9, Sucrose: 0.7 },
    lipids: {
        'Total Fat': 0.62, 'Saturated Fat': 0.13, 'Palmitic Acid (C16:0)': 100, 'Monounsaturated Fat': 0.19, 'Oleic Acid (C18:1)': 0.18,
        'Polyunsaturated Fat': 0.19, Phytosterols: 40, 'Beta-Sitosterol': 30, 'Omega-3 Total': 0.015, ALA: 0.015, 'Omega-6 Total': 0.175, LA: 0.175
    },
    proteins_and_aminos: {
        'Total Protein': 3.4, Tryptophan: 0.049, Threonine: 0.129, Isoleucine: 0.127, Leucine: 0.212, Lysine: 0.171, Methionine: 0.044, Cystine: 0.058,
        Phenylalanine: 0.132, Tyrosine: 0.061, Valine: 0.173, Histidine: 0.079, Alanine: 0.19, Arginine: 0.25, 'Aspartic Acid': 0.29,
        'Glutamic Acid': 0.52, Glycine: 0.26, Proline: 0.13, Serine: 0.17
    },
    organic_acids: { 'Citric Acid': 50, 'Malic Acid': 20 },
    nucleic_acids_and_purines: { 'Total Purines': 25, RNA: 50, DNA: 10 },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.04, 'Vitamin B2 (Riboflavin)': 0.039, 'Vitamin B3 (Niacin)': 0.94, 'Vitamin B5 (Pantothenic Acid)': 0.36,
        'Vitamin B6': 0.077, 'Vitamin B7 (Biotin)': 2, 'Vitamin B9 (Folate DFE)': 14, 'Vitamin E Total': 0.09, 'Alpha-Tocopherol': 0.09,
        'Gamma-Tocopherol': 1.5, 'Vitamin K1': 1.9, Choline: 20, Betaine: 0.4
    },
    minerals: {
        Calcium: 7, Iron: 0.8, Magnesium: 51, Phosphorus: 70, Potassium: 88, Sodium: 4, Zinc: 0.61, Copper: 0.146, Manganese: 0.4,
        Selenium: 2.2, Iodine: 1, Chromium: 1, Molybdenum: 30, Fluoride: 10, Boron: 0.2, Silicon: 1, Sulfur: 35, Chloride: 10,
        Lithium: 0.3, Vanadium: 0.1, Cobalt: 0.3, Strontium: 0.2, Nickel: 30, Germanium: 0.01, Rubidium: 120, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 30, Spermidine: 0.6 },
    antinutrients: { 'Phytic Acid': 180, 'Oxalic Acid': 40, Tannins: 30, 'Trypsin Inhibitors': 0.3, Lectins: 0.1 },
    antioxidants: { 'Total Polyphenols': 100, 'Total Flavonoids': 15, Quercetin: 1, Kaempferol: 0.3 },
    contaminants: { Cadmium: 2, Lead: 0.4, 'Inorganic Arsenic': 0.3 },
    absorption: { 'Total Protein': 0.82, Iron: 0.08, Zinc: 0.24 }
};
