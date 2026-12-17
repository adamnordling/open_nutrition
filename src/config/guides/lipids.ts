import type { GuideMap } from './types.ts';

export const LIPIDS: GuideMap = {
    'Total Fat': {
        about: 'The densest energy source at 9 kcal per gram. Builds cell membranes and hormones and carries vitamins A, D, E and K. The type of fat matters more than the amount.',
        low: 'Dry skin, poor absorption of fat-soluble vitamins, hormone disturbance.',
        high: 'Easy to overshoot calories.',
        tips: 'Favour oily fish, olive oil, nuts and seeds.',
        sources: 'Olive oil 100; Butter 81; Macadamia 76; Walnuts 65; Cheddar 33; Salmon 13'
    },
    'Saturated Fat': {
        about: 'Fats with no double bonds, usually solid at room temperature. The body can make its own, so none is required. They tend to raise LDL cholesterol.',
        high: 'Higher LDL and heart disease risk, especially when replacing unsaturated fat.',
        tips: 'Swapping some for olive oil, nuts or fish helps most. The food it comes in matters too.',
        sources: 'Coconut oil 82; Butter 51; Cocoa butter 60; Cheddar 19; Beef tallow 50; Palm oil 49'
    },
    'Butyric Acid (C4:0)': {
        about: 'The shortest saturated fat in butter. Gut bacteria make far more of it from fibre, and it is the main fuel of the cells lining the colon.',
        tips: 'Eating fibre raises it more than eating butter.',
        sources: 'Butter 2400; Cream 1100; Parmesan 1000; Cheddar 900; Whole milk 90'
    },
    'Caproic Acid (C6:0)': {
        about: 'A short-chain fat from dairy, absorbed straight to the liver and burned quickly. Gives some cheeses their tang.',
        sources: 'Butter 1600; Goat cheese 700; Coconut oil 500; Cheddar 500'
    },
    'Caprylic Acid (C8:0)': {
        about: 'A medium-chain fat that goes directly to the liver and readily becomes ketones. A main part of MCT oil.',
        high: 'Large amounts cause stomach upset.',
        sources: 'Coconut oil 7000; Palm kernel oil 3300; Goat cheese 800; Butter 900'
    },
    'Capric Acid (C10:0)': {
        about: 'A medium-chain fat, quickly used for energy, with some antimicrobial activity in the laboratory.',
        sources: 'Coconut oil 6000; Palm kernel oil 3400; Goat cheese 2500; Butter 2000'
    },
    'Lauric Acid (C12:0)': {
        about: 'The main fat in coconut. Raises both HDL and LDL cholesterol. Becomes monolaurin, which acts against some microbes.',
        sources: 'Coconut oil 42000; Palm kernel oil 47000; Dried coconut 29000; Butter 2600'
    },
    'Myristic Acid (C14:0)': {
        about: 'A saturated fat that raises LDL more than most. Also used to anchor some proteins to membranes.',
        sources: 'Coconut oil 17000; Butter 7400; Cheddar 3300; Cream 3000; Beef 500'
    },
    'Pentadecanoic Acid (C15:0)': {
        about: 'An odd-chain fat that marks dairy intake. Some research links higher blood levels to better metabolic health, but it is not an established essential nutrient.',
        sources: 'Butter 900; Cheddar 350; Cream 400; Mullet 300; Whole milk 35'
    },
    'Palmitic Acid (C16:0)': {
        about: 'The most common saturated fat, in food and in the body. The liver makes it from surplus carbohydrate. Raises LDL.',
        sources: 'Palm oil 43000; Cocoa butter 25000; Butter 21700; Beef tallow 25000; Olive oil 11300'
    },
    'Stearic Acid (C18:0)': {
        about: 'A saturated fat that has little effect on LDL, partly because the body turns it into oleic acid.',
        sources: 'Cocoa butter 33000; Beef tallow 19000; Butter 10000; Dark chocolate 13000; Pork fat 12000'
    },
    'Arachidic Acid (C20:0)': {
        about: 'A long saturated fat found in small amounts, notably in peanuts and cocoa.',
        sources: 'Peanut oil 1500; Cocoa butter 1000; Macadamia 2000; Peanuts 600'
    },
    'Behenic Acid (C22:0)': {
        about: 'A very long saturated fat that is poorly absorbed.',
        sources: 'Peanut oil 3000; Peanuts 1300; Canola oil 300; Sunflower seeds 350'
    },
    'Lignoceric Acid (C24:0)': {
        about: 'A very long saturated fat that is part of the sphingolipids around nerves. The body makes what it needs.',
        sources: 'Peanut oil 1600; Peanuts 700; Sesame 100; Flaxseed 100'
    },
    'Monounsaturated Fat': {
        about: 'Fats with one double bond. Replacing saturated fat with them improves cholesterol, and they are central to the Mediterranean diet.',
        sources: 'Olive oil 73; Macadamia 59; Avocado oil 70; Almonds 32; Avocado 10'
    },
    'Oleic Acid (C18:1)': {
        about: 'The main monounsaturated fat, an omega-9. Keeps membranes fluid and oil stable. The body can make it.',
        tips: 'Extra virgin olive oil adds polyphenols as a bonus.',
        sources: 'Olive oil 71; High-oleic sunflower oil 80; Macadamia 43; Hazelnuts 45; Almonds 31; Avocado 9'
    },
    'Palmitoleic Acid (C16:1)': {
        about: 'An omega-7 made by the body and studied as a signal from fat tissue affecting insulin sensitivity.',
        sources: 'Sea buckthorn oil 30; Macadamia 13; Cod liver oil 8; Butter 1; Salmon 0.8'
    },
    'Vaccenic Acid (C18:1)': {
        about: 'A fat formed by bacteria in ruminants. One form is a natural trans fat that the body can turn into CLA.',
        sources: 'Sea buckthorn oil 7; Butter 2; Beef fat 1.5; Cheese 1'
    },
    'Polyunsaturated Fat': {
        about: 'Fats with several double bonds, including the essential omega-3 and omega-6. Lowers LDL when it replaces saturated fat.',
        tips: 'They spoil with heat and light. Store oils cool and dark.',
        sources: 'Safflower oil 75; Flaxseed oil 68; Walnuts 47; Sunflower seeds 23; Salmon 4'
    },
    'Conjugated Linoleic Acid (CLA)': {
        about: 'A family of linoleic acid forms from grazing animals. Supplement claims about fat loss are weak.',
        high: 'Supplement doses can worsen insulin sensitivity and liver fat.',
        tips: 'Grass-fed dairy and meat hold more.',
        sources: 'Grass-fed butter 1100; Lamb 500; Butter 500; Beef 300; Cheese 400'
    },
    'Trans Fat': {
        about: 'Unsaturated fats with a straightened shape, mostly from partial hydrogenation. No amount is beneficial.',
        high: 'Raises LDL, lowers HDL and clearly increases heart disease risk.',
        tips: 'Check old-style margarine, fried fast food and baked goods. Small natural amounts come from dairy and meat.',
        sources: 'Some shortenings 10; Butter 3; Beef fat 2; Some fried foods 2'
    },
    Cholesterol: {
        about: 'A fat-like molecule in every animal cell and the raw material for bile, vitamin D and sex hormones. The liver makes most of it, so none is required.',
        high: 'Affects blood cholesterol less than saturated fat does for most people, though some respond strongly.',
        sources: 'Egg yolk 1085; Egg 372; Beef liver 275; Butter 215; Shrimp 190; Chicken 85',
        lowest: 'All plant foods 0'
    },
    Phytosterols: {
        about: 'The plant relatives of cholesterol. They compete with it for absorption and lower LDL by about 10% at 2 g a day.',
        high: 'Harmful only in the rare condition sitosterolaemia.',
        sources: 'Rice bran oil 1050; Wheat germ 340; Corn oil 970; Sesame 700; Pistachios 270; Almonds 190'
    },
    'Beta-Sitosterol': {
        about: 'The most common plant sterol. Lowers cholesterol uptake and is studied for urinary symptoms of an enlarged prostate.',
        sources: 'Corn oil 620; Sesame oil 400; Pistachios 200; Wheat germ 200; Avocado 76'
    },
    Campesterol: {
        about: 'A plant sterol that works like beta-sitosterol and is absorbed a little more.',
        sources: 'Canola oil 240; Corn oil 180; Wheat germ 70; Sunflower seeds 40'
    },
    Stigmasterol: {
        about: 'A plant sterol, rich in soy, that also blocks some cholesterol uptake.',
        sources: 'Soybean oil 60; Soybeans 30; Sesame 20; Peas 10'
    },
    Phosphatidylcholine: {
        about: 'The main phospholipid of cell membranes and the biggest dietary source of choline. Also needed to export fat from the liver.',
        sources: 'Egg yolk 6700; Soybeans 1500; Beef liver 2500; Chicken 500; Salmon 700'
    },
    Phosphatidylethanolamine: {
        about: 'The second most common membrane phospholipid, plentiful in the brain. The body makes it.',
        sources: 'Egg yolk 1600; Soybeans 1300; Liver 1000; Fish roe; Beef'
    },
    Phosphatidylserine: {
        about: 'A phospholipid concentrated in brain cell membranes. Supplement trials on memory show modest and uneven results.',
        sources: 'Cow brain 700; Mackerel 480; Herring 360; White beans 110; Chicken 110'
    },
    Sphingomyelin: {
        about: 'A lipid rich in the sheath around nerves and involved in cell signalling.',
        sources: 'Egg yolk 500; Chicken liver 250; Milk fat 250; Beef 70; Cheese 80'
    },
    Plasmalogens: {
        about: 'Special phospholipids in brain and heart that may protect against oxidation. Low levels are seen in Alzheimer disease, but benefit from eating them is unproven.',
        sources: 'Scallops; Mussels; Chicken; Beef heart; Fish roe'
    },
    'Omega-3 Total': {
        about: 'Essential polyunsaturated fats. ALA comes from plants; EPA and DHA from fish and algae and matter most for heart, brain and eyes.',
        low: 'Dry skin, and possibly higher heart and mood risk.',
        high: 'Large supplement doses can raise bleeding and heart rhythm risk.',
        sources: 'Flaxseed 23; Chia 18; Walnuts 9; Mackerel 2.7; Salmon 2.3; Sardines 1.5'
    },
    ALA: {
        about: 'Alpha-linolenic acid, the essential plant omega-3. The body converts only a few percent to EPA and very little to DHA.',
        low: 'Scaly skin and, rarely, nerve symptoms.',
        sources: 'Flaxseed oil 53; Flaxseed 23; Chia 18; Walnuts 9; Canola oil 9; Hemp seeds 8.7'
    },
    EPA: {
        about: 'A long omega-3 that the body turns into signal molecules that calm inflammation and reduce clotting. Lowers triglycerides.',
        high: 'High supplement doses raise the risk of irregular heartbeat in some.',
        tips: 'Two portions of oily fish a week cover it. Algae oil is the vegan option.',
        sources: 'Cod liver oil 6.9; Herring 0.9; Sardines 0.47; Mackerel 0.9; Salmon 0.69; Mussels 0.28'
    },
    DHA: {
        about: 'A structural fat of the brain and retina. Especially important in pregnancy and infancy.',
        low: 'May affect development of the child in pregnancy.',
        tips: 'The body makes very little from plant omega-3.',
        sources: 'Cod liver oil 11; Salmon 1.46; Mackerel 1.4; Herring 1.1; Sardines 0.5; Egg 0.06'
    },
    DPA: {
        about: 'An omega-3 between EPA and DHA that can convert into both. Less studied.',
        sources: 'Salmon 0.39; Grass-fed beef 0.04; Mackerel 0.2; Seal oil 4'
    },
    SDA: {
        about: 'Stearidonic acid, a plant omega-3 that converts to EPA much better than ALA does.',
        sources: 'Echium oil 12; Blackcurrant seed oil 3; Hemp oil 1; Sardines 0.1'
    },
    ETA: {
        about: 'A minor omega-3 on the way from SDA to EPA.',
        sources: 'Salmon 0.1; Mackerel 0.1; Green-lipped mussel; Roe'
    },
    'Omega-6 Total': {
        about: 'Essential polyunsaturated fats used for skin, growth and signal molecules. Most diets provide plenty.',
        low: 'Rare: scaly skin and poor healing.',
        high: 'Common oils make intake high. Keeping omega-3 up matters more than cutting omega-6 hard.',
        sources: 'Safflower oil 74; Walnuts 38; Sunflower seeds 23; Pumpkin seeds 20'
    },
    LA: {
        about: 'Linoleic acid, the essential omega-6. Keeps the water barrier of the skin intact and lowers LDL.',
        low: 'Scaly skin, hair loss, slow healing.',
        sources: 'Safflower oil 74; Grapeseed oil 70; Sunflower oil 66; Walnuts 38; Peanuts 16'
    },
    GLA: {
        about: 'Gamma-linolenic acid, an omega-6 that becomes anti-inflammatory signals. Studied for eczema and joint pain with mixed results.',
        sources: 'Borage oil 22; Blackcurrant seed oil 16; Evening primrose oil 9; Hemp seeds 1'
    },
    AA: {
        about: 'Arachidonic acid, a membrane fat important for brain, muscle and the start and resolution of inflammation.',
        sources: 'Egg yolk 0.45; Chicken leg 0.2; Beef liver 0.3; Egg 0.15; Salmon 0.3; Pork 0.1'
    },
    DGLA: {
        about: 'A step between GLA and AA that itself forms calming signal molecules. The body makes it.',
        sources: 'Liver 0.15; Egg 0.02; Meat 0.02; Fish 0.02'
    }
};
