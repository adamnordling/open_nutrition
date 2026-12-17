import type { NutrientGuide } from './nutrientGuides.ts';

export const MINERAL_GUIDES: Record<string, NutrientGuide> = {
    Magnesium: {
        does: 'Used by hundreds of enzymes, for energy, muscles, nerves and bone.',
        low: 'Cramps, fatigue, weakness, irregular heartbeat.',
        high: 'The upper limit applies to supplements, not food. Too much from supplements causes diarrhoea.',
        tips: 'Whole foods keep far more than refined ones.',
        foods: 'Pumpkin seeds, almonds, spinach, legumes, dark chocolate, whole grains.'
    },
    Potassium: {
        does: 'Balances fluid, carries nerve signals and helps keep blood pressure down.',
        low: 'Weakness, cramps, constipation.',
        high: 'Rare from food. Risky with kidney disease or some blood pressure drugs.',
        tips: 'Boiling moves much of it into the water.',
        foods: 'Potatoes, beans, bananas, yoghurt, leafy greens.'
    },
    Calcium: {
        does: 'Builds bones and teeth, and is needed for muscle contraction and clotting.',
        low: 'Weaker bones over many years.',
        high: 'Mostly from supplements: kidney stones, constipation.',
        tips: 'Vitamin D improves absorption. Oxalate in spinach blocks much of it.',
        foods: 'Dairy, sardines with bones, kale, calcium-set tofu.'
    },
    Iron: {
        does: 'Carries oxygen in blood and muscle.',
        low: 'Tiredness, breathlessness, pale skin, hair loss.',
        high: 'Damages organs over time. Do not supplement without a blood test.',
        tips: 'Iron from meat absorbs best. Vitamin C helps plant iron, while tea and coffee reduce it.',
        foods: 'Liver, red meat, mussels, lentils, pumpkin seeds.'
    },
    Zinc: {
        does: 'Immunity, wound healing, growth, taste and smell.',
        low: 'Frequent infections, slow healing, poor taste, hair loss.',
        high: 'Long-term excess lowers copper.',
        tips: 'Phytate in grains and legumes reduces absorption. Soaking helps.',
        foods: 'Oysters, beef, pumpkin seeds, cheese, chickpeas.'
    },
    Iodine: {
        does: 'Makes thyroid hormones, which set your metabolism. Vital in pregnancy.',
        low: 'Goitre, tiredness, feeling cold.',
        high: 'Can also disturb the thyroid. Seaweed can contain very large amounts.',
        tips: 'Specialty salts are often not iodised. Check the label.',
        foods: 'Fish, dairy, eggs, iodised salt.'
    },
    Selenium: {
        does: 'Part of antioxidant enzymes and thyroid hormone activation.',
        low: 'Muscle weakness and poorer immunity.',
        high: 'Hair and nail loss. Brazil nuts alone can take you over.',
        tips: 'One or two Brazil nuts cover a day.',
        foods: 'Brazil nuts, fish, meat, eggs.'
    },
    Sodium: {
        does: 'Balances fluid and carries nerve signals.',
        low: 'Rare from diet. Possible with heavy sweating or illness.',
        high: 'Raises blood pressure. The most common excess.',
        tips: 'Most comes from processed food rather than the salt shaker.',
        foods: 'Salt, bread, cheese, cured meat, sauces.'
    },
    Phosphorus: {
        does: 'Builds bone with calcium and forms the energy carrier ATP.',
        low: 'Rare.',
        high: 'A concern mainly with kidney disease.',
        tips: 'Phosphate additives are absorbed almost completely.',
        foods: 'Meat, fish, dairy, seeds, legumes.'
    },
    Copper: {
        does: 'Helps use iron, build connective tissue and protect against oxidation.',
        low: 'Anaemia, low white blood cells, nerve problems.',
        high: 'Stomach upset. Long-term excess harms the liver.',
        tips: 'High zinc supplements can cause a lack.',
        foods: 'Liver, shellfish, cashews, sesame, dark chocolate.'
    },
    Manganese: {
        does: 'Helps enzymes in bone building and metabolism.',
        low: 'Very rare.',
        high: 'Harmful to nerves, mainly from industrial exposure or water.',
        tips: 'Plant foods supply plenty.',
        foods: 'Whole grains, nuts, tea, leafy greens.'
    }
};
