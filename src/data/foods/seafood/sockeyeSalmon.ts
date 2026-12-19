import type { SparseFoodProfile } from '../../../types/food.ts';

export const sockeyeSalmon: SparseFoodProfile = {
    id: 'sockeye_salmon',
    displayName: 'Sockeye Salmon, Wild (Cooked)',
    aliases: ['sockeye salmon', 'sockeye', 'red salmon', 'wild salmon', 'vildlax'],
    insights: {
        family: 'Oncorhynchus nerka (wild oily fish)',
        tags: ['Astaxanthin', 'EPA and DHA', 'Vitamin D', 'B12'],
        superpower:
            'Wild sockeye is among the richest sources of astaxanthin (the red pigment) plus marine omega-3 and vitamin D.',
        nuance: 'Leaner than farmed Atlantic salmon, so slightly less omega-3 per serving; contaminant levels are low.',
        prepTip: 'Cook gently to medium; it dries out faster than farmed salmon.'
    },
    general: {
        Calories: 216,
        Water: 62
    },
    lipids: {
        'Total Fat': 10.9,
        'Saturated Fat': 2,
        'Myristic Acid (C14:0)': 300,
        'Palmitic Acid (C16:0)': 1140,
        'Stearic Acid (C18:0)': 300,
        'Monounsaturated Fat': 4.8,
        'Oleic Acid (C18:1)': 2.88,
        'Palmitoleic Acid (C16:1)': 0.48,
        'Polyunsaturated Fat': 2.5,
        'Trans Fat': 0.11,
        Cholesterol: 87,
        Phosphatidylcholine: 462,
        Phosphatidylethanolamine: 199,
        Phosphatidylserine: 65,
        Sphingomyelin: 65,
        Plasmalogens: 32,
        'Omega-3 Total': 1.6,
        ALA: 0.1,
        EPA: 0.6,
        DHA: 0.7,
        DPA: 0.2,
        'Omega-6 Total': 0.3,
        LA: 0.2,
        AA: 0.1
    },
    proteins_and_aminos: {
        'Total Protein': 27.3,
        Tryptophan: 0.308,
        Threonine: 1.201,
        Isoleucine: 1.256,
        Leucine: 2.211,
        Lysine: 2.512,
        Methionine: 0.811,
        Cystine: 0.3,
        Phenylalanine: 1.065,
        Tyrosine: 0.928,
        Valine: 1.392,
        Histidine: 0.792,
        Alanine: 1.638,
        Arginine: 1.638,
        'Aspartic Acid': 2.785,
        'Glutamic Acid': 4.068,
        Glycine: 1.31,
        Proline: 0.956,
        Serine: 1.092
    },
    biogenic_amines: {
        Histamine: 1,
        Tyramine: 0.3
    },
    nucleic_acids_and_purines: {
        'Total Purines': 250
    },
    vitamins: {
        'Vitamin B12': 5,
        'Vitamin D Total': 12,
        'Vitamin D3 (Cholecalciferol)': 12
    },
    minerals: {
        Iodine: 5,
        Molybdenum: 2,
        Fluoride: 20,
        Sulfur: 259,
        Chloride: 75
    },
    cellular_bioactives: {
        Inositol: 15
    },
    contaminants: {
        Mercury: 3,
        'Inorganic Arsenic': 0.5,
        Cadmium: 1,
        Lead: 0.5
    },
    antioxidants: {
        Astaxanthin: 4
    },
    absorption: {
        'Total Protein': 0.94,
        Iron: 0.18,
        'Vitamin D Total': 0.8,
        'Vitamin B12': 0.4
    }
};
