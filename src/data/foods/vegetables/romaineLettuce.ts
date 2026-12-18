import type { SparseFoodProfile } from '../../../types/food.ts';

export const romaineLettuce: SparseFoodProfile = {
    id: 'romaine_lettuce',
    displayName: 'Romaine Lettuce (Raw)',
    aliases: ['romaine lettuce', 'romaine', 'lettuce', 'cos lettuce', 'sallad', 'romansallad'],
    insights: {
        family: 'Lactuca sativa var. longifolia (Asteraceae)',
        tags: ['Vitamin K', 'Folate', 'Hydrating'],
        superpower: 'Nutrient-dense salad base with strong vitamin K1, folate and vitamin A for minimal calories.',
        nuance: 'Frequent produce-borne E. coli outbreak source; wash thoroughly.',
        prepTip: 'Dress with olive oil to absorb its carotenoids and vitamin K.'
    },
    general: { Calories: 17, Water: 94.6 },
    carbohydrates: {
        'Total Carbohydrates': 3.3, 'Soluble Fiber': 0.4, 'Insoluble Fiber': 1.1, 'Total Sugars': 1.2, Glucose: 0.4, Fructose: 0.5, Sucrose: 0.1
    },
    lipids: {
        'Total Fat': 0.3, 'Saturated Fat': 0.039, 'Monounsaturated Fat': 0.017, 'Polyunsaturated Fat': 0.158, 'Omega-3 Total': 0.1,
        ALA: 0.1, 'Omega-6 Total': 0.058, LA: 0.058, Phytosterols: 20, 'Beta-Sitosterol': 15, Campesterol: 3, Stigmasterol: 2
    },
    proteins_and_aminos: {
        'Total Protein': 1.23, Tryptophan: 0.012, Threonine: 0.043, Isoleucine: 0.051, Leucine: 0.083, Lysine: 0.058, Methionine: 0.015,
        Cystine: 0.011, Phenylalanine: 0.055, Tyrosine: 0.034, Valine: 0.06, Histidine: 0.022, Alanine: 0.06, Arginine: 0.07,
        'Aspartic Acid': 0.13, 'Glutamic Acid': 0.18, Glycine: 0.05, Proline: 0.05, Serine: 0.04
    },
    organic_acids: { 'Citric Acid': 80, 'Malic Acid': 150 },
    biogenic_amines: { Histamine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 13 },
    vitamins: {
        'Vitamin A Total': 436, 'Beta-Carotene': 5226, 'Lutein & Zeaxanthin': 2312, 'Vitamin B1 (Thiamine)': 0.072,
        'Vitamin B2 (Riboflavin)': 0.067, 'Vitamin B3 (Niacin)': 0.313, 'Vitamin B5 (Pantothenic Acid)': 0.142, 'Vitamin B6': 0.074,
        'Vitamin B7 (Biotin)': 1.5, 'Vitamin B9 (Folate DFE)': 136, 'Vitamin C': 4, 'Vitamin E Total': 0.13, 'Alpha-Tocopherol': 0.13,
        'Vitamin K1': 102.5, Choline: 9.9
    },
    minerals: {
        Calcium: 33, Iron: 0.97, Magnesium: 14, Phosphorus: 30, Potassium: 247, Sodium: 8, Zinc: 0.23, Copper: 0.048, Manganese: 0.155,
        Selenium: 0.4, Iodine: 2, Chromium: 1, Molybdenum: 3, Fluoride: 4, Boron: 0.3, Silicon: 2, Sulfur: 12, Chloride: 30,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.2, Strontium: 0.2, Nickel: 6, Germanium: 0.01, Rubidium: 60, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 10, 'Dietary Nitrate': 150 },
    antinutrients: { 'Phytic Acid': 20, 'Oxalic Acid': 15, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 60, 'Total Flavonoids': 4, Quercetin: 2.5, Kaempferol: 0.8, Apigenin: 0.1, Glutathione: 1 },
    contaminants: { Cadmium: 1.5, Lead: 0.8 },
    absorption: { 'Total Protein': 0.75, Iron: 0.08 }
};
