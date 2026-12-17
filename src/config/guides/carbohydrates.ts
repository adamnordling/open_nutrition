import type { GuideMap } from './types.ts';

export const CARBOHYDRATES: GuideMap = {
    'Total Carbohydrates': {
        about: 'Starches, sugars and fibre. The main quick fuel for brain and muscles, at 4 kcal per gram. The body can also make its own glucose.',
        low: 'Low fibre intake is the usual risk of very low-carb eating.',
        high: 'Refined carbohydrates raise blood sugar quickly.',
        tips: 'Choose whole grains, legumes, fruit and vegetables.',
        sources: 'Sugar 100; Rice, dry 79; Oats 66; Bread 49; Banana 23; Potato 17'
    },
    'Soluble Fiber': {
        about: 'Fibre that dissolves into a gel. Slows sugar absorption, lowers LDL and feeds gut bacteria.',
        low: 'Less stable blood sugar and a poorer gut environment.',
        high: 'Gas and bloating if raised too fast.',
        sources: 'Psyllium husk 70; Flaxseed 8; Oat bran 7; Kidney beans 3; Brussels sprouts 2; Apple 1'
    },
    'Beta-Glucan': {
        about: 'A soluble fibre in oats, barley and mushrooms. 3 g a day measurably lowers LDL cholesterol.',
        sources: 'Oat bran 8; Barley 5; Oats 4; Shiitake, dried 20; Oyster mushrooms 3'
    },
    Pectin: {
        about: 'The gel fibre of fruit that sets jam. Slows digestion and is fermented by gut bacteria.',
        sources: 'Citrus peel 30; Quince 2; Apple 1.5; Plum 1; Carrot 1; Orange 1.2'
    },
    Inulin: {
        about: 'A chain of fructose that reaches the colon intact and especially feeds Bifidobacteria.',
        high: 'Gas, particularly for people with IBS (it is a FODMAP).',
        sources: 'Chicory root 40; Jerusalem artichoke 18; Garlic 12; Leek 8; Onion 4; Asparagus 2'
    },
    FOS: {
        about: 'Fructo-oligosaccharides: short fructose chains that act as prebiotics. A FODMAP.',
        high: 'Bloating in sensitive people.',
        sources: 'Jerusalem artichoke 13; Garlic 5; Onion 3; Leek 3; Banana 0.5; Wheat 1'
    },
    GOS: {
        about: 'Galacto-oligosaccharides, prebiotics in legumes and human milk. The source of the gas from beans.',
        tips: 'Soaking and rinsing legumes removes some.',
        sources: 'Lupin 6; Chickpeas 3; Lentils 2.5; Beans 3; Cashews 1'
    },
    'Insoluble Fiber': {
        about: 'Fibre that does not dissolve. Adds bulk and keeps the gut moving.',
        low: 'Constipation, and higher bowel disease risk over time.',
        high: 'Discomfort, especially without enough water.',
        sources: 'Wheat bran 40; Flaxseed 19; Almonds 11; Whole wheat 10; Lentils 6; Broccoli 2'
    },
    Starch: {
        about: 'Long chains of glucose, the energy store of plants. How fast it digests depends on processing and cooking.',
        sources: 'Cornstarch 90; Rice, dry 78; Wheat flour 70; Oats 58; Bread 45; Potato 15'
    },
    'Resistant Starch': {
        about: 'Starch that escapes digestion and behaves like fibre. Gut bacteria turn it into butyrate.',
        tips: 'Cooling cooked potatoes, rice or pasta creates more, and reheating keeps much of it.',
        sources: 'Raw potato starch 70; Green banana 8; Cooled potato 4; White beans 4; Lentils 3; Barley 3'
    },
    'Total Sugars': {
        about: 'All single and double sugars, natural and added. Fruit and milk sugar come packaged with nutrients; added sugar does not.',
        high: 'Tooth decay and easy overeating.',
        sources: 'Sugar 100; Honey 82; Dates 63; Raisins 59; Grapes 16; Apple 10'
    },
    'Added Sugars': {
        about: 'Sugar put into food during processing or cooking, including syrups and honey. Adds energy and nothing else. Less than 10% of energy is the usual advice.',
        high: 'Weight gain, tooth decay, fatty liver and higher diabetes risk.',
        sources: 'Sugar 100; Candy 70; Chocolate spread 55; Sweet cereal 30; Jam 49; Soda 11'
    },
    Sucrose: {
        about: 'Table sugar: one glucose joined to one fructose. Split quickly in the gut.',
        sources: 'Sugar 100; Maple syrup 58; Dates 24; Mango 7; Banana 2.4; Carrot 3.6'
    },
    Glucose: {
        about: 'The sugar in the blood and the preferred fuel of the brain.',
        sources: 'Honey 36; Dates 32; Raisins 28; Grapes 7; Cherries 7; Banana 5'
    },
    Fructose: {
        about: 'Fruit sugar. Handled mainly by the liver, with little immediate effect on blood sugar.',
        high: 'Large amounts from sweetened drinks add liver fat. Whole fruit is not a problem.',
        sources: 'Agave syrup 56; Honey 41; Dates 32; Raisins 30; Apple 6; Grapes 8'
    },
    Lactose: {
        about: 'Milk sugar. Digesting it needs lactase, which most adults worldwide make little of.',
        high: 'Gas and diarrhoea in lactose intolerance.',
        tips: 'Hard cheese and lactose-free milk contain very little.',
        sources: 'Whey powder 70; Milk powder 50; Milk 4.8; Yoghurt 4; Cottage cheese 3'
    },
    Maltose: {
        about: 'Two glucose units, formed when starch is malted or digested.',
        sources: 'Barley malt syrup 45; Sweet potato, baked 5; Wheat germ; Beer'
    },
    Galactose: {
        about: 'A sugar mainly obtained by splitting lactose, used in cell surface molecules.',
        high: 'Harmful in the inherited condition galactosaemia.',
        sources: 'Lactose-free milk 2.4; Yoghurt 1; Kefir 0.5; Celery 0.5'
    },
    Trehalose: {
        about: 'A double glucose sugar in mushrooms and yeast that protects them from drying out.',
        high: 'People lacking the enzyme trehalase get stomach upset.',
        sources: 'Dried shiitake 15; Fresh mushrooms 3; Yeast 10; Honey 0.5'
    },
    'D-Mannose': {
        about: 'A simple sugar studied for preventing recurrent urinary infections, with mixed trial results. Food holds little compared with supplements.',
        sources: 'Cranberries; Apples; Peaches; Blueberries; Green beans'
    },
    'Total Sugar Alcohols': {
        about: 'Sweeteners that are only partly absorbed, giving fewer calories and little effect on teeth or blood sugar.',
        high: 'Bloating and laxative effect.',
        sources: 'Sugar-free gum 60; Sugar-free candy 70; Prunes 15; Pears 2'
    },
    Erythritol: {
        about: 'A nearly calorie-free sugar alcohol, mostly absorbed and passed out unchanged. Recent studies raise a question about clotting at high intake.',
        sources: 'Sugar substitutes 90; Watermelon; Pears; Grapes; Fermented foods'
    },
    Xylitol: {
        about: 'A sugar alcohol that helps prevent cavities.',
        high: 'Diarrhoea. Deadly to dogs.',
        sources: 'Sugar-free gum 50; Plums 0.9; Strawberries 0.3; Cauliflower 0.3'
    },
    Sorbitol: {
        about: 'A sugar alcohol in stone fruit that draws water into the bowel. A FODMAP.',
        high: 'Diarrhoea and bloating.',
        sources: 'Prunes 15; Dried apricots 6; Dried pears 5; Pear 2; Cherries 2; Apple 0.5'
    },
    Mannitol: {
        about: 'A sugar alcohol in mushrooms and some vegetables, absorbed poorly. A FODMAP.',
        high: 'Laxative effect.',
        sources: 'Dried mushrooms 10; Mushrooms 2.6; Cauliflower 2; Celery 1; Watermelon 0.5'
    },
    Maltitol: {
        about: 'A sugar alcohol made from starch and used in sugar-free chocolate. Raises blood sugar more than the others.',
        high: 'Strong laxative effect.',
        sources: 'Sugar-free chocolate 35; Sugar-free candy 40; Sugar-free baked goods 20'
    }
};
