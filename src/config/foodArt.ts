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

/** id:shape:palette */
const ENTRIES = `
barley:grain:tan brown_rice:rice:brown buckwheat:buckwheat:brown bulgur:grain:tan couscous:round:cream
oats:flakes:cream potato:potato:tan quinoa:quinoa:gold rye_bread:ryeloaf:brown sweet_potato:sweetpotato:orange
white_bread:whiteloaf:cream white_pasta:pasta:cream white_rice:rice:white whole_wheat_bread:wheatloaf:tan
whole_wheat_pasta:pasta:tan blue_cheese:blue:cream brie:brie:cream cheddar:cheddar:orange cream_cheese:tub:white
edam:edamball:gold emmental:swiss:gold feta:fetacubes:white goat_cheese:cheeselog:white goat_milk:carton:white
gouda:cheddar:gold greek_yoghurt:yoghurtcup:white halloumi:halloumi:cream heavy_cream:cream:cream
jarlsberg:swiss:gold kefir:kefirbottle:white mozzarella:mozzarella:white munster:cheddar:orange
parmesan:parmesan:gold quark:tub:white ricotta:tub:white skim_milk:glass:white skyr:yoghurtcup:white
whole_milk:carton:white yoghurt:yoghurtcup:white black_tea:teacup:brown coffee:mug:brown green_tea:teacup:green
tap_water:glass:water mineral_water:waterbottle:water beer:beerglass:amber red_wine:wineglass:wine
white_wine:wineglass:gold vodka:glass:water energy_drink:can:teal cola_drink:can:black orange_juice:glass:orange
kombucha:beerbottle:amber oat_drink:carton:cream almonds:almond:tan avocado:avocado:darkgreen
brazil_nuts:brazil:brown butter:buttern:yellow cashews:cashew:cream chia_seeds:seedtiny:black
coconut_oil:jar:white flax_seeds:seedtiny:brown hazelnuts:hazelnut:brown hemp_seeds:round:green
macadamias:macadamia:cream olive_oil:oilbottle:lime olives:olive:green peanut_butter:jar:tan peanuts:peanut:tan
pecans:pecan:brown pistachios:pistachio:lime pumpkin_seeds:pumpkinseed:green rapeseed_oil:oilbottle:yellow
sesame_seeds:seedtiny:cream sunflower_seeds:sunflowerseed:tan walnuts:walnut:brown brewers_yeast:powder:tan
kimchi:jar:red miso:jar:tan nutritional_yeast:flakes:yellow sauerkraut:jar:lime apple:apple:red
apricot:peach:orange banana:banana:yellow bilberry:blueberry:purple blackberry:bramble:black
blackcurrant:currant:black blueberry:blueberry:blue cantaloupe:melon:orange cherry:cherry:red
clementine:citrus:orange cloudberry:bramble:orange coconut:coconut:brown cranberry:cranberry:red
dates:dates:brown dried_apricot:driedapricot:orange dried_fig:driedfig:purple fig:fig:purple
gold_kiwi:kiwi:yellow gooseberry:gooseberry:lime grapefruit:citrus:pink grapes:grapes:purple guava:guava:lime
honeydew:honeydew:lime kiwi:kiwi:green lemon:lemon:yellow lime:lemon:lime lingonberry:cranberry:red
lychee:lychee:pink mango:mango:orange nectarine:peach:orange orange:orange:orange papaya:papaya:orange
passion_fruit:passion:purple peach:peach:pink pear:pear:lime persimmon:persimmon:orange pineapple:pineapple:gold
plum:plum:purple pomegranate:pomegranate:red prunes:prune:purple raisins:raisin:brown raspberry:bramble:red
redcurrant:currant:red sea_buckthorn:buckthorn:orange strawberry:strawberry:red watermelon:watermelon:green
millet:round:yellow oat_bran:flakes:tan sorghum:grain:brown spelt:grain:tan wheat_bran:flakes:brown
wheat_germ:flakes:tan basil:basil:green chives:chives:green cilantro:cilantro:green dill:dill:lime
mint:mint:green oregano_dried:spicejar:green parsley:parsley:darkgreen parsley_dried:spicejar:green
rosemary:rosemary:darkgreen sage_dried:spicejar:green thyme:thyme:darkgreen black_beans:beanbowl:black
black_eyed_peas:beanbowl:cream chickpeas:chickpea:gold edamame:edamame:green fava_beans:beanbowl:lime
kidney_beans:beanbowl:red lupin_beans:pea:yellow mung_beans:pea:green natto:natto:brown pinto_beans:beanbowl:tan
soybeans:pea:cream soy_milk:carton:cream split_peas:lentil:yellow tempeh:tempeh:tan white_beans:beanbowl:white
lamb:lambrib:meatred salami:salami:meatred turkey:drumstick:tan chanterelle:chanterelle:orange
dried_shiitake:shiitake:brown lions_mane:lionsmane:white maitake:maitake:tan oyster_mushroom:oystermush:cream
shiitake:shiitake:brown uv_mushroom:button:cream white_mushroom:button:white beef_brain:brain:pink
beef_heart:heart:meatred beef_kidney:kidney:brown beef_tongue:tongue:pink chicken_heart:heart:meatred
chicken_liver:liver:brown goose_liver_pate:pate:tan lamb_liver:liver:brown pork_liver:liver:brown
thymus:thymus:pink avocado_oil:oilbottle:lime beef_tallow:jar:white cocoa_butter:bar:cream
cod_liver_oil:oilbottle:amber corn_oil:oilbottle:yellow flaxseed_oil:oilbottle:amber ghee:jar:gold
grapeseed_oil:oilbottle:lime high_oleic_sunflower_oil:oilbottle:yellow lard:jar:white
palm_kernel_oil:oilbottle:orange palm_oil:oilbottle:orange peanut_oil:oilbottle:amber
rice_bran_oil:oilbottle:yellow safflower_oil:oilbottle:yellow sesame_oil:cruet:amber soybean_oil:oilbottle:yellow
sunflower_oil:oilbottle:yellow wheat_germ_oil:cruet:amber beef:steak:meatred beef_liver:liver:brown
chicken:drumstick:cream cod:codfillet:white cottage_cheese:tub:white egg:egg:white herring:fish:fish
lentils:lentil:orange mackerel:mackerel:fish pork_loin:chop:pink salmon:salmon:salmon shrimp:shrimp:orange
tofu:tofu:cream tuna_canned:tin:fish bbq_sauce:squeeze:brown fish_sauce:soybottle:amber hot_sauce:hotbottle:red
hummus:jar:tan ketchup:ketchupbottle:red mayonnaise:jar:cream mustard:squeeze:yellow passata:oilbottle:red
pesto:jar:green salsa:jar:red soy_sauce:soybottle:black tomato_paste:tube:red anchovies:anchovy:fish
clams:clam:tan crab:crab:red mussels:mussel:black oysters:oystershell:tan pike:pike:green salmon_roe:roe:orange
sardines:sardines:fish sockeye_salmon:salmon:salmon squid:squid:cream swordfish:swordsteak:cream
trout:trout:salmon yellowfin_tuna:tunasteak:meatred scallops:scallop:cream cocoa_powder:powder:brown
dark_chocolate:chocbar:brown poppy_seeds:seedtiny:black black_pepper:peppercorn:black capers:caper:green
cardamom:cardamom:lime cayenne:powder:red celery_seed:seedgrain:tan cinnamon:cinnamon:brown cloves:cloves:brown
coriander_seed:seedgrain:tan cumin:seedgrain:tan curry_powder:powder:gold fennel_seed:seedgrain:lime
garlic_powder:powder:cream ginger_ground:powder:tan ginger_fresh:ginger:tan mustard_seed:peppercorn:gold
nutmeg:nutmeg:brown paprika:powder:red saffron:saffron:orange turmeric:turmeric:orange asparagus:asparagus:green
beetroot:beet:purple broccoli:broccoli:darkgreen brussels_sprouts:sprouts:green cabbage:cabbage:lime
carrot:carrot:orange cauliflower:cauliflower:cream celery:celery:lime cucumber:cucumber:green
eggplant:eggplant:purple garlic:garlic:cream green_beans:beans:green green_peas:peapod:green jalapeno:chili:green
kale:kale:darkgreen leek:leek:white onion:onion:gold pumpkin:pumpkin:orange radish:radish:pink
red_bell_pepper:pepper:red romaine_lettuce:romaine:lime spinach:spinach:darkgreen sweet_corn:corn:yellow
tomato:tomato:red water_chestnut:chestnut:brown zucchini:zucchini:green vitamin_d3:softgel:gold
vitamin_b12:tablet:red omega3_fish_oil:softgel:amber algae_oil:softgel:green multivitamin:pillbottle:orange
magnesium:tablet:white zinc:tablet:blue vitamin_c:tablet:orange iron:tablet:brown vitamin_k2:softgel:green
iodine:tablet:purple selenium:tablet:tan ashwagandha:capsule:tan astaxanthin:softgel:red bacopa:capsule:green
carnosine:capsule:white coq10:softgel:orange cordyceps:capsule:brown creatine:powderjar:white
curcumin:capsule:orange digestive_enzymes:capsule:cream ergothioneine:capsule:purple glutathione:capsule:white
green_tea_extract:capsule:green inositol:powderjar:white l_carnitine:capsule:white l_theanine:capsule:teal
lions_mane_extract:capsule:cream nr:capsule:cream pqq:capsule:purple quercetin:capsule:yellow
resveratrol:capsule:wine rhodiola:capsule:pink spermidine:capsule:tan sulforaphane:capsule:darkgreen
`;

export const FOOD_ART: Record<string, { shape: string; palette: string }> = Object.fromEntries(
    ENTRIES.split(/\s+/)
        .filter(Boolean)
        .map(entry => {
            const [id = '', shape = 'bowl', palette = 'tan'] = entry.split(':');
            return [id, { shape, palette }];
        })
);
