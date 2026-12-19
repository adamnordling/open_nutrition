import type { SparseFoodProfile } from '../../../types/food.ts';

export const soybeans: SparseFoodProfile = {
    id: 'soybeans',
    displayName: 'Soybeans (Boiled)',
    aliases: ['soybeans', 'soybean', 'soy beans', 'sojabönor', 'sojabonor'],
    insights: {
        family: 'Glycine max (Fabaceae, Legume)',
        tags: ['Complete Protein', 'Isoflavones', 'Molybdenum', 'Iron'],
        superpower:
            'The most protein-dense legume (about 17 g cooked) with a complete amino-acid profile, isoflavones, folate, iron and magnesium.',
        nuance: 'Goitrogenic when iodine is low; raw soybeans contain trypsin inhibitors and lectins, so boil thoroughly.',
        prepTip: 'Soak and boil until fully soft; fermenting (tempeh, natto) lowers phytate and improves digestibility.'
    },
    general: {
        Calories: 173,
        Water: 62.5
    },
    carbohydrates: {
        'Total Carbohydrates': 9.9,
        'Soluble Fiber': 1,
        GOS: 3.2,
        'Insoluble Fiber': 5,
        Starch: 0.5,
        'Total Sugars': 3,
        Sucrose: 2,
        Glucose: 0.2,
        Fructose: 0.2
    },
    lipids: {
        'Total Fat': 9,
        'Saturated Fat': 1.3,
        'Monounsaturated Fat': 1.98,
        'Oleic Acid (C18:1)': 1.782,
        'Polyunsaturated Fat': 5.06,
        Phytosterols: 100,
        'Beta-Sitosterol': 60,
        Campesterol: 20,
        Stigmasterol: 15,
        'Omega-3 Total': 0.6,
        ALA: 0.6,
        'Omega-6 Total': 4.4,
        LA: 4.4
    },
    proteins_and_aminos: {
        'Total Protein': 16.6,
        Tryptophan: 0.216,
        Threonine: 0.664,
        Isoleucine: 0.83,
        Leucine: 1.394,
        Lysine: 1.096,
        Methionine: 0.208,
        Cystine: 0.208,
        Phenylalanine: 0.88,
        Tyrosine: 0.631,
        Valine: 0.863,
        Histidine: 0.398,
        Alanine: 0.747,
        Arginine: 1.212,
        'Aspartic Acid': 1.992,
        'Glutamic Acid': 3.154,
        Glycine: 0.714,
        Proline: 0.896,
        Serine: 0.863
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
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.16,
        'Vitamin B2 (Riboflavin)': 0.285,
        'Vitamin B3 (Niacin)': 0.4,
        'Vitamin B5 (Pantothenic Acid)': 0.4,
        'Vitamin B6': 0.23,
        'Vitamin B7 (Biotin)': 20,
        'Vitamin B9 (Folate DFE)': 54,
        'Vitamin C': 1.7,
        'Vitamin E Total': 0.85,
        'Alpha-Tocopherol': 0.13,
        'Gamma-Tocopherol': 0.68,
        'Vitamin K1': 33,
        Choline: 56
    },
    minerals: {
        Calcium: 102,
        Iron: 5.1,
        Magnesium: 86,
        Phosphorus: 245,
        Potassium: 515,
        Sodium: 1,
        Zinc: 1.15,
        Copper: 0.41,
        Manganese: 0.52,
        Selenium: 17.8,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 100,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 149,
        Chloride: 5
    },
    cellular_bioactives: {
        Inositol: 60,
        Spermidine: 8,
        'Coenzyme Q10': 0.5
    },
    antinutrients: {
        'Phytic Acid': 700,
        'Oxalic Acid': 20,
        Lectins: 1,
        Goitrogens: 1,
        Tannins: 100,
        Saponins: 1200,
        'Trypsin Inhibitors': 1
    },
    antioxidants: {
        'Total Polyphenols': 120,
        'Total Flavonoids': 70,
        Isoflavones: 65,
        Quercetin: 0.2,
        Lignans: 0.2,
        Glutathione: 2
    },
    contaminants: {
        'Inorganic Arsenic': 0.5,
        Cadmium: 1,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.9,
        Iron: 0.06,
        Zinc: 0.2,
        Calcium: 0.25
    }
};
