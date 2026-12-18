import type { SparseFoodProfile } from '../../../types/food.ts';

export const spinach: SparseFoodProfile = {
    id: 'spinach',
    displayName: 'Spinach (Raw)',
    aliases: ['spinach', 'baby spinach', 'spenat'],
    insights: {
        family: 'Spinacia oleracea (Amaranthaceae)',
        tags: ['Vitamin K', 'Folate', 'Lutein', 'High Oxalate'],
        superpower: 'Exceptional folate, vitamin K1, lutein and nitrate density for very few calories.',
        nuance: 'High in oxalate, which binds its own calcium and iron; frequent large intakes matter for kidney-stone formers.',
        prepTip: 'Blanching cuts oxalate substantially; pair with vitamin C and some fat to improve iron and carotenoid uptake.'
    },
    general: { Calories: 23, Water: 91.4 },
    carbohydrates: {
        'Total Carbohydrates': 3.6, 'Soluble Fiber': 0.6, 'Insoluble Fiber': 1.6, 'Total Sugars': 0.4, Glucose: 0.1, Fructose: 0.1,
        Sucrose: 0.1
    },
    lipids: {
        'Total Fat': 0.39, 'Saturated Fat': 0.063, 'Monounsaturated Fat': 0.01, 'Polyunsaturated Fat': 0.165, 'Omega-3 Total': 0.138,
        ALA: 0.138, 'Omega-6 Total': 0.027, LA: 0.027, Phytosterols: 10, 'Beta-Sitosterol': 6, Campesterol: 2, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 2.86, Tryptophan: 0.039, Threonine: 0.122, Isoleucine: 0.147, Leucine: 0.223, Lysine: 0.174,
        Methionine: 0.053, Cystine: 0.035, Phenylalanine: 0.129, Tyrosine: 0.108, Valine: 0.161, Histidine: 0.063, Alanine: 0.151,
        Arginine: 0.162, 'Aspartic Acid': 0.24, 'Glutamic Acid': 0.343, Glycine: 0.133, Proline: 0.11, Serine: 0.089
    },
    organic_acids: { 'Citric Acid': 100, 'Malic Acid': 90 },
    biogenic_amines: { Histamine: 3, Tyramine: 0.3 },
    nucleic_acids_and_purines: { 'Total Purines': 57 },
    vitamins: {
        'Vitamin A Total': 469, 'Beta-Carotene': 5626, 'Lutein & Zeaxanthin': 12198, 'Vitamin B1 (Thiamine)': 0.078,
        'Vitamin B2 (Riboflavin)': 0.189, 'Vitamin B3 (Niacin)': 0.724, 'Vitamin B5 (Pantothenic Acid)': 0.065, 'Vitamin B6': 0.195,
        'Vitamin B7 (Biotin)': 6.9, 'Vitamin B9 (Folate DFE)': 194, 'Vitamin C': 28.1, 'Vitamin E Total': 2.03,
        'Alpha-Tocopherol': 2.03, 'Vitamin K1': 482.9, Choline: 19.3, Betaine: 102
    },
    minerals: {
        Calcium: 99, Iron: 2.71, Magnesium: 79, Phosphorus: 49, Potassium: 558, Sodium: 79, Zinc: 0.53, Copper: 0.13, Manganese: 0.9,
        Selenium: 1, Iodine: 12, Chromium: 1, Molybdenum: 10, Fluoride: 20, Boron: 0.5, Silicon: 2, Sulfur: 30, Chloride: 100,
        Lithium: 1, Vanadium: 0.5, Cobalt: 0.5, Strontium: 0.4, Nickel: 15, Germanium: 0.01, Rubidium: 100, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 10, 'Dietary Nitrate': 250 },
    antinutrients: { 'Phytic Acid': 90, 'Oxalic Acid': 970, Saponins: 20, Tannins: 5, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 120, 'Total Flavonoids': 119, Quercetin: 4.9, Kaempferol: 5.5, Apigenin: 0.1, Glutathione: 5 },
    contaminants: { Cadmium: 3, Lead: 1.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.02, Calcium: 0.05, Magnesium: 0.25, 'Vitamin K1': 0.2 }
};
