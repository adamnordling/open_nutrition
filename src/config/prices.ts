// Rough Swedish supermarket prices, in kr per 100 g of the food as listed. Estimates, not live prices.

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
    asparagus:12 brussels_sprouts:4 spinach:5 kale:5 green_beans:6 green_peas:3 jalapeno:8 red_bell_pepper:5
    tomato:4 cucumber:3 broccoli:4 cauliflower:3.5 garlic:8 beetroot:2.5 carrot:1.5 cabbage:1.5 onion:1.5
    pumpkin:2 sweet_corn:4 romaine_lettuce:5 celery:3 leek:3 radish:5 eggplant:4 zucchini:3.5 waterChestnut:6
    water_chestnut:6 blueberry:10 raspberry:12 blackberry:12 strawberry:7 lingonberry:8 cloudberry:40 bilberry:8
    blackcurrant:8 redcurrant:12 gooseberry:10 cranberry:10 sea_buckthorn:15 pomegranate:8 mango:6 papaya:8
    pineapple:3 lychee:12 passion_fruit:15 fig:12 dried_fig:15 dried_apricot:12 dates:10 raisins:8 prunes:8
    banana:2.2 apple:3 orange:3 lemon:4 lime:5 grapes:6 watermelon:1.5 honeydew:2.5 cantaloupe:2.5 kiwi:5
    gold_kiwi:7 grapefruit:3 clementine:4 pear:3.5 plum:4 peach:4.5 nectarine:4.5 apricot:6 cherry:10 guava:10
    persimmon:7 coconut:6 whole_milk:1.3 skim_milk:1.2 goat_milk:2.5 kefir:1.8 yoghurt:1.5 greek_yoghurt:3
    skyr:2.3 quark:2.5 cottage_cheese:3 ricotta:5 heavy_cream:3.5 cream_cheese:5 cheddar:10 edam:9 gouda:9
    emmental:12 jarlsberg:10 parmesan:22 mozzarella:6 feta:9 halloumi:10 brie:14 blue_cheese:16 goat_cheese:18
    munster:12 butter:7 edamame:6 tempeh:10 natto:12 tofu:5 soy_milk:1.2 lupin_beans:6 chickpeas:2 lentils:2
    beef:17 beef_liver:7 chicken:11 pork_loin:11 turkey:14 lamb:22 salami:22 egg:4.5 cod:15 herring:8
    mackerel:8 salmon:20 shrimp:20 tuna_canned:12 anchovies:18 clams:12 crab:25 mussels:8 oysters:40 pike:20
    salmon_roe:60 sardines:9 sockeye_salmon:28 squid:15 swordfish:30 trout:18 yellowfin_tuna:30 beef_brain:10
    beef_heart:8 beef_kidney:7 beef_tongue:18 chicken_heart:8 chicken_liver:6 goose_liver_pate:25 lamb_liver:8
    pork_liver:5 thymus:20 brown_rice:3 oats:1.5 potato:1.5 sweet_potato:3 quinoa:8 couscous:3 bulgur:3
    barley:2.5 buckwheat:5 white_bread:3.5 whole_wheat_bread:3.5 rye_bread:3 white_pasta:2.5 whole_wheat_pasta:2.5
    white_rice:2.5 millet:3.5 oat_bran:4 sorghum:6 spelt:4 wheat_bran:3 wheat_germ:6 almonds:20 brazil_nuts:35
    cashews:22 hazelnuts:20 macadamias:40 pecans:40 pistachios:35 walnuts:22 peanuts:9 peanut_butter:6 chia_seeds:14
    flax_seeds:7 hemp_seeds:25 pumpkin_seeds:14 sesame_seeds:10 sunflower_seeds:7 avocado:8 olives:9
    cocoa_powder:12 dark_chocolate:15 poppy_seeds:14 brewers_yeast:20 kimchi:10 miso:12 nutritional_yeast:35
    sauerkraut:4 olive_oil:6.5 avocado_oil:25 beef_tallow:5 cocoa_butter:30 cod_liver_oil:80 corn_oil:3.5
    flaxseed_oil:25 ghee:15 grapeseed_oil:10 high_oleic_sunflower_oil:5 lard:4 palm_kernel_oil:6 palm_oil:6
    peanut_oil:7 rice_bran_oil:8 safflower_oil:8 sesame_oil:15 soybean_oil:3 sunflower_oil:3.5 wheat_germ_oil:40
    coconut_oil:8 rapeseed_oil:3 parsley:30 oregano_dried:200 parsley_dried:150 sage_dried:200 black_pepper:120
    capers:40 cardamom:400 cayenne:100 celery_seed:150 cinnamon:100 cloves:300 coriander_seed:150 cumin:120
    curry_powder:100 fennel_seed:150 garlic_powder:100 ginger_ground:120 ginger_fresh:6 mustard_seed:80
    nutmeg:400 paprika:80 saffron:6000 turmeric:120 bbq_sauce:7 fish_sauce:10 hot_sauce:15 hummus:10 ketchup:4
    mayonnaise:7 mustard:6 passata:2 pesto:18 salsa:8 soy_sauce:8 tomato_paste:7 shiitake:20 dried_shiitake:120
    chanterelle:30 maitake:40 oyster_mushroom:20 lions_mane:45 uv_mushroom:12 white_mushroom:8 coffee:1.2
    black_tea:0.5 green_tea:0.6 vitamin_d3:100 vitamin_b12:100 omega3_fish_oil:300 algae_oil:600
    multivitamin:300 tap_water:0.02 mineral_water:0.6 beer:1.5 red_wine:12 white_wine:12 vodka:30
    energy_drink:6 cola_drink:1.5 orange_juice:2.5 kombucha:5 oat_drink:1.5 coq10:400 pqq:800 nr:1200
    inositol:300 creatine:100 l_theanine:250 carnosine:500 l_carnitine:300 ergothioneine:1000 spermidine:800
    ashwagandha:300 lions_mane_extract:400 cordyceps:400 rhodiola:400 bacopa:400 digestive_enzymes:400
    curcumin:300 resveratrol:400 quercetin:300 astaxanthin:600 green_tea_extract:250 sulforaphane:600
    glutathione:700 magnesium:250 zinc:150 vitamin_c:150 iron:150 vitamin_k2:300 iodine:150 selenium:150
`);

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
