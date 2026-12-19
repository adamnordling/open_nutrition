/** Food ids grouped by what they contain or are, so preferences can be checked against what is logged. */

const ids = (text: string): ReadonlySet<string> => new Set(text.split(/\s+/).filter(Boolean));

const BEEF = ids('beef beef_liver beef_heart beef_kidney beef_tongue beef_brain beef_tallow');
const PORK = ids('pork_loin pork_liver salami lard');
const POULTRY = ids('chicken chicken_heart chicken_liver turkey goose_liver_pate');
const OFFAL = ids(
    'beef_liver beef_heart beef_kidney beef_tongue beef_brain chicken_heart chicken_liver goose_liver_pate lamb_liver pork_liver thymus'
);
const FINFISH = ids(
    'cod herring mackerel salmon omega3_fish_oil tuna_canned anchovies pike sardines sockeye_salmon swordfish trout yellowfin_tuna salmon_roe cod_liver_oil fish_sauce'
);
const CRUSTACEANS = ids('shrimp crab');
const MOLLUSCS = ids('clams mussels oysters scallops squid');
const DAIRY = ids(
    'blue_cheese brie cheddar cream_cheese edam emmental feta goat_cheese goat_milk gouda greek_yoghurt halloumi heavy_cream jarlsberg kefir mozzarella munster parmesan quark ricotta skim_milk skyr whole_milk yoghurt cottage_cheese butter ghee pesto'
);
const EGGS = ids('egg mayonnaise');
const OTHER_ANIMAL = ids('lamb');

export const RED_MEAT: ReadonlySet<string> = new Set([...BEEF, ...PORK, ...OTHER_ANIMAL, 'lamb_liver']);
export const PORK_FOODS = PORK;
export const BEEF_FOODS = BEEF;
export const SHELLFISH_FOODS: ReadonlySet<string> = new Set([...CRUSTACEANS, ...MOLLUSCS]);
export const MEAT_AND_POULTRY: ReadonlySet<string> = new Set([...RED_MEAT, ...POULTRY, ...OFFAL]);
/** Flesh of any animal: what a vegetarian skips. */
export const FLESH: ReadonlySet<string> = new Set([...MEAT_AND_POULTRY, ...FINFISH, ...CRUSTACEANS, ...MOLLUSCS]);
export const DAIRY_FOODS_SET = DAIRY;
/** Anything from an animal: what a vegan skips. */
export const ANIMAL: ReadonlySet<string> = new Set([...FLESH, ...DAIRY, ...EGGS]);

export const ALLERGEN_FOODS: Record<string, ReadonlySet<string>> = {
    peanuts: ids('peanuts peanut_butter peanut_oil'),
    treeNuts: ids('almonds brazil_nuts cashews hazelnuts macadamias pecans pistachios walnuts pesto'),
    milk: DAIRY,
    eggs: EGGS,
    fish: FINFISH,
    shellfish: CRUSTACEANS,
    molluscs: MOLLUSCS,
    soy: ids('soybeans soy_milk tofu tempeh edamame natto miso soy_sauce'),
    wheat: ids(
        'white_bread whole_wheat_bread white_pasta whole_wheat_pasta couscous bulgur spelt wheat_bran wheat_germ wheat_germ_oil rye_bread soy_sauce'
    ),
    sesame: ids('sesame_seeds sesame_oil hummus'),
    mustard: ids('mustard mustard_seed mayonnaise'),
    celery: ids('celery celery_seed'),
    lupin: ids('lupin_beans'),
    sulphites: ids('dried_apricot raisins dried_fig red_wine white_wine')
};

export const GLUTEN_FOODS: ReadonlySet<string> = new Set([
    ...(ALLERGEN_FOODS['wheat'] ?? []),
    ...ids('barley oats oat_bran beer')
]);

/** High in fermentable carbohydrates (FODMAPs). */
export const FODMAP_FOODS: ReadonlySet<string> = new Set([
    ...GLUTEN_FOODS,
    ...ids(
        'onion garlic leek garlic_powder chives cauliflower asparagus beetroot brussels_sprouts cabbage green_peas sweet_corn celery white_mushroom shiitake dried_shiitake oyster_mushroom maitake chanterelle black_beans black_eyed_peas chickpeas fava_beans kidney_beans lupin_beans mung_beans pinto_beans soybeans split_peas white_beans lentils apple pear peach plum nectarine apricot blackberry cherry mango watermelon persimmon dates dried_apricot prunes dried_fig raisins whole_milk skim_milk goat_milk yoghurt ricotta quark cottage_cheese cream_cheese cashews pistachios soy_milk'
    )
]);

export const AVOID_FOODS: Record<string, ReadonlySet<string>> = {
    redMeat: RED_MEAT,
    pork: PORK,
    fish: new Set([...FINFISH, ...CRUSTACEANS, ...MOLLUSCS]),
    offal: OFFAL,
    mushrooms: ids('white_mushroom shiitake dried_shiitake oyster_mushroom maitake chanterelle lions_mane uv_mushroom'),
    alliums: ids('onion garlic leek garlic_powder chives'),
    nightshades: ids(
        'tomato eggplant red_bell_pepper jalapeno potato cayenne paprika ketchup passata tomato_paste salsa bbq_sauce hot_sauce curry_powder'
    ),
    spicy: ids('jalapeno cayenne hot_sauce salsa curry_powder'),
    ultraProcessed: ids('salami ketchup mayonnaise bbq_sauce goose_liver_pate white_bread peanut_butter')
};

/** Grains, legumes, dairy and refined oils: what paleo leaves out. */
export const NOT_PALEO: ReadonlySet<string> = new Set([
    ...DAIRY,
    ...ids('beer oat_drink'),
    ...ids(
        'barley brown_rice buckwheat bulgur couscous oats quinoa rye_bread white_bread white_pasta white_rice whole_wheat_bread whole_wheat_pasta millet oat_bran sorghum spelt wheat_bran wheat_germ peanuts peanut_butter soybean_oil corn_oil rapeseed_oil lupin_beans black_beans black_eyed_peas chickpeas edamame fava_beans kidney_beans mung_beans natto pinto_beans soybeans soy_milk split_peas tempeh white_beans lentils tofu hummus soy_sauce miso'
    )
]);

export const HIGH_PURINE_FOODS = ids(
    'anchovies sardines herring mackerel beef_liver chicken_liver lamb_liver pork_liver beef_kidney thymus goose_liver_pate brewers_yeast'
);
export const REFINED_CARBS = ids('white_bread white_pasta white_rice couscous');

export const SUPPLEMENTS = ids(
    'vitamin_d3 vitamin_b12 omega3_fish_oil algae_oil multivitamin magnesium zinc vitamin_c iron vitamin_k2 iodine selenium coq10 pqq nr inositol creatine l_theanine carnosine l_carnitine ergothioneine spermidine ashwagandha lions_mane_extract cordyceps rhodiola bacopa digestive_enzymes curcumin resveratrol quercetin astaxanthin green_tea_extract sulforaphane glutathione'
);
/** The supplements the "Basics" choice allows. */
export const SUPPLEMENT_BASICS = ids('multivitamin vitamin_d3 vitamin_b12 omega3_fish_oil algae_oil');

/** Water and the like: fine on every diet. */
export const NEUTRAL_DRINKS = ids('tap_water mineral_water');
export const ALCOHOL = ids('beer red_wine white_wine vodka');
/** Drinks and supplements the planner never picks on its own. */
export const PLANNER_SKIP = ids('energy_drink cola_drink');
/** Supplements that stimulate the immune system, which autoimmune conditions argue against. */
export const IMMUNE_STIMULATING = ids('ashwagandha lions_mane_extract cordyceps');
