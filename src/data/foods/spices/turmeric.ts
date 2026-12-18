import type { SparseFoodProfile } from '../../../types/food.ts';

export const turmeric: SparseFoodProfile = {
    id: 'turmeric',
    displayName: 'Turmeric (Ground)',
    aliases: ['turmeric', 'turmeric powder', 'ground turmeric', 'gurkmeja'],
    insights: {
        family: 'Curcuma longa (Zingiberaceae, Spice)',
        tags: ['Curcumin', 'Manganese', 'Iron', 'Anti-Inflammatory'],
        superpower: 'Contains about 3000 mg curcumin per 100 g, plus manganese, iron and potassium.',
        nuance: 'Curcumin is poorly absorbed alone; may interact with blood thinners and lead contamination has been found in some imports.',
        prepTip: 'Combine with black pepper and fat to raise curcumin absorption many-fold.'
    },
    general: {
        Calories: 312,
        Water: 12.8
    },
    carbohydrates: {
        'Total Carbohydrates': 67.1,
        'Soluble Fiber': 5.7,
        'Insoluble Fiber': 17,
        'Total Sugars': 3.2
    },
    lipids: {
        'Total Fat': 3.3
    },
    proteins_and_aminos: {
        'Total Protein': 9.7,
        Tryptophan: 0.116,
        Threonine: 0.388,
        Isoleucine: 0.388,
        Leucine: 0.679,
        Lysine: 0.611,
        Methionine: 0.175,
        Cystine: 0.175,
        Phenylalanine: 0.388,
        Tyrosine: 0.291,
        Valine: 0.533,
        Histidine: 0.242,
        Alanine: 0.582,
        Arginine: 0.873,
        'Aspartic Acid': 0.873,
        'Glutamic Acid': 1.649,
        Glycine: 0.582,
        Proline: 0.485,
        Serine: 0.485
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B3 (Niacin)': 5.1,
        'Vitamin B6': 1.8,
        'Vitamin B9 (Folate DFE)': 20,
        'Vitamin C': 25.9,
        'Vitamin E Total': 4.4,
        'Vitamin K1': 13.4
    },
    minerals: {
        Calcium: 168,
        Iron: 55,
        Magnesium: 208,
        Phosphorus: 299,
        Potassium: 2080,
        Sodium: 27,
        Zinc: 4.5,
        Copper: 1.3,
        Manganese: 19.8,
        Selenium: 6.2,
        Sulfur: 87,
        Chloride: 40.5
    },
    antinutrients: {
        'Phytic Acid': 300,
        'Oxalic Acid': 1000,
        Tannins: 100,
        Saponins: 20
    },
    antioxidants: {
        'Total Polyphenols': 3000,
        Curcumin: 3000,
        'Total Flavonoids': 50
    },
    contaminants: {
        Lead: 100
    },
    absorption: {
        'Total Protein': 0.8,
        Iron: 0.05,
        Zinc: 0.2
    }
};
