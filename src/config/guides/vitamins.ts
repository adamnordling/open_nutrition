import type { GuideMap } from './types.ts';

export const VITAMINS: GuideMap = {
    'Vitamin A Total': {
        about: 'A fat-soluble vitamin needed for vision (especially in dim light), skin, the lining of the airways and gut, immunity and growth. The total is counted as retinol activity equivalents (RAE): retinol from animal foods, plus the carotenoids from plants that the body turns into retinol as needed.',
        low: 'Night blindness, dry eyes, dry skin and more infections. A leading cause of childhood blindness worldwide.',
        high: 'Only retinol builds up to harmful levels: headache, liver damage, and harm to an unborn child. Carotenoids from food do not cause this.',
        tips: 'Eat with some fat. Cooking and chopping vegetables frees more carotenoids.',
        sources:
            'Beef liver 9400; Sweet potato, baked 960; Carrot 835; Kale, cooked 680; Butter 680; Spinach, cooked 520; Egg 160'
    },
    Retinol: {
        about: 'The ready-made form of vitamin A, found only in animal foods. The body uses it directly, with no conversion.',
        low: 'Not a concern on its own if you eat enough carotenoid-rich plants and convert them well.',
        high: 'The form that can cause poisoning. Liver every day can exceed the limit. Take care in pregnancy.',
        tips: 'A portion of liver once a week or less is plenty.',
        sources: 'Cod liver oil 30000; Beef liver 9400; Butter 680; Cheddar 330; Egg yolk 380; Mackerel 50'
    },
    'Alpha-Carotene': {
        about: 'An orange plant pigment that the body can turn into vitamin A, about half as efficiently as beta-carotene. Also an antioxidant.',
        low: 'No deficiency of its own.',
        high: 'No known harm from food.',
        tips: 'Cook orange vegetables and add a little fat.',
        sources: 'Pumpkin, canned 4800; Carrot 3500; Butternut squash 830; Plantain 440; Tomato 100'
    },
    'Beta-Carotene': {
        about: 'The most important plant source of vitamin A. The body converts only as much as it needs.',
        low: 'No deficiency of its own, but low intake can mean too little vitamin A if you eat few animal foods.',
        high: 'Very high intake turns skin orange, which is harmless. High-dose supplements raised lung cancer risk in smokers.',
        tips: 'Absorption is much better from cooked, chopped food eaten with fat.',
        sources:
            'Sweet potato, baked 11500; Carrot 8300; Kale, cooked 8100; Spinach, cooked 6300; Butternut squash 4200; Cantaloupe 2000'
    },
    'Beta-Cryptoxanthin': {
        about: 'A carotenoid from orange fruit that converts to vitamin A. It is absorbed better from food than most carotenoids.',
        low: 'No deficiency of its own.',
        high: 'No known harm from food.',
        tips: 'Fruit and red pepper are the main sources.',
        sources: 'Butternut squash 3100; Persimmon 1450; Papaya 590; Red pepper 490; Tangerine 410; Orange 120'
    },
    'Lutein & Zeaxanthin': {
        about: 'Two yellow carotenoids that collect in the centre of the retina, where they filter blue light and protect against oxidation. They do not become vitamin A.',
        low: 'Linked to a higher risk of age-related macular degeneration.',
        high: 'No known harm from food.',
        tips: 'Leafy greens cooked with oil, or eggs, whose fat helps absorption.',
        sources: 'Kale, cooked 18000; Spinach, cooked 11300; Parsley 5600; Peas 2500; Broccoli 1400; Egg yolk 1100'
    },
    Lycopene: {
        about: 'The red pigment of tomatoes and watermelon. An antioxidant studied for prostate and heart health. It does not become vitamin A.',
        low: 'No deficiency is defined.',
        high: 'No known harm from food.',
        tips: 'Cooked and concentrated tomato gives far more than raw, especially with oil.',
        sources:
            'Tomato paste 28800; Ketchup 12000; Passata 14000; Watermelon 4500; Pink grapefruit 1400; Tomato, raw 2600'
    },
    'Vitamin B1 (Thiamine)': {
        about: 'A water-soluble B vitamin that the body needs to turn carbohydrate into energy. Nerves, brain and heart depend on it. Only a few weeks of stores are held.',
        low: 'Fatigue, irritability and poor concentration. Severe lack causes beriberi or, with heavy drinking, Wernicke-Korsakoff syndrome.',
        high: 'No upper limit has been set. Surplus leaves in urine.',
        tips: 'Destroyed by long heating and lost into cooking water.',
        sources:
            'Nutritional yeast 11; Sunflower seeds 1.48; Macadamia 1.2; Pork loin 0.9; Green peas 0.27; Black beans 0.24'
    },
    'Vitamin B2 (Riboflavin)': {
        about: 'Forms the coenzymes FAD and FMN, which release energy from food and help recycle antioxidants and other B vitamins.',
        low: 'Cracked corners of the mouth, sore throat, red tongue, irritated eyes.',
        high: 'No upper limit. Surplus colours urine bright yellow.',
        tips: 'Light destroys it, so milk in clear bottles loses some.',
        sources: 'Beef liver 3.4; Almonds 1.14; Egg 0.46; Mushrooms 0.4; Mackerel 0.38; Milk 0.18'
    },
    'Vitamin B3 (Niacin)': {
        about: 'Becomes NAD and NADP, which carry electrons in hundreds of reactions: making energy, repairing DNA and building fats. The body can also make some from tryptophan.',
        low: 'Pellagra: rash in sunlight, diarrhoea and confusion.',
        high: 'Supplements can cause flushing and, at high doses, liver damage. Food does not.',
        tips: 'Stable to heat. Nixtamalised corn releases niacin that is otherwise locked away.',
        sources: 'Beef liver 17; Yellowfin tuna 18; Chicken breast 13.7; Peanuts 12; Salmon 8; Mushrooms 3.6'
    },
    'Vitamin B5 (Pantothenic Acid)': {
        about: 'The core of coenzyme A, needed to burn and build fats and to make cholesterol, hormones and acetylcholine.',
        low: 'Very rare: fatigue and burning feet.',
        high: 'No upper limit. Very large doses can upset the stomach.',
        tips: 'Present in nearly all food. Freezing and canning reduce it.',
        sources: 'Beef liver 7.2; Sunflower seeds 7; Shiitake, dried 21; Mushrooms 1.5; Avocado 1.4; Chicken 1'
    },
    'Vitamin B6': {
        about: 'Helps more than 100 enzymes, mostly handling amino acids. Needed for haemoglobin, immunity and signal substances such as serotonin, dopamine and GABA.',
        low: 'Cracked lips, rashes, low mood, confusion, anaemia.',
        high: 'Long-term high-dose supplements cause nerve damage with numbness.',
        tips: 'Widespread in food. Some is lost in cooking water.',
        sources:
            'Pistachios 1.7; Sunflower seeds 1.35; Beef liver 1.1; Salmon 0.8; Chicken breast 0.6; Potato 0.3; Banana 0.37'
    },
    'Vitamin B7 (Biotin)': {
        about: 'Attaches to enzymes that make glucose and fatty acids and break down certain amino acids. Gut bacteria make some.',
        low: 'Rare: thinning hair, red rash, tiredness.',
        high: 'No upper limit, but supplements can distort thyroid and heart blood tests.',
        tips: 'Raw egg white binds biotin. Cooking removes the problem.',
        sources: 'Beef liver 31; Egg yolk 55; Peanuts 17; Sunflower seeds 7; Salmon 5; Almonds 4'
    },
    'Vitamin B9 (Folate DFE)': {
        about: 'Carries single carbon units used to build DNA, make new cells and recycle homocysteine. Vital just before and during early pregnancy. DFE adjusts for folic acid being absorbed better than food folate.',
        low: 'Large-celled anaemia, tiredness, mouth sores. In pregnancy, neural tube defects.',
        high: 'Much folic acid from supplements can hide a B12 deficiency.',
        tips: 'Heat and water destroy much of it. Steam, or eat some greens raw.',
        sources: 'Beef liver 290; Spinach 194; Lentils, cooked 181; Chickpeas, cooked 172; Asparagus 149; Broccoli 63'
    },
    'Vitamin B12': {
        about: 'Contains cobalt and is made only by bacteria. Needed for the myelin around nerves, for red blood cells and for DNA. The liver stores several years of it.',
        low: 'Fatigue, tingling, poor memory, anaemia. Nerve damage can become permanent.',
        high: 'No upper limit has been set.',
        tips: 'Vegans need fortified food or a supplement. Absorption falls with age, acid reducers and metformin.',
        sources: 'Clams 99; Beef liver 70; Mackerel 19; Sardines 9; Beef 2.6; Salmon 3.2; Egg 0.9; Milk 0.45'
    },
    'Vitamin C': {
        about: 'A water-soluble antioxidant needed to make collagen, carnitine and some signal substances. It greatly improves iron absorption from plants. Humans cannot make it.',
        low: 'Slow healing, bleeding gums, bruising. Severe lack is scurvy.',
        high: 'Large supplement doses cause diarrhoea and raise kidney stone risk in some people.',
        tips: 'Heat, air and long storage reduce it. Frozen vegetables keep it well.',
        sources: 'Guava 228; Blackcurrant 181; Red pepper 128; Kiwi 93; Broccoli 89; Strawberries 59; Orange 53'
    },
    'Vitamin D Total': {
        about: 'Works as a hormone. It lets the gut absorb calcium and phosphate and supports bone, muscle and immunity. Skin makes it from UVB sunlight, which is too weak in northern winters.',
        low: 'Bone pain, muscle weakness, tiredness. Rickets in children, soft bones in adults.',
        high: 'Almost only from supplements: high blood calcium, nausea, kidney damage.',
        tips: 'Take with fat. A supplement is often sensible from autumn to spring.',
        sources:
            'Cod liver oil 250; Herring 40; UV-exposed mushrooms 10; Salmon, farmed 11; Egg yolk 5.4; Fortified milk 1'
    },
    'Vitamin D2 (Ergocalciferol)': {
        about: 'The form made by fungi and yeast under UV light. It raises blood levels less, and for a shorter time, than D3.',
        low: 'Counts towards total vitamin D.',
        high: 'Toxic only in very large supplement doses.',
        tips: 'Mushrooms left gill-side up in sunlight make their own.',
        sources: 'Shiitake, sun-dried 30; UV-exposed mushrooms 10; Maitake 28; Wild chanterelles 5'
    },
    'Vitamin D3 (Cholecalciferol)': {
        about: 'The form human skin makes and animal foods contain. The most effective at raising blood levels.',
        low: 'Counts towards total vitamin D.',
        high: 'Toxic only in very large supplement doses.',
        tips: 'Vegan D3 made from lichen exists.',
        sources: 'Cod liver oil 250; Herring 40; Salmon 11; Mackerel 9; Egg yolk 5.4; Beef liver 1.2'
    },
    'Vitamin E Total': {
        about: 'A family of eight fat-soluble antioxidants, four tocopherols and four tocotrienols, that protect cell membranes. Only alpha-tocopherol counts towards the requirement, because the liver keeps it and sheds most of the rest.',
        low: 'Rare, mostly when fat absorption is impaired: nerve and muscle damage.',
        high: 'High-dose supplements increase bleeding risk.',
        tips: 'Comes with fat. Cold-pressed oils, nuts and seeds are best.',
        sources: 'Wheat germ oil 149; Sunflower oil 41; Almonds 25.6; Sunflower seeds 35; Hazelnuts 15; Avocado 2.1'
    },
    'Alpha-Tocopherol': {
        about: 'The form of vitamin E the body keeps and the only one that counts towards the requirement. Stops fats in membranes from turning rancid.',
        low: 'Nerve and muscle problems, mostly in fat-absorption disorders.',
        high: 'Supplements in large doses can cause bleeding.',
        tips: 'A small handful of almonds or sunflower seeds goes far.',
        sources: 'Wheat germ oil 149; Sunflower seeds 35; Almonds 25.6; Sunflower oil 41; Hazelnuts 15; Olive oil 14'
    },
    'Beta-Tocopherol': {
        about: 'A minor form of vitamin E with weaker activity in the body.',
        tips: 'Comes along with other forms in seeds and germ.',
        sources: 'Wheat germ oil 71; Poppy seeds 0.9; Sunflower seeds 1.2; Hazelnuts 0.3'
    },
    'Gamma-Tocopherol': {
        about: 'The most common form of vitamin E in the Western diet. It traps reactive nitrogen compounds that alpha-tocopherol misses, and is being studied for anti-inflammatory effects.',
        tips: 'High doses of alpha-tocopherol supplements push gamma levels down.',
        sources: 'Soybean oil 64; Corn oil 60; Flaxseed oil 45; Walnuts 21; Pecans 24; Pistachios 20'
    },
    'Delta-Tocopherol': {
        about: 'A strong antioxidant in oils, but kept poorly by the body.',
        sources: 'Soybean oil 21; Wheat germ oil 3; Walnuts 1.9; Soybeans 1'
    },
    'Alpha-Tocotrienol': {
        about: 'Tocotrienols have a bendable tail that moves easily through membranes. This one is studied for nerve protection, mostly in cells and animals.',
        sources: 'Palm oil 20; Barley 1.3; Rice bran oil 9; Oats 1.1'
    },
    'Beta-Tocotrienol': {
        about: 'The least studied tocotrienol, found mainly in grains.',
        sources: 'Wheat germ 1.8; Barley 0.4; Wheat bran 3; Spelt 1'
    },
    'Gamma-Tocotrienol': {
        about: 'Studied for effects on cholesterol production and inflammation. The evidence in people is limited.',
        sources: 'Palm oil 25; Rice bran oil 40; Annatto 140; Coconut oil 0.6'
    },
    'Delta-Tocotrienol': {
        about: 'Rare in food. Studied for cholesterol and cell-growth effects.',
        sources: 'Annatto 1400; Palm oil 7; Rice bran oil 3'
    },
    'Vitamin K1': {
        about: 'Phylloquinone, the plant form of vitamin K. Needed to make blood clotting factors and to activate proteins in bone.',
        low: 'Easy bruising and bleeding. Newborns are given it for this reason.',
        high: 'No upper limit from food.',
        tips: 'Absorbed far better with oil. On warfarin, keep intake steady and ask your doctor before changing it.',
        sources: 'Parsley 1640; Swiss chard 830; Spinach 483; Kale 390; Broccoli 102; Olive oil 60'
    },
    'Vitamin K2 (MK-4)': {
        about: 'A short-chain form of vitamin K that tissues can also make from K1. Activates proteins that place calcium in bone and keep it out of arteries. Research is still developing.',
        low: 'No separate deficiency is defined.',
        high: 'No upper limit.',
        tips: 'Comes with animal fat.',
        sources: 'Goose liver pate 370; Egg yolk 32; Butter 15; Chicken leg 8; Cheese 5'
    },
    'Vitamin K2 (MK-7)': {
        about: 'A long-chain form made by bacteria. It stays in the blood for days, far longer than K1 or MK-4. Studied for bone and artery health.',
        low: 'No separate deficiency is defined.',
        high: 'No upper limit. It interferes with warfarin.',
        tips: 'Natto is in a class of its own.',
        sources: 'Natto 1000; Gouda 2; Sauerkraut 0.4; Tempeh'
    },
    'Vitamin K2 (MK-9)': {
        about: 'A long-chain bacterial form found mainly in fermented dairy. Much less studied than MK-7.',
        low: 'No separate deficiency is defined.',
        tips: 'Gut bacteria also make long-chain forms.',
        sources: 'Munster 50; Jarlsberg 20; Edam 30; Gouda 45; Quark 20'
    },
    'Vitamin U (S-Methylmethionine)': {
        about: 'Not a true vitamin. A compound from cabbage-family and some other plants, studied for protecting the stomach lining. The evidence is limited.',
        low: 'No deficiency is defined.',
        high: 'No upper limit.',
        tips: 'Heat reduces it, so raw juice keeps the most.',
        sources: 'Cabbage 80; Kohlrabi 50; Broccoli 30; Celery 20; Asparagus 20'
    },
    Choline: {
        about: 'An essential nutrient used to build cell membranes, make acetylcholine for memory and muscles, and carry fat out of the liver. Important in pregnancy.',
        low: 'Fatty liver and muscle damage.',
        high: 'Fishy body odour, sweating, low blood pressure, mostly from supplements.',
        tips: 'Two eggs give over half a day.',
        sources: 'Egg yolk 680; Beef liver 420; Egg 294; Soybeans 116; Salmon 90; Chicken 85; Broccoli 40'
    },
    Betaine: {
        about: 'Helps recycle homocysteine back to methionine and protects cells against water stress. Also made from choline. Not essential.',
        low: 'No deficiency is defined.',
        high: 'High doses can raise cholesterol.',
        tips: 'Lost into cooking water.',
        sources: 'Wheat bran 1340; Wheat germ 1240; Spinach 600; Quinoa 630; Beetroot 129; Whole wheat bread 200'
    }
};
