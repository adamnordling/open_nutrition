import type { SparseFoodProfile } from '../../../types/food.ts';

export const asparagus: SparseFoodProfile = {
    id: 'asparagus',
    displayName: 'Asparagus (Raw)',
    aliases: ['asparagus', 'sparris', 'green asparagus'],
    insights: {
        family: 'Asparagus officinalis (Asparagaceae)',
        tags: ['Folate', 'Vitamin K', 'Prebiotic', 'Glutathione'],
        superpower: 'Excellent folate and vitamin K1, plus inulin that feeds gut bacteria and notable glutathione.',
        nuance: 'Asparagusic acid gives urine a sulfurous smell in many people; harmless.',
        prepTip: 'Steam or grill briefly; snap off the woody base.'
    },
    general: { Calories: 20, Water: 93.2 },
    carbohydrates: {
        'Total Carbohydrates': 3.9, 'Soluble Fiber': 0.9, 'Insoluble Fiber': 1.3, 'Total Sugars': 1.9, Glucose: 0.7, Fructose: 1.0, Sucrose: 0.2
    },
    lipids: {
        'Total Fat': 0.12, 'Saturated Fat': 0.04, 'Monounsaturated Fat': 0.003, 'Polyunsaturated Fat': 0.066, 'Omega-3 Total': 0.012,
        ALA: 0.012, 'Omega-6 Total': 0.054, LA: 0.054, Phytosterols: 23, 'Beta-Sitosterol': 18, Campesterol: 3, Stigmasterol: 2
    },
    proteins_and_aminos: {
        'Total Protein': 2.2, Tryptophan: 0.024, Threonine: 0.058, Isoleucine: 0.077, Leucine: 0.11, Lysine: 0.092, Methionine: 0.025,
        Cystine: 0.021, Phenylalanine: 0.064, Tyrosine: 0.041, Valine: 0.087, Histidine: 0.039, Alanine: 0.12, Arginine: 0.11,
        'Aspartic Acid': 0.58, 'Glutamic Acid': 0.34, Glycine: 0.055, Proline: 0.07, Serine: 0.075
    },
    organic_acids: { 'Citric Acid': 100, 'Malic Acid': 150 },
    biogenic_amines: { Histamine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 23 },
    vitamins: {
        'Vitamin A Total': 38, 'Beta-Carotene': 449, 'Lutein & Zeaxanthin': 710, 'Vitamin B1 (Thiamine)': 0.143,
        'Vitamin B2 (Riboflavin)': 0.141, 'Vitamin B3 (Niacin)': 0.978, 'Vitamin B5 (Pantothenic Acid)': 0.274, 'Vitamin B6': 0.091,
        'Vitamin B7 (Biotin)': 1.7, 'Vitamin B9 (Folate DFE)': 52, 'Vitamin C': 5.6, 'Vitamin E Total': 1.13, 'Alpha-Tocopherol': 1.13,
        'Vitamin K1': 41.6, Choline: 16, Betaine: 0.4
    },
    minerals: {
        Calcium: 24, Iron: 2.14, Magnesium: 14, Phosphorus: 52, Potassium: 202, Sodium: 2, Zinc: 0.54, Copper: 0.189, Manganese: 0.158,
        Selenium: 2.3, Iodine: 2, Chromium: 1, Molybdenum: 3, Fluoride: 3, Boron: 0.2, Silicon: 2, Sulfur: 25, Chloride: 20,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.3, Strontium: 0.2, Nickel: 6, Germanium: 0.01, Rubidium: 60, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 10, 'Dietary Nitrate': 15 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 130, Saponins: 30, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 140, 'Total Flavonoids': 15, Quercetin: 14, Kaempferol: 0.5, Glutathione: 28 },
    contaminants: { Cadmium: 0.6, Lead: 0.4 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
