import type { SparseFoodProfile } from '../../../types/food.ts';

export const poppySeeds: SparseFoodProfile = {
    id: 'poppy_seeds',
    displayName: 'Poppy Seeds (Dry)',
    aliases: ['poppy seeds', 'poppy seed', 'vallmofrön', 'vallmofro'],
    insights: {
        family: 'Papaver somniferum (Papaveraceae, Seed)',
        tags: ['Calcium', 'Manganese', 'Linoleic Acid', 'Fiber'],
        superpower:
            'Extremely calcium-dense (about 1440 mg per 100 g), plus iron, magnesium, zinc, manganese and fiber.',
        nuance: 'Residual opium alkaloids (morphine, codeine) on the seed can cause a positive drug test after large intakes; oxalate and phytate lower calcium uptake.',
        prepTip:
            'Grind or toast lightly to release flavor and improve digestibility; store cool because the oils turn rancid.'
    },
    general: {
        Calories: 525,
        Water: 6
    },
    carbohydrates: {
        'Total Carbohydrates': 28.1,
        'Soluble Fiber': 2,
        'Insoluble Fiber': 17.5,
        'Total Sugars': 2.9
    },
    lipids: {
        'Total Fat': 41.6,
        'Saturated Fat': 4.5,
        'Monounsaturated Fat': 5.5,
        'Oleic Acid (C18:1)': 4.95,
        'Polyunsaturated Fat': 28.6,
        Phytosterols: 180,
        'Beta-Sitosterol': 108,
        Campesterol: 36,
        Stigmasterol: 18,
        'Omega-3 Total': 0.3,
        ALA: 0.3,
        'Omega-6 Total': 28,
        LA: 28
    },
    proteins_and_aminos: {
        'Total Protein': 18,
        Tryptophan: 0.216,
        Threonine: 0.72,
        Isoleucine: 0.72,
        Leucine: 1.26,
        Lysine: 1.134,
        Methionine: 0.324,
        Cystine: 0.324,
        Phenylalanine: 0.72,
        Tyrosine: 0.54,
        Valine: 0.99,
        Histidine: 0.45,
        Alanine: 1.08,
        Arginine: 1.62,
        'Aspartic Acid': 1.62,
        'Glutamic Acid': 3.06,
        Glycine: 1.08,
        Proline: 0.9,
        Serine: 0.9
    },
    nucleic_acids_and_purines: {
        'Total Purines': 100
    },
    vitamins: {
        'Vitamin B1 (Thiamine)': 0.85,
        'Vitamin B2 (Riboflavin)': 0.1,
        'Vitamin B3 (Niacin)': 0.9,
        'Vitamin B9 (Folate DFE)': 82
    },
    minerals: {
        Calcium: 1438,
        Iron: 9.8,
        Magnesium: 347,
        Phosphorus: 870,
        Potassium: 719,
        Sodium: 26,
        Zinc: 10.2,
        Copper: 1.6,
        Manganese: 6.7,
        Selenium: 13.5,
        Sulfur: 162,
        Chloride: 39
    },
    antinutrients: {
        'Phytic Acid': 2000,
        'Oxalic Acid': 150,
        Lectins: 1,
        Tannins: 100,
        Saponins: 50,
        'Trypsin Inhibitors': 0.5
    },
    antioxidants: {
        'Total Polyphenols': 100
    },
    absorption: {
        'Total Protein': 0.75,
        Iron: 0.05,
        Zinc: 0.15,
        Calcium: 0.2
    }
};
