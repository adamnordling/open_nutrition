// Antioxidants, antinutrients, biogenic amines and contaminants.
import type { GuideMap } from './types.ts';

export const PLANT_COMPOUNDS: GuideMap = {
    'Total Polyphenols': {
        about: 'Thousands of plant compounds linked to heart and metabolic health. Much of the effect seems to come from what gut bacteria make of them.',
        tips: 'Variety and colour matter more than any single food.',
        sources: 'Cloves 15000; Cocoa powder 3400; Flaxseed 1500; Blueberries 560; Coffee 200; Olive oil 60'
    },
    'Total Flavonoids': {
        about: 'The largest polyphenol family, linked to healthier blood vessels.',
        sources: 'Parsley, dried 4500; Cocoa 500; Blueberries 160; Onion 35; Green tea 130; Orange 45'
    },
    Anthocyanins: {
        about: 'Red, blue and purple pigments studied for blood vessels and memory.',
        sources: 'Chokeberry 1480; Elderberry 1370; Blackcurrant 480; Blueberries 390; Red cabbage 210; Cherries 120'
    },
    Quercetin: {
        about: 'A common flavonoid with antioxidant and anti-inflammatory effects in the laboratory.',
        sources: 'Capers 234; Red onion 30; Cranberries 15; Kale 23; Apple with skin 4'
    },
    Resveratrol: {
        about: 'A grape and peanut compound famous from animal longevity studies. Human benefit is unproven, and wine holds very little.',
        sources: 'Red grape skin 8; Lingonberries 3; Peanuts 0.15; Red wine 0.5; Dark chocolate 0.4'
    },
    Glutathione: {
        about: 'The main antioxidant inside cells and part of detoxification. Mostly made by the body from cysteine, glycine and glutamate.',
        tips: 'Fresh and lightly cooked food keeps more.',
        sources: 'Asparagus 28; Avocado 27; Spinach 12; Broccoli 9; Tomato 9'
    },
    Astaxanthin: {
        about: 'The pink pigment of salmon and shrimp, a fat-soluble antioxidant studied for skin and eyes.',
        sources: 'Sockeye salmon 3; Krill oil 40; Farmed salmon 0.6; Shrimp 1'
    },
    EGCG: {
        about: 'The main catechin of green tea, studied for heart health and metabolism.',
        high: 'Concentrated extracts have damaged livers. Tea is safe.',
        sources: 'Matcha 2000; Green tea leaves 7000; Brewed green tea 70; Black tea 9'
    },
    Curcumin: {
        about: 'The yellow compound of turmeric with anti-inflammatory effects. Very poorly absorbed.',
        tips: 'Black pepper and fat raise absorption a lot.',
        sources: 'Turmeric powder 3000; Curry powder 500; Fresh turmeric 500'
    },
    Apigenin: {
        about: 'A flavone studied for calming and sleep effects.',
        sources: 'Parsley, dried 4500; Chamomile, dried 840; Parsley, fresh 215; Celery seed 80; Celery 3'
    },
    Fisetin: {
        about: 'A flavonol studied for clearing worn-out cells, so far mainly in animals.',
        sources: 'Strawberries 16; Apples 2.7; Persimmon 1; Onion 0.5'
    },
    Lignans: {
        about: 'Plant compounds that gut bacteria turn into weak oestrogen-like molecules.',
        sources: 'Flaxseed 300; Sesame 40; Rye 4; Broccoli 1; Berries 0.5'
    },
    Pterostilbene: {
        about: 'A relative of resveratrol that is absorbed better. Little human evidence.',
        sources: 'Blueberries 0.05; Grapes; Almonds'
    },
    'Ursolic Acid': {
        about: 'A waxy compound in apple peel and herbs, studied for muscle preservation in animals.',
        sources: 'Apple peel 1400; Rosemary, dried 2000; Basil, dried 300; Cranberries 100'
    },
    'Chlorogenic Acid': {
        about: 'The main polyphenol of coffee. Linked to steadier blood sugar.',
        sources: 'Green coffee beans 7000; Brewed coffee 100; Blueberries 120; Artichoke 200; Potato skin 100'
    },
    Allicin: {
        about: 'Forms when garlic is crushed. Antimicrobial, and may modestly lower blood pressure.',
        tips: 'Crush and wait ten minutes before heating.',
        sources: 'Fresh crushed garlic 250; Wild garlic; Garlic powder 100'
    },
    Sulforaphane: {
        about: 'Forms when broccoli-family plants are cut or chewed. Switches on the own detox enzymes of the body.',
        tips: 'Chop and wait before cooking, or add mustard powder.',
        sources: 'Broccoli sprouts 100; Broccoli, raw 5; Red cabbage 2; Brussels sprouts 2'
    },
    Melatonin: {
        about: 'The darkness hormone that times sleep. Food amounts are tiny compared with what supplements give.',
        sources: 'Pistachios 20; Tart cherries 1.3; Tomato 0.5; Walnuts 0.4'
    },
    Capsaicin: {
        about: 'The heat of chilli. Acts on pain receptors and may slightly raise energy use.',
        high: 'Burning and stomach pain.',
        sources: 'Cayenne powder 300; Habanero 500; Jalapeno 40'
    },
    DIM: {
        about: 'Diindolylmethane forms in the stomach from compounds in cabbage-family vegetables. Studied for oestrogen metabolism.',
        sources: 'Brussels sprouts; Broccoli; Cabbage; Kale'
    },
    Kaempferol: {
        about: 'A flavonol common in greens, with antioxidant effects in the laboratory.',
        sources: 'Capers 260; Saffron 200; Kale 47; Rocket 35; Broccoli 8'
    },
    Glucoraphanin: {
        about: 'The stored precursor of sulforaphane.',
        tips: 'Heavy boiling loses it into the water. Steam briefly.',
        sources: 'Broccoli sprouts 700; Broccoli 60; Cauliflower 5; Kale 10'
    },
    Ellagitannins: {
        about: 'Berry and nut polyphenols that some gut bacteria turn into urolithins, studied for muscle and mitochondria. Not everyone has those bacteria.',
        sources: 'Cloudberries 300; Raspberries 150; Pomegranate 100; Walnuts 800; Strawberries 30'
    },
    Isoflavones: {
        about: 'Soy compounds that act weakly on oestrogen receptors. Moderate soy food is safe for most people.',
        sources: 'Soy flour 170; Soybeans, roasted 150; Tempeh 60; Natto 80; Tofu 25; Soy milk 10'
    },

    'Phytic Acid': {
        about: 'The phosphorus store of seeds. Binds iron, zinc and calcium in the same meal, but also has antioxidant properties.',
        high: 'Matters mainly for diets built on grains and legumes with little variety.',
        tips: 'Soaking, sprouting and sourdough break it down.',
        sources: 'Wheat bran 4000; Sesame 3500; Almonds 1500; Soybeans 1500; Oats 1000; Lentils 700',
        lowest: 'Meat 0; Dairy 0; Fruit 10'
    },
    'Oxalic Acid': {
        about: 'Binds calcium, reducing its absorption and forming the most common type of kidney stone.',
        high: 'Kidney stones in susceptible people.',
        tips: 'Boiling and discarding the water removes much. Eating calcium with it helps.',
        sources: 'Spinach 970; Rhubarb 800; Swiss chard 700; Almonds 470; Cocoa 600; Beetroot 150'
    },
    Lectins: {
        about: 'Proteins that bind sugars. Some, as in raw kidney beans, are toxic until cooked.',
        high: 'Undercooked beans cause severe vomiting and diarrhoea.',
        tips: 'Boil beans fully. Slow cookers can be too cool.',
        sources: 'Raw kidney beans; Raw soybeans; Raw lentils; Wheat germ'
    },
    Goitrogens: {
        about: 'Compounds that can hinder iodine uptake by the thyroid.',
        high: 'A concern mainly with low iodine intake and large raw amounts.',
        tips: 'Cooking reduces them.',
        sources: 'Raw kale; Raw cabbage; Cassava; Millet; Soy'
    },
    Tannins: {
        about: 'Astringent polyphenols that reduce plant iron absorption, while also acting as antioxidants.',
        tips: 'Drink tea and coffee between meals if iron is low.',
        sources: 'Black tea, dry 12000; Cocoa 2000; Red wine 200; Sorghum 1000; Persimmon 400'
    },
    Saponins: {
        about: 'Soapy compounds in legumes and quinoa. Bitter, and may lower cholesterol.',
        high: 'Gut irritation in large amounts.',
        tips: 'Rinse quinoa well.',
        sources: 'Chickpeas 3600; Soybeans 2500; Quinoa 1000; Lentils 400'
    },
    'Trypsin Inhibitors': {
        about: 'Proteins that block protein digestion until heated.',
        high: 'Poor protein use from raw legumes.',
        tips: 'Proper cooking destroys most.',
        sources: 'Raw soybeans; Raw beans; Raw egg white; Raw potato'
    },

    Histamine: {
        about: 'Builds up as protein food ages or ferments. Also made by your immune cells.',
        high: 'Flushing, headache, itching, especially with histamine intolerance. Spoiled fish can poison anyone.',
        tips: 'Freshness and cold storage keep it low. Cooking does not remove it.',
        sources: 'Spoiled tuna 500; Aged cheese 100; Fish sauce 100; Salami 20; Sauerkraut 10; Spinach 4'
    },
    Tyramine: {
        about: 'Forms from tyrosine in aged and fermented food. Raises blood pressure if not broken down.',
        high: 'Migraine for some. Dangerous blood pressure spikes with MAO inhibitor drugs.',
        sources: 'Aged cheese 100; Cured sausage 30; Soy sauce 20; Fava beans; Tap beer'
    },
    Phenylethylamine: {
        about: 'A stimulant-like amine in cocoa and fermented food, broken down very quickly.',
        high: 'May trigger migraine.',
        sources: 'Cocoa; Chocolate; Aged cheese; Natto'
    },

    Mercury: {
        about: 'Methylmercury collects up the food chain and harms the nervous system, above all of an unborn child.',
        high: 'Numbness and memory effects; developmental harm in pregnancy.',
        tips: 'Choose small fish. Limit swordfish, shark, pike and big tuna.',
        sources: 'Swordfish 100; Shark 98; Pike 40; Bigeye tuna 69; Canned light tuna 13; Cod 11',
        lowest: 'Salmon 2; Sardines 1; Vegetables 0'
    },
    'Inorganic Arsenic': {
        about: 'Enters food from soil and water. A cause of cancer with no accepted safe level. Rice takes up more than other grains.',
        high: 'Cancer and skin and vessel damage over years.',
        tips: 'Boil rice in plenty of water and drain it. Vary grains.',
        sources: 'Rice bran 100; Rice cakes 15; Brown rice 12; White rice 8; Hijiki seaweed 6000'
    },
    Cadmium: {
        about: 'A metal that plants take from soil and fertiliser. It stays in the kidneys for decades. Smoking is the other big source.',
        high: 'Kidney damage and weaker bones.',
        tips: 'Iron deficiency raises absorption. Vary your staples.',
        sources: 'Oysters 60; Cocoa 80; Sunflower seeds 40; Linseed 40; Spinach 10; Potato 2'
    },
    Lead: {
        about: 'A toxic metal with no safe level, from soil, old pipes, some spices and game shot with lead.',
        high: 'Harms the developing brain; raises blood pressure in adults.',
        tips: 'Wash produce and run old taps before drinking.',
        sources: 'Lead-shot game 100; Contaminated spices; Cocoa 5; Root vegetables 1'
    },
    Acrylamide: {
        about: 'Forms when starchy food is fried, roasted or toasted hot. Probably causes cancer.',
        high: 'Lower is better; there is no accepted safe level.',
        tips: 'Cook to golden, not brown. Boiling and steaming form none. Do not store potatoes for frying in the fridge.',
        sources: 'Potato crisps 75; French fries 30; Crispbread 30; Roasted coffee 25; Toast 5',
        lowest: 'Boiled potatoes 0; Fresh fruit 0; Raw vegetables 0'
    }
};
