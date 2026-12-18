// Which illustration and colour each food gets. Foods without an entry fall back to a bowl.

export interface Palette {
    /** Highlight, body and shadow colours, then an accent such as a leaf or a stem. */
    l: string;
    m: string;
    d: string;
    a: string;
}

export const PALETTES: Record<string, Palette> = {
    red: { l: '#ff8a80', m: '#e53935', d: '#8e1b17', a: '#4f8f2a' },
    green: { l: '#b5e07a', m: '#6bb43a', d: '#2f6b1c', a: '#3f7d20' },
    darkgreen: { l: '#7fc77a', m: '#2e8b3a', d: '#14501f', a: '#1d6b2a' },
    lime: { l: '#e6ee9c', m: '#aed435', d: '#5d8a10', a: '#3f6b10' },
    yellow: { l: '#fff59d', m: '#fbc02d', d: '#b8860b', a: '#7a5a00' },
    orange: { l: '#ffcc80', m: '#fb8c00', d: '#b34700', a: '#4a8f29' },
    purple: { l: '#c9a0ff', m: '#7e3fbf', d: '#3f1a73', a: '#2e7d32' },
    brown: { l: '#c9a27a', m: '#8d6238', d: '#4e3219', a: '#3b2410' },
    beige: { l: '#fff3dc', m: '#e9cf9c', d: '#b8935a', a: '#8a6a35' },
    white: { l: '#ffffff', m: '#eceff1', d: '#b0bec5', a: '#90a4ae' },
    pink: { l: '#ffc1d6', m: '#ef6f9b', d: '#a8325f', a: '#3f7d20' },
    blue: { l: '#9fc4ff', m: '#3f6fd0', d: '#1d3c85', a: '#2e7d32' },
    black: { l: '#8a8a8a', m: '#3a3a3a', d: '#111111', a: '#666666' },
    gold: { l: '#ffe08a', m: '#e0a526', d: '#8a5a00', a: '#6b4400' },
    tan: { l: '#e8cfa5', m: '#c9a063', d: '#8a6532', a: '#5a3f1a' },
    cream: { l: '#fffaf0', m: '#f6e7c1', d: '#d9c28a', a: '#b89a55' },
    meatred: { l: '#ff9e9e', m: '#d1495b', d: '#7d1f31', a: '#f6e7c1' },
    salmon: { l: '#ffb199', m: '#fa7e5a', d: '#b9472a', a: '#ffd9c9' },
    fish: { l: '#e3eaf0', m: '#9db3c4', d: '#5a7388', a: '#2f4a5e' },
    teal: { l: '#8fe0d8', m: '#2fb3a6', d: '#0e6b63', a: '#0b4f49' },
    water: { l: '#e8f6ff', m: '#a6d8f5', d: '#5aa6d6', a: '#3a7fb0' },
    amber: { l: '#ffd27a', m: '#e08a1e', d: '#8a4b00', a: '#5c3200' },
    wine: { l: '#e0407f', m: '#9c1450', d: '#3b0620', a: '#2a0414' }
};

export type Shape =
    | 'sph' | 'ber' | 'leaf' | 'stalk' | 'root' | 'flor' | 'bread' | 'fil' | 'egg' | 'wedge' | 'bowl' | 'bot' | 'glass'
    | 'jar' | 'mush' | 'pill' | 'mound' | 'bar' | 'cup' | 'fish' | 'shrimp' | 'shell' | 'pot' | 'ban' | 'pear' | 'lem'
    | 'cyl' | 'corn' | 'pump' | 'bulb' | 'pep';

/** id:shape:palette */
const ENTRIES = `
barley:bowl:tan brown_rice:bowl:brown buckwheat:bowl:brown bulgur:bowl:tan couscous:bowl:cream oats:bowl:cream
potato:pot:tan quinoa:bowl:gold rye_bread:bread:brown sweet_potato:pot:orange white_bread:bread:cream
white_pasta:bowl:cream white_rice:bowl:white whole_wheat_bread:bread:tan whole_wheat_pasta:bowl:tan
blue_cheese:wedge:cream brie:wedge:cream cheddar:wedge:orange cream_cheese:jar:white edam:wedge:gold
emmental:wedge:gold feta:wedge:white goat_cheese:wedge:white goat_milk:glass:white gouda:wedge:gold
greek_yoghurt:jar:white halloumi:wedge:cream heavy_cream:glass:cream jarlsberg:wedge:gold kefir:glass:white
mozzarella:sph:white munster:wedge:orange parmesan:wedge:gold quark:jar:white ricotta:jar:white
skim_milk:glass:white skyr:jar:white whole_milk:glass:white yoghurt:jar:white black_tea:cup:brown
coffee:cup:brown green_tea:cup:green tap_water:glass:water mineral_water:bot:water beer:glass:amber
red_wine:glass:wine white_wine:glass:gold vodka:bot:water energy_drink:bot:teal cola_drink:bot:black
orange_juice:glass:orange kombucha:bot:amber oat_drink:glass:cream almonds:bowl:tan avocado:pear:darkgreen
brazil_nuts:bowl:brown butter:bar:yellow cashews:bowl:cream chia_seeds:bowl:black coconut_oil:jar:white
flax_seeds:bowl:brown hazelnuts:bowl:brown hemp_seeds:bowl:green macadamias:bowl:cream olive_oil:bot:lime
olives:ber:green peanut_butter:jar:tan peanuts:bowl:tan pecans:bowl:brown pistachios:bowl:lime
pumpkin_seeds:bowl:green rapeseed_oil:bot:yellow sesame_seeds:bowl:cream sunflower_seeds:bowl:tan
walnuts:bowl:brown brewers_yeast:mound:tan kimchi:jar:red miso:jar:tan nutritional_yeast:mound:yellow
sauerkraut:jar:lime apple:sph:red apricot:sph:orange banana:ban:yellow bilberry:ber:purple blackberry:ber:black
blackcurrant:ber:black blueberry:ber:blue cantaloupe:sph:orange cherry:ber:red clementine:sph:orange
cloudberry:ber:orange coconut:sph:brown cranberry:ber:red dates:ber:brown dried_apricot:ber:orange
dried_fig:ber:purple fig:pear:purple gold_kiwi:sph:yellow gooseberry:ber:lime grapefruit:sph:pink
grapes:ber:purple guava:sph:lime honeydew:sph:lime kiwi:sph:green lemon:lem:yellow lime:lem:lime
lingonberry:ber:red lychee:sph:pink mango:pear:orange nectarine:sph:orange orange:sph:orange papaya:pear:orange
passion_fruit:sph:purple peach:sph:pink pear:pear:lime persimmon:sph:orange pineapple:pump:gold plum:sph:purple
pomegranate:sph:red prunes:ber:purple raisins:ber:brown raspberry:ber:red redcurrant:ber:red
sea_buckthorn:ber:orange strawberry:sph:red watermelon:sph:green millet:bowl:yellow oat_bran:bowl:tan
sorghum:bowl:brown spelt:bowl:tan wheat_bran:bowl:brown wheat_germ:bowl:tan basil:leaf:green chives:stalk:green
cilantro:leaf:green dill:leaf:lime mint:leaf:green oregano_dried:mound:green parsley:leaf:darkgreen
parsley_dried:mound:green rosemary:stalk:darkgreen sage_dried:mound:green thyme:leaf:darkgreen
black_beans:bowl:black black_eyed_peas:bowl:cream chickpeas:bowl:gold edamame:bowl:green fava_beans:bowl:lime
kidney_beans:bowl:red lupin_beans:bowl:yellow mung_beans:bowl:green natto:jar:brown pinto_beans:bowl:tan
soybeans:bowl:cream soy_milk:glass:cream split_peas:bowl:yellow tempeh:bar:tan white_beans:bowl:white
lamb:fil:meatred salami:cyl:meatred turkey:fil:tan chanterelle:mush:orange dried_shiitake:mush:brown
lions_mane:sph:white maitake:mush:tan oyster_mushroom:mush:cream shiitake:mush:brown uv_mushroom:mush:cream
white_mushroom:mush:white beef_brain:sph:pink beef_heart:fil:meatred beef_kidney:fil:brown beef_tongue:fil:pink
chicken_heart:fil:meatred chicken_liver:fil:brown goose_liver_pate:bar:tan lamb_liver:fil:brown
pork_liver:fil:brown thymus:fil:pink avocado_oil:bot:lime beef_tallow:jar:white cocoa_butter:bar:cream
cod_liver_oil:bot:amber corn_oil:bot:yellow flaxseed_oil:bot:amber ghee:jar:gold grapeseed_oil:bot:lime
high_oleic_sunflower_oil:bot:yellow lard:jar:white palm_kernel_oil:bot:orange palm_oil:bot:orange
peanut_oil:bot:amber rice_bran_oil:bot:yellow safflower_oil:bot:yellow sesame_oil:bot:amber soybean_oil:bot:yellow
sunflower_oil:bot:yellow wheat_germ_oil:bot:amber beef:fil:meatred beef_liver:fil:brown chicken:fil:cream
cod:fil:white cottage_cheese:jar:white egg:egg:white herring:fish:fish lentils:bowl:orange mackerel:fish:fish
pork_loin:fil:pink salmon:fil:salmon shrimp:shrimp:orange tofu:bar:cream tuna_canned:jar:fish bbq_sauce:bot:brown
fish_sauce:bot:amber hot_sauce:bot:red hummus:jar:tan ketchup:bot:red mayonnaise:jar:cream mustard:bot:yellow
passata:bot:red pesto:jar:green salsa:jar:red soy_sauce:bot:black tomato_paste:jar:red anchovies:fish:fish
clams:shell:tan crab:shrimp:red mussels:shell:black oysters:shell:tan pike:fish:green salmon_roe:ber:orange
sardines:fish:fish sockeye_salmon:fil:salmon squid:shrimp:cream swordfish:fil:cream trout:fish:salmon
yellowfin_tuna:fil:meatred scallops:shell:cream cocoa_powder:mound:brown dark_chocolate:bar:brown
poppy_seeds:mound:black black_pepper:mound:black capers:ber:green cardamom:mound:lime cayenne:mound:red
celery_seed:mound:tan cinnamon:mound:brown cloves:mound:brown coriander_seed:mound:tan cumin:mound:tan
curry_powder:mound:gold fennel_seed:mound:lime garlic_powder:mound:cream ginger_ground:mound:tan
ginger_fresh:pot:tan mustard_seed:mound:gold nutmeg:mound:brown paprika:mound:red saffron:mound:orange
turmeric:mound:orange asparagus:stalk:green beetroot:root:purple broccoli:flor:darkgreen
brussels_sprouts:sph:green cabbage:sph:lime carrot:root:orange cauliflower:flor:cream celery:stalk:lime
cucumber:cyl:green eggplant:pear:purple garlic:bulb:cream green_beans:stalk:green green_peas:ber:green
jalapeno:cyl:green kale:leaf:darkgreen leek:stalk:white onion:bulb:gold pumpkin:pump:orange radish:root:pink
red_bell_pepper:pep:red romaine_lettuce:leaf:lime spinach:leaf:darkgreen sweet_corn:corn:yellow tomato:sph:red
water_chestnut:bulb:brown zucchini:cyl:green vitamin_d3:pill:gold vitamin_b12:pill:red omega3_fish_oil:pill:amber
algae_oil:pill:green multivitamin:pill:orange magnesium:pill:white zinc:pill:blue vitamin_c:pill:orange
iron:pill:brown vitamin_k2:pill:green iodine:pill:purple selenium:pill:tan
`;

export const FOOD_ART: Record<string, { shape: Shape; palette: string }> = Object.fromEntries(
    ENTRIES.split(/\s+/)
        .filter(Boolean)
        .map(entry => {
            const [id = '', shape = 'bowl', palette = 'tan'] = entry.split(':');
            return [id, { shape: shape as Shape, palette }];
        })
);
