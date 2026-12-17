import type { NutrientGuide } from './nutrientGuides.ts';

export const VITAMIN_GUIDES: Record<string, NutrientGuide> = {
    'Vitamin D Total': {
        does: 'Lets the gut absorb calcium and phosphate, and supports bones, muscles and the immune system. The skin makes it from sunlight. D3 raises blood levels more effectively than D2.',
        low: 'Tiredness, muscle weakness, bone pain. Severe lack causes rickets in children and soft bones in adults.',
        high: 'Almost always from supplements: high blood calcium, nausea, kidney damage.',
        tips: 'Eat it with some fat. In northern winters the sun is too weak to make much.',
        foods: 'Oily fish, cod liver oil, egg yolk, fortified milk, UV-exposed mushrooms.'
    },
    'Vitamin B12': {
        does: 'Needed for healthy nerves, red blood cells and DNA.',
        low: 'Fatigue, numbness or tingling, memory problems, anaemia. Nerve damage can become permanent.',
        high: 'No upper limit has been set.',
        tips: 'Naturally found in animal foods, so vegans need fortified food or a supplement. Absorption can fall with age and with metformin or acid reducers.',
        foods: 'Clams, liver, sardines, salmon, beef, eggs, dairy.'
    },
    'Vitamin B9 (Folate DFE)': {
        does: 'Builds DNA and new cells. Especially important before and during early pregnancy.',
        low: 'Anaemia, tiredness, mouth sores. In pregnancy it raises the risk of neural tube defects.',
        high: 'Large doses of folic acid supplements can hide a B12 deficiency.',
        tips: 'Sensitive to heat and leaches into cooking water, so steam or eat some raw.',
        foods: 'Liver, spinach, lentils, beans, asparagus, broccoli.'
    },
    'Vitamin C': {
        does: 'Makes collagen, works as an antioxidant and increases iron absorption from plants.',
        low: 'Slow wound healing, bleeding gums, easy bruising. Severe lack is scurvy.',
        high: 'Large supplement doses can cause diarrhoea and, in some people, kidney stones.',
        tips: 'Heat and long storage reduce it. Eat it with plant sources of iron.',
        foods: 'Peppers, kiwi, citrus, strawberries, broccoli, potatoes.'
    },
    'Vitamin A Total': {
        does: 'Vision, especially in dim light, plus skin and immunity. Covers retinol from animal foods and carotenoids from plants, which the body converts as needed. Lutein, zeaxanthin and lycopene are carotenoids that do not become vitamin A.',
        low: 'Night blindness, dry eyes, more infections.',
        high: 'Too much retinol can damage the liver and harm an unborn child. Carotenoids from food do not cause this.',
        tips: 'Absorbed with fat. Cooking and chopping free more carotenoids from vegetables.',
        foods: 'Liver, eggs, dairy, carrots, sweet potato, spinach.'
    },
    Choline: {
        does: 'Builds cell membranes, makes the signal substance acetylcholine and helps the liver export fat.',
        low: 'Fatty liver and muscle damage.',
        high: 'Fishy body odour, sweating, low blood pressure, mostly from supplements.',
        tips: 'Egg yolk is one of the richest everyday sources.',
        foods: 'Eggs, liver, fish, meat, soybeans.'
    },
    'Vitamin B6': {
        does: 'Handles amino acids and helps make haemoglobin and signal substances such as serotonin.',
        low: 'Cracked lips, rashes, low mood, anaemia.',
        high: 'Long-term high-dose supplements can cause nerve damage.',
        tips: 'Widespread in food, so lack is uncommon.',
        foods: 'Poultry, fish, potatoes, bananas, chickpeas.'
    },
    'Vitamin B1 (Thiamine)': {
        does: 'Turns carbohydrate into energy and supports nerves and heart.',
        low: 'Fatigue and poor concentration. Severe lack is beriberi. Heavy alcohol use raises the risk.',
        high: 'No upper limit has been set.',
        tips: 'Destroyed by long heating and lost in cooking water.',
        foods: 'Pork, whole grains, legumes, sunflower seeds.'
    },
    'Vitamin B2 (Riboflavin)': {
        does: 'Part of the enzymes that release energy from food.',
        low: 'Cracked corners of the mouth, sore throat, irritated eyes.',
        high: 'No upper limit. Surplus colours urine bright yellow.',
        tips: 'Light breaks it down.',
        foods: 'Dairy, eggs, liver, almonds, mushrooms.'
    },
    'Vitamin B3 (Niacin)': {
        does: 'Becomes NAD, which cells need for energy and repair.',
        low: 'Rash in sunlight, diarrhoea, confusion (pellagra).',
        high: 'Supplements can cause flushing and, at high doses, liver damage.',
        tips: 'The body can also make some from the amino acid tryptophan.',
        foods: 'Chicken, tuna, beef, peanuts, mushrooms.'
    },
    'Vitamin E Total': {
        does: 'An antioxidant that protects cell membranes. It is eight compounds: four tocopherols and four tocotrienols. The body mainly keeps alpha-tocopherol, and only that form counts towards the requirement. Gamma-tocopherol is common in food, and tocotrienols are still being studied.',
        low: 'Rare. Mostly seen when fat absorption is impaired: nerve and muscle problems.',
        high: 'High-dose supplements can increase bleeding risk.',
        tips: 'Comes with fat. Cold-pressed oils, nuts and seeds are good sources.',
        foods: 'Sunflower seeds, almonds, hazelnuts, wheat germ oil, avocado.'
    },
    'Vitamin K1': {
        does: 'Needed for blood clotting and for proteins used by bone.',
        low: 'Easy bruising and bleeding.',
        high: 'No upper limit from food.',
        tips: 'On warfarin, keep your intake steady and talk to your doctor before changing it.',
        foods: 'Kale, spinach, broccoli, parsley, cabbage.'
    },
    'Vitamin K2 (MK-4)': {
        does: 'A form of vitamin K linked to bone and blood vessel health. Research is still developing.',
        low: 'No separate deficiency is defined.',
        high: 'No upper limit has been set.',
        tips: 'Found mainly in animal foods.',
        foods: 'Egg yolk, chicken, butter, liver.'
    },
    'Vitamin K2 (MK-7)': {
        does: 'A longer-lasting form of vitamin K2, linked to bone and blood vessel health.',
        low: 'No separate deficiency is defined.',
        high: 'No upper limit. It also interferes with warfarin.',
        tips: 'Made by bacteria during fermentation.',
        foods: 'Natto is by far the richest, then some cheeses.'
    },
    'Vitamin K2 (MK-9)': {
        does: 'A bacterial form of vitamin K2. Much less studied than MK-7.',
        low: 'No separate deficiency is defined.',
        high: 'No upper limit has been set.',
        tips: 'Gut bacteria also make some.',
        foods: 'Hard and soft fermented cheeses.'
    },
    'Vitamin B5 (Pantothenic Acid)': {
        does: 'Builds coenzyme A, used to make and burn fats.',
        low: 'Very rare: fatigue and burning feet.',
        high: 'No upper limit. Very large doses can upset the stomach.',
        tips: 'Found in almost all food.',
        foods: 'Liver, mushrooms, sunflower seeds, chicken, avocado.'
    },
    'Vitamin B7 (Biotin)': {
        does: 'Helps enzymes that handle fat, sugar and amino acids.',
        low: 'Rare: thinning hair, rash.',
        high: 'No upper limit, but supplements can distort blood test results.',
        tips: 'Raw egg white blocks it. Cooking removes the problem.',
        foods: 'Eggs, liver, peanuts, salmon.'
    },
    Betaine: {
        does: 'Helps recycle homocysteine and protects cells against water stress. Not an essential vitamin.',
        low: 'No deficiency is defined.',
        high: 'High doses can raise cholesterol.',
        tips: 'The body can also make it from choline.',
        foods: 'Beetroot, spinach, wheat bran, quinoa.'
    },
    'Vitamin U (S-Methylmethionine)': {
        does: 'Not a true vitamin. A compound from cabbage-family plants, studied for the stomach lining with limited evidence.',
        low: 'No deficiency is defined.',
        high: 'No upper limit has been set.',
        tips: 'Heat reduces it.',
        foods: 'Cabbage juice, broccoli, kohlrabi.'
    }
};
