// General values, organic acids, bioactives, mushrooms and herbs, enzymes and nucleic acids.
import type { GuideMap } from './types.ts';

export const OTHER: GuideMap = {
    Calories: {
        about: 'The energy in food, used for everything from heartbeat to movement. Fat gives 9 kcal per gram, alcohol 7, carbohydrate and protein 4.',
        low: 'Weight loss, fatigue, muscle loss.',
        high: 'Weight gain over time.',
        tips: 'Your real need depends on body size, age and activity.',
        sources: 'Olive oil 884; Peanut butter 588; Almonds 579; Cheddar 403; Ribeye 291; Salmon 206',
        lowest: 'Zucchini 17; Asparagus 20; Spinach 23; Cabbage 25; Strawberries 32; Broccoli 34'
    },
    Water: {
        about: 'More than half your body. Controls temperature, carries nutrients and removes waste. Food supplies a good share of it.',
        low: 'Thirst, headache, dark urine, poor concentration.',
        high: 'Drinking many litres quickly can dangerously dilute blood sodium.',
        tips: 'Pale straw urine is a good sign.',
        sources: 'Cucumber 95; Lettuce 95; Tomato 94; Watermelon 91; Milk 88; Potato, boiled 79'
    },
    Alcohol: {
        about: 'Ethanol, 7 kcal per gram with no nutritional use. The safest amount is none.',
        high: 'Harms liver, brain and sleep and raises cancer risk.',
        sources: 'Spirits 33; Wine 10; Beer 4'
    },
    Caffeine: {
        about: 'A stimulant that blocks the tiredness signal adenosine. Improves alertness and exercise. Half remains after about five hours.',
        high: 'Poor sleep, anxiety, palpitations. Up to 400 mg a day for adults, 200 in pregnancy.',
        sources: 'Instant coffee powder 3100; Espresso 210; Dark chocolate 80; Brewed coffee 40; Black tea 20; Cola 10'
    },
    Theobromine: {
        about: 'The mild stimulant in cocoa. Gentler and longer-lasting than caffeine.',
        high: 'Headache and nausea at large doses. Toxic to dogs.',
        sources: 'Cocoa powder 2000; Dark chocolate 800; Milk chocolate 200; Black tea 2'
    },

    'Citric Acid': {
        about: 'The sour taste of citrus, also a step in how cells make energy. In urine it helps prevent kidney stones.',
        high: 'Acidic drinks wear enamel.',
        sources: 'Lemon juice 4800; Lime juice 4600; Raspberries 1500; Strawberries 700; Tomato 400; Potato 300'
    },
    'Malic Acid': {
        about: 'The tart acid of apples, part of the energy cycle.',
        sources: 'Cherries 1200; Apricots 1400; Apples 500; Plums 1200; Grapes 300'
    },
    'Lactic Acid': {
        about: 'Made by bacteria in fermentation. Preserves food and may support the gut.',
        sources: 'Sauerkraut 1500; Kimchi 1000; Yoghurt 900; Sourdough bread 500; Aged cheese 1000'
    },
    'Acetic Acid': {
        about: 'The acid of vinegar. A little with a meal can blunt the blood sugar rise.',
        high: 'Undiluted vinegar harms teeth and throat.',
        sources: 'Vinegar 5000; Pickles 600; Kombucha 300; Sourdough 200'
    },
    'Succinic Acid': {
        about: 'An energy cycle intermediate with a savoury-sour taste.',
        sources: 'Shellfish; Aged cheese; Sake; Broccoli; Rhubarb'
    },
    'Salicylic Acid': {
        about: 'A plant defence compound related to aspirin, with mild anti-inflammatory effects.',
        high: 'Some people are sensitive and get hives or asthma.',
        sources: 'Curry powder 200; Paprika 200; Thyme 180; Raisins 6; Raspberries 4'
    },

    'Coenzyme Q10': {
        about: 'Carries electrons in the mitochondria that make your energy, and is an antioxidant. The body makes it; levels fall with age and statins.',
        tips: 'Absorbed with fat.',
        sources: 'Beef heart 11; Sardines 6.4; Beef 3.1; Peanuts 2.7; Chicken 1.4; Broccoli 0.6'
    },
    'Nicotinamide Riboside (NR)': {
        about: 'A form of vitamin B3 that raises NAD. Ageing claims rest mostly on animal studies.',
        sources: 'Milk 0.1; Yeast; Whey'
    },
    'Pyrroloquinoline Quinone (PQQ)': {
        about: 'A redox compound studied for mitochondria and nerves. Human evidence is early.',
        sources: 'Natto 6; Parsley 3; Green pepper 3; Kiwi 3; Tofu 2.5'
    },
    Inositol: {
        about: 'A sugar-like molecule in cell membranes and insulin signalling. Supplements are studied for polycystic ovary syndrome.',
        high: 'Large doses upset the stomach.',
        sources: 'Cantaloupe 355; Orange 300; White beans 440; Grapefruit 200; Whole wheat bread 140'
    },
    PABA: {
        about: 'A building block bacteria use to make folate. Humans cannot, so it is not a vitamin for us.',
        high: 'Supplements can cause nausea and liver effects.',
        sources: 'Liver; Yeast; Mushrooms; Spinach; Whole grains'
    },
    'Dietary Nitrate': {
        about: 'Becomes nitric oxide with help from mouth bacteria. Lowers blood pressure and can improve endurance.',
        tips: 'Antibacterial mouthwash blocks the effect.',
        sources: 'Rocket 480; Beetroot 250; Spinach 250; Lettuce 150; Celery 180'
    },
    Ergothioneine: {
        about: 'An antioxidant made by fungi that the body keeps using a dedicated transporter. Possibly protective with age.',
        sources: 'Oyster mushrooms 25; Shiitake 13; White mushrooms 3; Oats 0.3; Black beans 0.4'
    },
    Spermidine: {
        about: 'A polyamine that triggers cell clean-up (autophagy) and is linked to longer life in observational studies.',
        sources: 'Wheat germ 35; Aged cheddar 20; Soybeans 13; Mushrooms 9; Peas 5'
    },
    'L-Theanine': {
        about: 'An amino acid in tea that gives calm alertness and softens the edge of caffeine.',
        sources: 'Matcha 1500; Green tea leaves 700; Brewed green tea 8; Black tea 5'
    },
    Creatine: {
        about: 'Stored in muscle to regenerate energy for short, hard efforts. Made by the body and eaten in meat and fish. One of the best-supported supplements.',
        low: 'Vegetarians have lower stores.',
        high: 'Well tolerated at 3 to 5 g a day with healthy kidneys.',
        tips: 'Cooking breaks some down.',
        sources: 'Herring 700; Pork 500; Beef 450; Salmon 450; Chicken 350'
    },
    Carnosine: {
        about: 'Buffers acid in muscle and acts as an antioxidant.',
        sources: 'Turkey 240; Chicken breast 200; Pork 300; Beef 250'
    },
    Carnitine: {
        about: 'Carries long fats into mitochondria to be burned. The body makes enough for most people.',
        high: 'Gut bacteria turn some into TMAO, linked to heart risk.',
        sources: 'Lamb 190; Beef 95; Pork 28; Milk 3; Chicken 4'
    },

    'Hericenones & Erinacines': {
        about: 'Compounds particular to lion mane mushroom that raise nerve growth factor in laboratory studies. Small human trials only.',
        tips: 'Erinacines are mainly in the mycelium, hericenones in the mushroom.',
        sources: 'Lion mane mushroom; Lion mane extract'
    },
    Cordycepin: {
        about: 'A compound from Cordyceps fungi studied for energy and immunity, mostly outside humans.',
        sources: 'Cordyceps militaris, dried 200; Cordyceps extract'
    },
    Withanolides: {
        about: 'The active group in ashwagandha, studied for stress and sleep.',
        high: 'Rare liver injury. Avoid in pregnancy and with thyroid disease.',
        sources: 'Ashwagandha root 300; Ashwagandha extract'
    },
    'Salidroside & Rosavin': {
        about: 'Active compounds of Rhodiola rosea, studied for fatigue and stress with weak to moderate evidence.',
        sources: 'Rhodiola root 2000; Rhodiola extract'
    },
    Bacosides: {
        about: 'The active compounds of Bacopa monnieri. Some trials show better memory after about three months.',
        high: 'Stomach upset.',
        sources: 'Bacopa leaf 2000; Bacopa extract'
    },

    Bromelain: {
        about: 'Protein-splitting enzymes from pineapple, used to tenderise meat and studied for swelling.',
        high: 'May increase bleeding with blood thinners.',
        tips: 'Canning and cooking destroy it. The core holds the most.',
        sources: 'Pineapple stem; Pineapple core; Fresh pineapple'
    },
    Papain: {
        about: 'A protein-splitting enzyme from unripe papaya.',
        high: 'Allergy, especially with latex allergy.',
        tips: 'Heat destroys it.',
        sources: 'Green papaya; Papaya latex; Ripe papaya'
    },

    'Total Purines': {
        about: 'Building blocks of DNA that break down to uric acid.',
        high: 'Can trigger gout and kidney stones in those prone to them.',
        tips: 'Plant purines raise gout risk much less than meat, seafood and beer.',
        sources: 'Liver 550; Anchovies 410; Sardines 350; Yeast 1800; Beef 120; Lentils 160',
        lowest: 'Milk 1; Egg 2; Most fruit 5'
    },
    RNA: {
        about: 'Genetic messenger material in all cells. Richest where cells are dense, such as organs and yeast.',
        high: 'Adds to uric acid.',
        sources: 'Yeast 7000; Liver 900; Sardines 500; Mushrooms 200; Beef 160'
    },
    DNA: {
        about: 'The genetic material in food. Digested into building blocks; your genes are not affected.',
        high: 'Adds to uric acid.',
        sources: 'Fish milt; Thymus; Liver 500; Yeast 500; Fish 100'
    }
};
