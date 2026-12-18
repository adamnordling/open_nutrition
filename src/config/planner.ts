// How much of each food one day can reasonably hold, and which meal it belongs in.

/** Most grams of a food in one day, by food folder. */
export const FOLDER_CAP: Record<string, number> = {
    vegetables: 250,
    mushrooms: 120,
    fruits: 200,
    dairy: 300,
    legumes: 200,
    seafood: 200,
    offal: 60,
    meat: 200,
    protein: 250,
    carbs: 250,
    fats: 40,
    grains: 100,
    seeds: 30,
    ferments: 60,
    oils: 30,
    herbs: 15,
    spices: 4,
    sauces: 40,
    drinks: 400,
    supplements: 2
};

/** Per-food caps where the folder default is wrong. */
export const FOOD_CAP: Record<string, number> = Object.fromEntries(
    `
    multivitamin:1 tap_water:3000 mineral_water:1500 beer:330 red_wine:150 white_wine:150 vodka:40 orange_juice:250 kombucha:300 oat_drink:300 avocado:150 olives:40 butter:20 peanut_butter:30 cod_liver_oil:10 garlic:10 garlic_powder:3
    jalapeno:20 onion:150 leek:100 radish:60 celery:150 dried_apricot:40 dried_fig:40 raisins:30
    prunes:40 dates:40 coconut:50 lemon:50 lime:30 blue_cheese:60 brie:60 cheddar:60 edam:60 emmental:60
    feta:60 goat_cheese:60 gouda:60 halloumi:60 jarlsberg:60 mozzarella:60 munster:60 parmesan:30
    cream_cheese:40 heavy_cream:100 kefir:400 whole_milk:400 skim_milk:400 goat_milk:300 yoghurt:400
    greek_yoghurt:300 skyr:300 quark:200 ricotta:100 cottage_cheese:200 egg:150 tofu:200 salmon_roe:30
    anchovies:40 sardines:120 goose_liver_pate:40 thymus:50 cocoa_powder:20 dark_chocolate:30
    poppy_seeds:10 nutritional_yeast:15 brewers_yeast:10 miso:30 kimchi:80 sauerkraut:80 fish_sauce:10
    soy_sauce:15 hot_sauce:10 ketchup:30 mayonnaise:20 mustard:15 tomato_paste:30 passata:150 salsa:60
    pesto:30 hummus:60 bbq_sauce:20 capers:15 oat_bran:40 wheat_bran:30 wheat_germ:20 parsley:30
    chives:10 thyme:10 oregano_dried:3 parsley_dried:3 sage_dried:2 ginger_fresh:15 black_pepper:3
    paprika:6 cinnamon:5
    `
        .split(/\s+/)
        .filter(Boolean)
        .map(pair => [pair.split(':')[0] ?? '', Number(pair.split(':')[1])])
);

export type MealSlot = 'breakfast' | 'lunch' | 'snack' | 'dinner';

/** Where a folder's foods go by default. "alt" alternates between lunch and dinner. */
export const FOLDER_SLOT: Record<string, MealSlot | 'alt'> = {
    vegetables: 'alt',
    mushrooms: 'dinner',
    fruits: 'breakfast',
    dairy: 'breakfast',
    legumes: 'lunch',
    seafood: 'dinner',
    offal: 'dinner',
    meat: 'dinner',
    protein: 'alt',
    carbs: 'dinner',
    fats: 'snack',
    grains: 'breakfast',
    seeds: 'snack',
    ferments: 'lunch',
    oils: 'alt',
    herbs: 'alt',
    spices: 'dinner',
    sauces: 'dinner',
    drinks: 'breakfast',
    supplements: 'breakfast'
};

export const FOOD_SLOT: Record<string, MealSlot> = Object.fromEntries(
    `
    egg:breakfast cottage_cheese:breakfast oats:breakfast butter:breakfast white_bread:breakfast
    whole_wheat_bread:breakfast rye_bread:breakfast red_wine:dinner white_wine:dinner beer:dinner vodka:dinner avocado:lunch hummus:lunch tofu:lunch
    `
        .split(/\s+/)
        .filter(Boolean)
        .map(pair => [pair.split(':')[0] ?? '', (pair.split(':')[1] ?? 'dinner') as MealSlot])
);
