import type { GuideMap } from './types.ts';

export const PROTEINS: GuideMap = {
    'Total Protein': {
        about: 'Builds and repairs muscle, organs, enzymes, hormones and antibodies. Gives 4 kcal per gram. Active and older people benefit from more than the basic minimum.',
        low: 'Muscle loss, slow healing, weaker immunity.',
        high: 'Safe for healthy kidneys at normal high intakes. A concern with kidney disease.',
        tips: 'Spread it across meals.',
        sources: 'Parmesan 36; Chicken breast 31; Tuna 29; Beef 26; Lentils, cooked 9; Egg 13; Tofu 15'
    },
    Tryptophan: {
        about: 'Essential. The starting point for serotonin, melatonin and some niacin.',
        low: 'Contributes to low mood and poor sleep.',
        sources: 'Soy protein 1.1; Pumpkin seeds 0.58; Parmesan 0.48; Chicken 0.36; Oats 0.23; Egg 0.17'
    },
    Threonine: {
        about: 'Essential. Important for the mucus that protects the gut, and for collagen and antibodies.',
        sources: 'Parmesan 1.3; Chicken 1.3; Beef 1.2; Pumpkin seeds 1; Lentils 0.32; Egg 0.56'
    },
    Isoleucine: {
        about: 'Essential branched-chain amino acid used directly by muscle and needed for haemoglobin.',
        sources: 'Parmesan 1.9; Chicken 1.6; Tuna 1.4; Beef 1.2; Soybeans 0.8; Egg 0.67'
    },
    Leucine: {
        about: 'Essential branched-chain amino acid and the main trigger for building muscle. About 2.5 g in a meal gives a strong signal.',
        low: 'Harder to keep muscle, especially with age.',
        sources: 'Whey powder 10; Parmesan 3.5; Chicken 2.5; Tuna 2.3; Beef 2.1; Lentils 0.65'
    },
    Lysine: {
        about: 'Essential. Needed for collagen, carnitine and calcium uptake. Usually the limiting amino acid in cereals.',
        tips: 'Combine grains with legumes.',
        sources: 'Parmesan 3.3; Chicken 2.7; Tuna 2.7; Beef 2.2; Soybeans 1.1; Lentils 0.63'
    },
    'Methionine + Cystine': {
        about: 'The sulfur amino acids, which share one requirement. Methionine is essential and can make cysteine, stored as cystine. Cystine from food spares methionine.',
        low: 'Less glutathione and poorer growth. Legume-heavy diets are the usual limit.',
        sources: 'Brazil nuts 1.5; Parmesan 1.2; Chicken 1.2; Egg 0.65; Sesame 0.95; Oats 0.7'
    },
    Methionine: {
        about: 'Essential. Starts every protein chain and, as SAMe, donates methyl groups for DNA, hormones and more.',
        high: 'Very high intake raises homocysteine. Glycine helps balance it.',
        sources: 'Brazil nuts 1.1; Parmesan 0.96; Chicken 0.85; Tuna 0.86; Sesame 0.59; Egg 0.38'
    },
    Cystine: {
        about: 'Two linked cysteines. The limiting ingredient for glutathione, and the source of strength in hair and skin.',
        sources: 'Sunflower seeds 0.45; Oats 0.41; Pork 0.38; Chicken 0.38; Egg 0.27'
    },
    'Phenylalanine + Tyrosine': {
        about: 'The aromatic amino acids, which share one requirement. Phenylalanine is essential and becomes tyrosine, the raw material for dopamine, adrenaline and thyroid hormone.',
        high: 'Must be restricted in phenylketonuria (PKU).',
        sources: 'Soy protein 8; Parmesan 3.9; Peanuts 2.4; Chicken 2.3; Almonds 1.6; Egg 1.2'
    },
    Phenylalanine: {
        about: 'Essential. Converted to tyrosine in the liver. Also in the sweetener aspartame.',
        high: 'Dangerous in phenylketonuria (PKU).',
        sources: 'Soy protein 4.6; Parmesan 2; Peanuts 1.4; Chicken 1.2; Almonds 1.1; Egg 0.68'
    },
    Tyrosine: {
        about: 'Made from phenylalanine. Builds dopamine, noradrenaline, thyroid hormone and pigment.',
        sources: 'Parmesan 2; Soy protein 3.3; Chicken 1.05; Pumpkin seeds 1.1; Egg 0.5'
    },
    Valine: {
        about: 'Essential branched-chain amino acid used for muscle energy and repair.',
        sources: 'Parmesan 2.5; Chicken 1.6; Pumpkin seeds 1.6; Beef 1.3; Egg 0.86'
    },
    Histidine: {
        about: 'Essential. Becomes histamine and is part of carnosine, which buffers acid in muscle.',
        sources: 'Parmesan 1.4; Tuna 0.87; Chicken 0.93; Beef 0.85; Soybeans 0.45'
    },
    Alanine: {
        about: 'Made by the body. Ferries nitrogen from muscle to the liver, where it becomes glucose.',
        sources: 'Gelatin 8; Beef 1.6; Chicken 1.8; Tuna 1.7; Pumpkin seeds 1.4'
    },
    Arginine: {
        about: 'Made by the body, but needed from food in illness and growth. Becomes nitric oxide, which widens blood vessels.',
        high: 'Supplements may trigger cold sore outbreaks.',
        sources: 'Pumpkin seeds 5.4; Peanuts 3.1; Gelatin 6.6; Almonds 2.5; Chicken 2'
    },
    'Aspartic Acid': {
        about: 'Made by the body. Takes part in the urea cycle and energy production.',
        sources: 'Soy protein 10; Peanuts 3.1; Tuna 2.9; Chicken 2.8; Beef 2.4'
    },
    'Glutamic Acid': {
        about: 'The most common amino acid in food and a signal substance in the brain. Free glutamate gives umami taste.',
        sources: 'Parmesan 7; Soy protein 17; Gluten 28; Chicken 4.8; Beef 4'
    },
    Glycine: {
        about: 'The smallest amino acid, a third of collagen. Also used for glutathione, bile and creatine. The body often makes less than would be ideal.',
        tips: 'Skin, slow-cooked cuts and gelatin are the richest.',
        sources: 'Gelatin 19; Pork rind 11; Chicken skin 3.3; Beef 1.5; Pumpkin seeds 1.8'
    },
    Proline: {
        about: 'Made by the body and central to collagen structure.',
        sources: 'Gelatin 12; Parmesan 4; Gluten 9; Pork rind 7; Chicken 1.2'
    },
    Serine: {
        about: 'Made by the body. Builds phosphatidylserine and feeds DNA synthesis.',
        sources: 'Soy protein 4.6; Parmesan 2.1; Egg 0.97; Peanuts 1.3; Chicken 1.2'
    },
    Glutamine: {
        about: 'The most plentiful amino acid in blood. Fuel for gut and immune cells. Demand rises in serious illness.',
        sources: 'Beef; Chicken; Dairy; Cabbage; Legumes'
    },
    Taurine: {
        about: 'A sulfur compound, not part of protein, used in bile, the heart, eyes and muscles. Made by the body; plants contain almost none.',
        sources: 'Scallops 0.8; Mussels 0.65; Chicken leg 0.17; Tuna 0.3; Beef 0.04'
    },
    Citrulline: {
        about: 'Converted to arginine in the kidneys and raises it better than arginine itself. Studied for blood flow and exercise.',
        sources: 'Watermelon 250; Watermelon rind; Cucumber 10; Pumpkin'
    },
    Ornithine: {
        about: 'Part of the urea cycle that removes ammonia. Made by the body.',
        sources: 'Freshwater clams; Cheese; Fish; Meat'
    },
    'Beta-Alanine': {
        about: 'The limiting ingredient for carnosine in muscle. Supplements improve hard efforts of one to four minutes.',
        high: 'Large doses cause harmless tingling.',
        sources: 'Chicken; Beef; Pork; Tuna'
    },
    Hydroxyproline: {
        about: 'An amino acid found almost only in collagen, so it shows how much connective tissue you eat.',
        sources: 'Gelatin 10; Pork rind 7; Chicken skin 2; Bone broth 0.5; Meat 0.2'
    }
};
