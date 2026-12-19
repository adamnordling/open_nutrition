import type { SparseFoodProfile } from '../../../types/food.ts';

export const salmonRoe: SparseFoodProfile = {
    id: 'salmon_roe',
    displayName: 'Salmon Roe (Ikura)',
    aliases: ['salmon roe', 'ikura', 'fish roe', 'roe', 'red caviar', 'löjrom', 'rom'],
    insights: {
        family: 'Oncorhynchus spp. eggs',
        tags: ['DHA', 'Choline', 'Vitamin B12', 'Vitamin D'],
        superpower:
            'Dense in phospholipid-bound EPA and DHA, with choline, B12, vitamin D and vitamin A in an easily absorbed form.',
        nuance: 'High in sodium (cured) and cholesterol; keep servings small.',
        prepTip: 'Eat cold on rice, toast or eggs; use within days of opening.'
    },
    general: {
        Calories: 272,
        Water: 48.4
    },
    carbohydrates: {
        'Total Carbohydrates': 0.2
    },
    lipids: {
        'Total Fat': 15.6,
        'Saturated Fat': 2.4,
        'Myristic Acid (C14:0)': 360,
        'Palmitic Acid (C16:0)': 1368,
        'Stearic Acid (C18:0)': 360,
        'Monounsaturated Fat': 3.4,
        'Oleic Acid (C18:1)': 2.04,
        'Palmitoleic Acid (C16:1)': 0.34,
        'Polyunsaturated Fat': 5,
        'Trans Fat': 0.16,
        Cholesterol: 480,
        Phosphatidylcholine: 3000,
        Phosphatidylethanolamine: 1290,
        Phosphatidylserine: 420,
        Sphingomyelin: 420,
        Plasmalogens: 210,
        'Omega-3 Total': 3.6,
        ALA: 0.2,
        EPA: 1.2,
        DHA: 1.9,
        DPA: 0.3,
        'Omega-6 Total': 0.7,
        LA: 0.4,
        AA: 0.3
    },
    proteins_and_aminos: {
        'Total Protein': 32.6,
        Tryptophan: 0.368,
        Threonine: 1.434,
        Isoleucine: 1.5,
        Leucine: 2.641,
        Lysine: 2.999,
        Methionine: 0.968,
        Cystine: 0.359,
        Phenylalanine: 1.271,
        Tyrosine: 1.108,
        Valine: 1.663,
        Histidine: 0.945,
        Alanine: 1.956,
        Arginine: 1.956,
        'Aspartic Acid': 3.325,
        'Glutamic Acid': 4.857,
        Glycine: 1.565,
        Proline: 1.141,
        Serine: 1.304
    },
    biogenic_amines: {
        Histamine: 1,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 300
    },
    vitamins: {
        'Vitamin A Total': 330,
        Retinol: 330,
        'Vitamin B1 (Thiamine)': 0.42,
        'Vitamin B2 (Riboflavin)': 0.55,
        'Vitamin B9 (Folate DFE)': 100,
        'Vitamin B12': 47,
        'Vitamin C': 6,
        'Vitamin D Total': 44,
        'Vitamin D3 (Cholecalciferol)': 44,
        'Vitamin E Total': 9.1,
        'Alpha-Tocopherol': 9.1,
        Choline: 335
    },
    minerals: {
        Calcium: 94,
        Iron: 2,
        Magnesium: 95,
        Phosphorus: 530,
        Potassium: 210,
        Sodium: 910,
        Zinc: 2.1,
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 310,
        Chloride: 1365
    },
    cellular_bioactives: {
        'Coenzyme Q10': 4,
        Inositol: 15
    },
    contaminants: {
        Mercury: 3,
        'Inorganic Arsenic': 0.5,
        Cadmium: 1,
        Lead: 0.5
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.18,
        Zinc: 0.35,
        'Vitamin B12': 0.4
    }
};
