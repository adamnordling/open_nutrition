import type { TargetsConfig } from '../types/nutrient.ts';

/** Daily goals, or maximums for LIMIT_NUTRIENTS. Unlisted nutrients are shown as amounts only. */
export const RDA_TARGETS: TargetsConfig = {
    general: { Calories: 2000, Water: 2500, Alcohol: 0, Caffeine: 400 },
    organic_acids: {},
    carbohydrates: {
        'Total Carbohydrates': 275,
        'Soluble Fiber': 8,
        'Insoluble Fiber': 20,
        'Total Sugars': 50,
        'Added Sugars': 50
    },
    lipids: {
        'Total Fat': 78,
        'Saturated Fat': 20,
        'Trans Fat': 2,
        ALA: 1.6,
        EPA: 0.25,
        DHA: 0.25,
        LA: 17
    },
    proteins_and_aminos: {
        'Total Protein': 56,
        Tryptophan: 0.28,
        Threonine: 1.05,
        Isoleucine: 1.4,
        Leucine: 2.73,
        Lysine: 2.1,
        'Methionine + Cystine': 1.05,
        'Phenylalanine + Tyrosine': 1.75,
        Valine: 1.82,
        Histidine: 0.7
    },
    biogenic_amines: { Histamine: 5, Tyramine: 10 },
    nucleic_acids_and_purines: { 'Total Purines': 400 },
    vitamins: {
        'Vitamin A Total': 900,
        Retinol: 3000,
        'Vitamin B1 (Thiamine)': 1.2,
        'Vitamin B2 (Riboflavin)': 1.3,
        'Vitamin B3 (Niacin)': 16,
        'Vitamin B5 (Pantothenic Acid)': 5,
        'Vitamin B6': 1.3,
        'Vitamin B7 (Biotin)': 30,
        'Vitamin B9 (Folate DFE)': 400,
        'Vitamin B12': 2.4,
        'Vitamin C': 90,
        'Vitamin D Total': 15,
        'Vitamin E Total': 15,
        'Vitamin K1': 120,
        Choline: 550
    },
    minerals: {
        Calcium: 1000,
        Iron: 8,
        Magnesium: 400,
        Phosphorus: 700,
        Potassium: 3400,
        Sodium: 2300,
        Zinc: 11,
        Copper: 0.9,
        Manganese: 2.3,
        Selenium: 55,
        Iodine: 150,
        Chromium: 35,
        Molybdenum: 45,
        Fluoride: 4000,
        Chloride: 2300
    },
    cellular_bioactives: {},
    myconutrients_and_adaptogens: {},
    bioactive_enzymes: {},
    antinutrients: {},
    antioxidants: {},
    // Rough daily maximums for a 70 kg adult. Arsenic and acrylamide have no accepted safe level
    contaminants: { Mercury: 13, Cadmium: 25, Lead: 12.5 }
};

/** Upper limits for goals. Magnesium is left out because its limit covers supplements only. */
export const UL_TARGETS: TargetsConfig = {
    general: { Water: 5000 },
    organic_acids: {},
    carbohydrates: {},
    lipids: {},
    proteins_and_aminos: {},
    biogenic_amines: {},
    nucleic_acids_and_purines: {},
    vitamins: {
        'Vitamin A Total': 3000,
        'Vitamin B3 (Niacin)': 35,
        'Vitamin B6': 100,
        'Vitamin D Total': 100,
        'Vitamin E Total': 1000,
        Choline: 3500
    },
    minerals: {
        Calcium: 2500,
        Iron: 45,
        Potassium: 5000,
        Zinc: 40,
        Copper: 10,
        Manganese: 11,
        Selenium: 400,
        Iodine: 1100,
        Fluoride: 10000
    },
    cellular_bioactives: {},
    myconutrients_and_adaptogens: {},
    bioactive_enzymes: {},
    antinutrients: {},
    antioxidants: {},
    contaminants: {}
};
