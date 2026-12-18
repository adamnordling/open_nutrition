import type { GuideMap } from './types.ts';

export const MINERALS: GuideMap = {
    Calcium: {
        about: 'The most abundant mineral in the body, almost all of it in bone and teeth. The rest is vital for muscle contraction, nerve signals and clotting, and the body takes it from bone when intake is short.',
        low: 'Weaker bones over years, leading to osteoporosis.',
        high: 'Mostly from supplements: kidney stones, constipation, reduced iron and zinc uptake.',
        tips: 'Vitamin D improves absorption. Oxalate in spinach blocks most of its calcium.',
        sources:
            'Parmesan 1180; Sesame, unhulled 975; Sardines with bones 380; Tofu, calcium-set 350; Kale 254; Milk 120'
    },
    Iron: {
        about: 'The centre of haemoglobin and myoglobin, which carry oxygen, and part of many energy enzymes. Haem iron from meat is absorbed far better than iron from plants.',
        low: 'Tiredness, breathlessness, pale skin, cold hands, hair loss. The most common deficiency in the world.',
        high: 'Builds up and damages organs. Do not supplement without a blood test.',
        tips: 'Vitamin C boosts plant iron. Tea, coffee and calcium at the same meal reduce it.',
        sources:
            'Pork liver 18; Dark chocolate 85% 11.9; Pumpkin seeds 8.8; Mussels 6.7; Lentils, cooked 3.3; Beef 2.6; Spinach 2.7'
    },
    Magnesium: {
        about: 'Used by more than 300 enzymes: making energy and protein, controlling muscles and nerves, blood sugar and blood pressure. Part of bone.',
        low: 'Cramps, twitching, fatigue, irregular heartbeat.',
        high: 'Food is safe. Supplements above about 350 mg can cause diarrhoea.',
        tips: 'Refining grain removes most of it.',
        sources:
            'Pumpkin seeds 550; Chia 335; Almonds 270; Dark chocolate 228; Spinach, cooked 87; Black beans 70; Oats 138'
    },
    Phosphorus: {
        about: 'Builds bone together with calcium and is part of DNA, cell membranes and ATP, the energy carrier.',
        low: 'Rare: weakness and bone pain.',
        high: 'A concern mainly with kidney disease.',
        tips: 'Additive phosphates are absorbed almost fully, plant phytate only partly.',
        sources: 'Pumpkin seeds 1230; Parmesan 690; Sardines 490; Almonds 480; Beef 200; Egg 198'
    },
    Potassium: {
        about: 'The main mineral inside cells. Balances fluid, carries nerve and muscle signals and counteracts sodium, lowering blood pressure.',
        low: 'Weakness, cramps, constipation, heart rhythm problems.',
        high: 'Rare from food. Risky with kidney disease or some blood pressure drugs.',
        tips: 'Boiling moves much into the water. Steam or bake.',
        sources:
            'Dried apricots 1160; White beans, cooked 560; Spinach, cooked 466; Potato, baked 535; Avocado 485; Banana 358'
    },
    Sodium: {
        about: 'Controls fluid balance and blood volume and is needed for nerve signals. Very little is required.',
        low: 'Uncommon: headache and confusion, mainly from heavy sweating, illness or excess water.',
        high: 'Raises blood pressure and strains heart and kidneys. The most common excess.',
        tips: 'Most comes from processed food. 1 g salt holds about 400 mg sodium.',
        sources: 'Table salt 38758; Soy sauce 5500; Salami 1800; Feta 1100; Bread 450'
    },
    Zinc: {
        about: 'Needed by hundreds of enzymes, for immunity, wound healing, growth, fertility, taste and smell.',
        low: 'Frequent infections, slow healing, poor taste, hair loss, rashes.',
        high: 'Long-term excess causes copper deficiency.',
        tips: 'Phytate reduces absorption. Soaking, sprouting and sourdough help.',
        sources: 'Oysters 79; Pumpkin seeds 7.8; Beef 6; Cashews 5.8; Cheddar 3.6; Chickpeas 1.5'
    },
    Copper: {
        about: 'Helps move iron, build collagen and elastin, make energy and protect against oxidation.',
        low: 'Anaemia, low white cells, nerve problems. Can follow high zinc intake.',
        high: 'Nausea. Long-term excess harms the liver.',
        tips: 'Keep zinc supplements moderate.',
        sources: 'Beef liver 12; Oysters 5.7; Sesame 4.1; Cashews 2.2; Dark chocolate 1.8; Lentils 0.25'
    },
    Manganese: {
        about: 'A cofactor for enzymes that build bone and cartilage, handle carbohydrate and protect mitochondria.',
        low: 'Very rare.',
        high: 'Harms the nervous system, mainly from industrial exposure or water, not food.',
        tips: 'Plant foods supply plenty.',
        sources: 'Mussels 6.8; Hazelnuts 6.2; Pecans 4.5; Oats 3.6; Brown rice 1.1; Spinach 0.9'
    },
    Selenium: {
        about: 'Built into enzymes that protect against oxidation and activate thyroid hormone. Plant levels depend heavily on the soil.',
        low: 'Muscle weakness, weaker immunity, thyroid problems.',
        high: 'Hair and nail loss, garlic breath, nerve damage.',
        tips: 'One or two Brazil nuts cover a day. A handful is too much.',
        sources: 'Brazil nuts 1900; Tuna 90; Sardines 53; Pork 40; Egg 31; Chicken 28'
    },
    Iodine: {
        about: 'Needed to make thyroid hormones, which set metabolism. Critical for brain development before birth.',
        low: 'Goitre, tiredness, feeling cold. In pregnancy, impaired development of the child.',
        high: 'Can also disturb the thyroid. Some seaweed holds extreme amounts.',
        tips: 'Sea salt and flake salt are often not iodised.',
        sources: 'Kelp, dried 250000; Cod 110; Iodised salt 5000; Shrimp 40; Milk 15; Egg 50'
    },
    Chromium: {
        about: 'Thought to assist insulin. How essential it is remains debated, and very little is absorbed.',
        low: 'Deficiency is essentially unknown outside long-term intravenous feeding.',
        high: 'Trivalent chromium from food is low risk.',
        tips: 'Food values vary greatly with soil and processing.',
        sources: 'Broccoli 11; Brewer yeast 60; Grape juice 3; Beef 2; Whole wheat 1'
    },
    Molybdenum: {
        about: 'A cofactor for enzymes that break down sulfites, purines and some drugs.',
        low: 'Extremely rare.',
        high: 'Low risk from food. Very high intake may affect copper and uric acid.',
        sources: 'Lentils 148; Split peas 150; Black beans 130; Beef liver 140; Peanuts 100; Oats 30'
    },
    Fluoride: {
        about: 'Hardens tooth enamel and helps prevent cavities. Not strictly essential.',
        low: 'More tooth decay.',
        high: 'White spots on children teeth. Very high long-term intake harms bone.',
        tips: 'Toothpaste matters more than food.',
        sources: 'Black tea, brewed 370; Sardines with bones 250; Shrimp 200; Fluoridated water 70; Raisins 230'
    },
    Boron: {
        about: 'A trace element that may affect bone, hormones and vitamin D handling. No essential role is proven.',
        high: 'Large doses cause nausea and affect fertility in animals.',
        sources: 'Raisins 4.5; Almonds 2.8; Prunes 2.7; Hazelnuts 1.8; Avocado 1.4; Peanuts 1.4'
    },
    Silicon: {
        about: 'Linked to collagen formation and bone and connective tissue. No requirement is established.',
        sources: 'Oats 10; Barley 6; Green beans 9; Banana 5; Mineral water 2; Beer 2'
    },
    Sulfur: {
        about: 'Part of the amino acids methionine and cysteine, of glutathione, and of the bonds that give hair and skin their strength. Mostly supplied by protein.',
        low: 'Only with very low protein intake.',
        sources: 'Parmesan 370; Egg 180; Beef 230; Garlic 250; Broccoli 130; Onion 50'
    },
    Chloride: {
        about: 'Partners sodium in fluid balance and forms stomach acid.',
        low: 'Rare: from prolonged vomiting.',
        high: 'Follows salt intake and raises blood pressure with it.',
        sources: 'Table salt 59000; Olives 2300; Seaweed; Rye bread 700; Tomato 60'
    },
    Lithium: {
        about: 'Present in tiny amounts in water and plants. Some studies link levels in drinking water to mood, but no requirement exists. The medical doses are hundreds of times higher.',
        high: 'Not from food.',
        sources: 'Mineral water; Cereals; Potatoes; Tomatoes; Cabbage'
    },
    Vanadium: {
        about: 'No proven human need. Studied for effects on blood sugar.',
        high: 'Toxic in supplement doses.',
        sources: 'Mushrooms; Shellfish; Black pepper; Parsley; Dill'
    },
    Cobalt: {
        about: 'Useful to us only as the centre of vitamin B12. Free cobalt has no known function.',
        low: 'Covered entirely by B12.',
        high: 'Toxic in large amounts, not from ordinary food.',
        sources: 'Liver; Clams; Nuts; Green leafy vegetables; Cocoa'
    },
    Strontium: {
        about: 'Behaves much like calcium and lodges in bone. Not essential.',
        sources: 'Brazil nuts 8; Parsley; Root vegetables; Shellfish; Grains'
    },
    Nickel: {
        about: 'No clear human requirement. Matters mainly because people with nickel allergy can react to high-nickel food.',
        high: 'Can flare eczema in sensitised people.',
        sources: 'Cocoa 980; Soybeans 700; Cashews 500; Oats 180; Lentils 250'
    },
    Germanium: {
        about: 'No known function. Germanium supplements have caused serious kidney damage and should be avoided.',
        high: 'Supplements: kidney failure and death have been reported.',
        sources: 'Garlic; Mushrooms; Beans; Tomato juice'
    },
    Rubidium: {
        about: 'Chemically close to potassium and follows it around the body. No proven need.',
        sources: 'Coffee; Black tea; Asparagus; Potatoes; Poultry'
    },
    Tin: {
        about: 'No known human function. Food levels come largely from cans.',
        high: 'Large amounts from unlined cans upset the stomach.',
        tips: 'Do not store acidic food in an opened can.',
        sources: 'Canned tomatoes; Canned pineapple; Canned fruit'
    }
};
