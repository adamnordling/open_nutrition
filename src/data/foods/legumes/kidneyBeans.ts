import type { SparseFoodProfile } from '../../../types/food.ts';

export const kidneyBeans: SparseFoodProfile = {
    id: 'kidney_beans',
    displayName: 'Kidney Beans (Boiled)',
    aliases: ['kidney beans', 'kidney bean', 'red kidney beans', 'röda bönor', 'kidneybönor'],
    insights: {
        family: 'Phaseolus vulgaris (Fabaceae, Legume)',
        tags: ['Fiber', 'Folate', 'Iron', 'Resistant Starch'],
        superpower: 'A fiber-rich bean (about 6 g) with good folate, iron and slow-digesting starch.',
        nuance: 'Raw or undercooked kidney beans contain high levels of toxic lectins (phytohaemagglutinin): boil hard for 10 minutes; slow cookers can be too cool.',
        prepTip: 'Soak, drain and boil vigorously before simmering.'
    },
    general: {
        Calories: 127,
        Water: 66.9
    },
    carbohydrates: {
        'Total Carbohydrates': 22.8,
        'Soluble Fiber': 1.6,
        GOS: 3,
        'Insoluble Fiber': 4.8,
        Starch: 12,
        'Resistant Starch': 3,
        'Total Sugars': 0.3,
        Sucrose: 0.1,
        Glucose: 0.1,
        Fructose: 0.1
    },
    lipids: {
        'Total Fat': 0.5,
        'Saturated Fat': 0.07,
        'Monounsaturated Fat': 0.04,
        'Oleic Acid (C18:1)': 0.036,
        'Polyunsaturated Fat': 0.2,
        Phytosterols: 30,
        'Beta-Sitosterol': 18,
        Campesterol: 6,
        Stigmasterol: 5,
        'Omega-3 Total': 0.1,
        ALA: 0.1,
        'Omega-6 Total': 0.1,
        LA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 8.7,
        Tryptophan: 0.104,
        Threonine: 0.339,
        Isoleucine: 0.409,
        Leucine: 0.687,
        Lysine: 0.6,
        Methionine: 0.096,
        Cystine: 0.104,
        Phenylalanine: 0.461,
        Tyrosine: 0.244,
        Valine: 0.47,
        Histidine: 0.244,
        Alanine: 0.365,
        Arginine: 0.67,
        'Aspartic Acid': 1.044,
        'Glutamic Acid': 1.479,
        Glycine: 0.348,
        Proline: 0.391,
        Serine: 0.478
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
        'Vitamin B1 (Thiamine)': 0.16,
        'Vitamin B2 (Riboflavin)': 0.06,
        'Vitamin B3 (Niacin)': 0.6,
        'Vitamin B5 (Pantothenic Acid)': 0.22,
        'Vitamin B6': 0.12,
        'Vitamin B7 (Biotin)': 4,
        'Vitamin B9 (Folate DFE)': 130,
        'Vitamin C': 1.2,
        'Vitamin E Total': 0.03,
        'Gamma-Tocopherol': 0.02,
        'Vitamin K1': 8.4,
        Choline: 30
    },
    minerals: {
        Calcium: 28,
        Iron: 2.2,
        Magnesium: 45,
        Phosphorus: 142,
        Potassium: 403,
        Sodium: 1,
        Zinc: 1.07,
        Copper: 0.22,
        Manganese: 0.45,
        Selenium: 1.2,
        Iodine: 1,
        Chromium: 2,
        Molybdenum: 100,
        Fluoride: 10,
        Boron: 0.7,
        Silicon: 2,
        Sulfur: 78,
        Chloride: 5
    },
    cellular_bioactives: {
        Inositol: 100,
        Spermidine: 3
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
        'Total Polyphenols': 280,
        'Total Flavonoids': 70,
        Anthocyanins: 5,
        Quercetin: 0.3,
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
