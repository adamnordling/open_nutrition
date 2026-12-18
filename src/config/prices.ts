// Swedish supermarket prices in kr per 100 g of the food as listed. Most come from Willys' public price listing
// (checked once, so they drift); the rest are my own estimates. Neither is a live price.

const table = (text: string): Record<string, number> =>
    Object.fromEntries(
        text
            .split(/\s+/)
            .filter(Boolean)
            .map(pair => [pair.split(':')[0] ?? '', Number(pair.split(':')[1])])
    );

/** Price when a food has no entry of its own, by folder. */
export const FOLDER_PRICE: Record<string, number> = table(`
    vegetables:3 mushrooms:8 fruits:4 dairy:4 legumes:2.5 seafood:15 offal:8 meat:15 protein:12 carbs:2
    fats:15 grains:4 seeds:14 ferments:12 oils:8 herbs:60 spices:100 sauces:8 drinks:1 supplements:2
`);

export const FOOD_PRICE: Record<string, number> = table(`
    algae_oil:600 almonds:34.91 anchovies:52.07 apple:2.74 apricot:10.22 ashwagandha:300 asparagus:11.77
    astaxanthin:600 avocado:9.07 avocado_oil:25 bacopa:400 banana:2.29 barley:2.5 basil:9.95 bbq_sauce:8.45
    beef:15.49 beef_brain:10 beef_heart:8 beef_kidney:7 beef_liver:6.29 beef_tallow:5 beef_tongue:18 beer:2.42
    beetroot:4.58 bilberry:11.73 black_beans:5.72 black_eyed_peas:151.26 black_pepper:44.31 black_tea:0.5
    blackberry:10.09 blackcurrant:11.07 blue_cheese:32.96 blueberry:10.08 brazil_nuts:18.76 brewers_yeast:15.89
    brie:13.88 broccoli:4.64 brown_rice:2.79 brussels_sprouts:4.03 buckwheat:8.72 bulgur:1.85 butter:11.78
    cabbage:2.99 cantaloupe:3.49 capers:23.6 cardamom:100 carnosine:500 carrot:1.99 cashews:18.53
    cauliflower:3.88 cayenne:46.07 celery:4.97 celery_seed:80 chanterelle:15.5 cheddar:22.7 cherry:7.95
    chia_seeds:11.16 chicken:9.48 chicken_heart:4.88 chicken_liver:5.98 chickpeas:4.69 chives:10.53
    cilantro:46.9 cinnamon:46.67 clams:9.98 clementine:3.26 cloudberry:57.33 cloves:101.67 cocoa_butter:30
    cocoa_powder:12.3 coconut:9 coconut_oil:15.98 cod:25.49 cod_liver_oil:80 coffee:1.2 cola_drink:1.29
    coq10:400 cordyceps:400 coriander_seed:46.45 corn_oil:3.29 cottage_cheese:6.08 couscous:4.38 crab:25
    cranberry:16.42 cream_cheese:8.45 creatine:100 cucumber:7.05 cumin:71.39 curcumin:300 curry_powder:54.79
    dark_chocolate:19.93 dates:17.2 digestive_enzymes:400 dill:9.95 dried_apricot:18.45 dried_fig:18.45
    dried_shiitake:56.68 edam:9.73 edamame:6 egg:4.5 eggplant:4.97 emmental:12.38 energy_drink:3.44
    ergothioneine:1000 fava_beans:4.64 fennel_seed:33.62 feta:15.08 fig:19.12 fish_sauce:4.04 flax_seeds:4.3
    flaxseed_oil:8.88 garlic:9.98 garlic_powder:54.4 ghee:15 ginger_fresh:8 ginger_ground:76 glutathione:700
    goat_cheese:19.93 goat_milk:3.29 gold_kiwi:7 goose_liver_pate:25 gooseberry:10 gouda:9.24 grapefruit:3.41
    grapes:8.98 grapeseed_oil:10 greek_yoghurt:3.54 green_beans:4.42 green_peas:3.82 green_tea:0.6
    green_tea_extract:250 guava:10 halloumi:17.2 hazelnuts:23.95 heavy_cream:5.97 hemp_seeds:18.88 herring:14.02
    high_oleic_sunflower_oil:5 honeydew:2.82 hot_sauce:10.49 hummus:11.37 inositol:300 iodine:150 iron:150
    jalapeno:14.88 jarlsberg:13.69 kale:4.2 kefir:1.79 ketchup:3.63 kidney_beans:5.17 kimchi:18.68 kiwi:8.03
    kombucha:6.01 l_carnitine:300 l_theanine:250 lamb:20.6 lamb_liver:6.29 lard:7.59 leek:4.04 lemon:3.93
    lentils:4.71 lime:7.87 lingonberry:6.28 lions_mane:45 lions_mane_extract:400 lupin_beans:6 lychee:12
    macadamias:40 mackerel:8 magnesium:250 maitake:16.58 mango:5.58 mayonnaise:8.61 millet:3.5
    mineral_water:0.63 mint:19.9 miso:25.64 mozzarella:13.92 multivitamin:300 mung_beans:4.45 munster:12
    mussels:11.21 mustard:3.98 mustard_seed:34.86 natto:12 nectarine:4.5 nr:1200 nutmeg:76.37
    nutritional_yeast:17.31 oat_bran:4.57 oat_drink:1.7 oats:1.78 olive_oil:12.12 olives:19.47
    omega3_fish_oil:300 onion:2.2 orange:3.77 orange_juice:2.59 oregano_dried:94.21 oyster_mushroom:14.95
    oysters:40 palm_kernel_oil:6 palm_oil:6.95 papaya:7.46 paprika:21.29 parmesan:28.17 parsley:19.99
    parsley_dried:150 passata:3.98 passion_fruit:9 peach:4.42 peanut_butter:9.97 peanut_oil:8.5 peanuts:6.11
    pear:2.99 pecans:26.63 persimmon:7 pesto:13.95 pike:20 pineapple:4.5 pinto_beans:4.21 pistachios:21.43
    plum:4 pomegranate:7.96 poppy_seeds:29.78 pork_liver:10.59 pork_loin:9.98 potato:1.4 pqq:800 prunes:9.77
    pumpkin:3 pumpkin_seeds:13.14 quark:4.42 quercetin:300 quinoa:9.38 radish:5.95 raisins:10.97
    rapeseed_oil:4.1 raspberry:12.4 red_bell_pepper:9.84 red_wine:12 redcurrant:12 resveratrol:400 rhodiola:400
    rice_bran_oil:10.38 ricotta:8.19 romaine_lettuce:8.45 rosemary:37.25 rye_bread:5.85 safflower_oil:8
    saffron:6000 sage_dried:214.18 salami:16.6 salmon:23.73 salmon_roe:143.75 salsa:8.3 sardines:18.38
    sauerkraut:3.66 scallops:30 sea_buckthorn:11.07 selenium:150 sesame_oil:20.61 sesame_seeds:9.17 shiitake:25
    shrimp:24.98 skim_milk:1.2 skyr:5.22 sockeye_salmon:28 sorghum:6.84 soy_milk:2.02 soy_sauce:10.47
    soybean_oil:3 soybeans:6.41 spelt:3.21 spermidine:800 spinach:9.67 split_peas:2.09 squid:13.4
    strawberry:5.58 sulforaphane:600 sunflower_oil:3.49 sunflower_seeds:5.38 sweet_corn:5.87 sweet_potato:5.98
    swordfish:30 tap_water:0.02 tempeh:14.95 thyme:9.95 thymus:20 tofu:6.97 tomato:7.98 tomato_paste:6.1
    trout:18 tuna_canned:15.81 turkey:16.42 turmeric:18.62 uv_mushroom:7.58 vitamin_b12:100 vitamin_c:150
    vitamin_d3:100 vitamin_k2:300 vodka:30 walnuts:14.47 water_chestnut:9.93 watermelon:2.09 wheat_bran:4.51
    wheat_germ:7.93 wheat_germ_oil:40 white_beans:5.72 white_bread:2.91 white_mushroom:7.58 white_pasta:1.95
    white_rice:3.15 white_wine:12 whole_milk:1.39 whole_wheat_bread:5.98 whole_wheat_pasta:3.16
    yellowfin_tuna:39.95 yoghurt:1.6 zinc:150 zucchini:3.89
`);

/** Foods whose price comes from a Swedish shop (Willys) rather than an estimate. */
export const PRICE_VERIFIED: ReadonlySet<string> = new Set(
    `
    almonds anchovies apple apricot asparagus avocado banana basil bbq_sauce beef beef_liver beer beetroot
    bilberry black_beans black_eyed_peas black_pepper blackberry blackcurrant blue_cheese blueberry brazil_nuts
    brewers_yeast brie broccoli brown_rice brussels_sprouts buckwheat bulgur butter cabbage cantaloupe capers
    cardamom carrot cashews cauliflower cayenne celery chanterelle cheddar cherry chia_seeds chicken
    chicken_heart chicken_liver chickpeas chives cilantro cinnamon clams clementine cloudberry cloves
    cocoa_powder coconut coconut_oil cod cola_drink coriander_seed corn_oil cottage_cheese couscous cranberry
    cream_cheese cucumber cumin curry_powder dark_chocolate dates dill dried_apricot dried_fig dried_shiitake
    edam eggplant emmental energy_drink fava_beans fennel_seed feta fig fish_sauce flax_seeds flaxseed_oil
    garlic garlic_powder ginger_fresh ginger_ground goat_cheese goat_milk gouda grapefruit grapes greek_yoghurt
    green_beans green_peas halloumi hazelnuts heavy_cream hemp_seeds herring honeydew hot_sauce hummus jalapeno
    jarlsberg kale kefir ketchup kidney_beans kimchi kiwi kombucha lamb lamb_liver lard leek lemon lentils lime
    lingonberry maitake mango mayonnaise mineral_water mint miso mozzarella mung_beans mussels mustard
    mustard_seed nutmeg nutritional_yeast oat_bran oat_drink oats olive_oil olives onion orange orange_juice
    oregano_dried oyster_mushroom palm_oil papaya paprika parmesan parsley passata passion_fruit peach
    peanut_butter peanut_oil peanuts pear pecans pesto pinto_beans pistachios plum pomegranate poppy_seeds
    pork_liver pork_loin potato prunes pumpkin pumpkin_seeds quark quinoa radish raisins rapeseed_oil raspberry
    red_bell_pepper rice_bran_oil ricotta romaine_lettuce rosemary rye_bread sage_dried salami salmon salmon_roe
    salsa sardines sauerkraut sea_buckthorn sesame_oil sesame_seeds shrimp skyr sorghum soy_milk soy_sauce
    soybeans spelt spinach split_peas squid strawberry sunflower_oil sunflower_seeds sweet_corn sweet_potato
    tempeh thyme tofu tomato tomato_paste tuna_canned turkey turmeric uv_mushroom walnuts water_chestnut
    watermelon wheat_bran wheat_germ white_beans white_bread white_mushroom white_pasta white_rice whole_milk
    whole_wheat_bread whole_wheat_pasta yellowfin_tuna yoghurt zucchini
    `
        .split(/\s+/)
        .filter(Boolean)
);


/**
 * Kr a day for using a food at all: packaging that cannot be bought by the gram, and what spoils or is
 * trimmed away. This is what makes a long ingredient list cost more than the grams alone.
 */
export const FOLDER_OVERHEAD: Record<string, number> = table(`
    vegetables:1 mushrooms:1 fruits:1 dairy:0.5 legumes:0.5 seafood:2 offal:1.5 meat:2 protein:1.5 carbs:0.3
    fats:0.5 grains:0.3 seeds:0.5 ferments:0.5 oils:0.3 herbs:2 spices:0.5 sauces:0.5 drinks:0 supplements:0
`);

/** Monthly budgets offered, in kr. */
export const BUDGET_OPTIONS: [string, string][] = [
    ['none', 'No limit'],
    ['2000', 'Up to 2 000 kr per month'],
    ['3000', 'Up to 3 000 kr per month'],
    ['4000', 'Up to 4 000 kr per month'],
    ['6000', 'Up to 6 000 kr per month']
];
