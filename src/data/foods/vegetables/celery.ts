import type { SparseFoodProfile } from '../../../types/food.ts';

export const celery: SparseFoodProfile = {
    id: 'celery',
    displayName: 'Celery (Raw)',
    aliases: ['celery', 'celery stalk', 'selleri', 'stjälkselleri'],
    insights: {
        family: 'Apium graveolens (Apiaceae)',
        tags: ['Very Low Calorie', 'Apigenin', 'Vitamin K'],
        superpower: 'Hydrating, nearly calorie-free, and a good source of the flavone apigenin and luteolin.',
        nuance: 'A common allergen (especially in Europe); high in mannitol, which some find gassy.',
        prepTip: 'Leaves hold more vitamins and polyphenols than the stalk; use them too.'
    },
    general: { Calories: 14, Water: 95.4 },
    carbohydrates: {
        'Total Carbohydrates': 3, 'Soluble Fiber': 0.6, 'Insoluble Fiber': 1, 'Total Sugars': 1.3, Glucose: 0.4, Fructose: 0.5, Sucrose: 0.1,
        Mannitol: 0.3
    },
    lipids: {
        'Total Fat': 0.17, 'Saturated Fat': 0.042, 'Monounsaturated Fat': 0.032, 'Polyunsaturated Fat': 0.08, 'Omega-6 Total': 0.054,
        LA: 0.054, 'Omega-3 Total': 0.026, ALA: 0.026, Phytosterols: 14, 'Beta-Sitosterol': 11, Campesterol: 2, Stigmasterol: 1
    },
    proteins_and_aminos: {
        'Total Protein': 0.69, Tryptophan: 0.006, Threonine: 0.022, Isoleucine: 0.026, Leucine: 0.035, Lysine: 0.034, Methionine: 0.007,
        Cystine: 0.006, Phenylalanine: 0.022, Tyrosine: 0.013, Valine: 0.03, Histidine: 0.01, Alanine: 0.03, Arginine: 0.025,
        'Aspartic Acid': 0.09, 'Glutamic Acid': 0.12, Glycine: 0.026, Proline: 0.03, Serine: 0.026
    },
    organic_acids: { 'Citric Acid': 50, 'Malic Acid': 50 },
    biogenic_amines: { Histamine: 0.2 },
    nucleic_acids_and_purines: { 'Total Purines': 12 },
    vitamins: {
        'Vitamin A Total': 22, 'Beta-Carotene': 270, 'Lutein & Zeaxanthin': 283, 'Vitamin B1 (Thiamine)': 0.021, 'Vitamin B2 (Riboflavin)': 0.057,
        'Vitamin B3 (Niacin)': 0.323, 'Vitamin B5 (Pantothenic Acid)': 0.246, 'Vitamin B6': 0.074, 'Vitamin B7 (Biotin)': 0.6,
        'Vitamin B9 (Folate DFE)': 36, 'Vitamin C': 3.1, 'Vitamin E Total': 0.27, 'Alpha-Tocopherol': 0.27, 'Vitamin K1': 29.3, Choline: 6.1
    },
    minerals: {
        Calcium: 40, Iron: 0.2, Magnesium: 11, Phosphorus: 24, Potassium: 260, Sodium: 80, Zinc: 0.13, Copper: 0.035, Manganese: 0.103,
        Selenium: 0.4, Iodine: 2, Chromium: 1, Molybdenum: 2, Fluoride: 4, Boron: 0.3, Silicon: 2, Sulfur: 20, Chloride: 120,
        Lithium: 0.5, Vanadium: 0.2, Cobalt: 0.2, Strontium: 0.3, Nickel: 6, Germanium: 0.01, Rubidium: 50, Tin: 0.01
    },
    cellular_bioactives: { Inositol: 8, 'Dietary Nitrate': 150 },
    antinutrients: { 'Phytic Acid': 10, 'Oxalic Acid': 25, Lectins: 1 },
    antioxidants: { 'Total Polyphenols': 80, 'Total Flavonoids': 5, Apigenin: 2.9, Quercetin: 0.5, Kaempferol: 0.1, Glutathione: 1 },
    contaminants: { Cadmium: 1, Lead: 0.5 },
    absorption: { 'Total Protein': 0.75, Iron: 0.1 }
};
