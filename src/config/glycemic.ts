// Glycemic index (glucose = 100) of foods with a meaningful amount of carbohydrate. From memory of published
// tables, so approximate; real values shift with ripeness, variety and cooking.

const table = (text: string): Record<string, number> =>
    Object.fromEntries(
        text
            .split(/\s+/)
            .filter(Boolean)
            .map(pair => [pair.split(':')[0] ?? '', Number(pair.split(':')[1])])
    );

/** Used when a food with carbohydrate has no entry. */
export const DEFAULT_GLYCEMIC_INDEX = 40;

export const GLYCEMIC_INDEX: Record<string, number> = table(`
    apple:36 apricot:34 banana:51 bilberry:25 blackberry:25 blackcurrant:25 blueberry:40 cantaloupe:65 cherry:22
    clementine:40 cloudberry:25 coconut:35 cranberry:45 dates:42 dried_apricot:30 dried_fig:61 fig:51 gold_kiwi:50
    gooseberry:25 grapefruit:25 grapes:46 guava:31 honeydew:62 kiwi:50 lemon:20 lime:20 lingonberry:25 lychee:57
    mango:51 nectarine:43 orange:43 papaya:60 passion_fruit:30 peach:42 pear:38 persimmon:50 pineapple:59 plum:40
    pomegranate:35 prunes:29 raisins:64 raspberry:25 redcurrant:25 sea_buckthorn:25 strawberry:40 watermelon:72
    barley:28 brown_rice:68 buckwheat:54 bulgur:48 couscous:65 oats:55 potato:78 quinoa:53 rye_bread:58
    sweet_potato:63 white_bread:75 white_pasta:49 white_rice:73 whole_wheat_bread:74 whole_wheat_pasta:48
    millet:71 oat_bran:55 sorghum:70 spelt:55 wheat_bran:55 wheat_germ:45
    black_beans:30 black_eyed_peas:42 chickpeas:28 edamame:18 fava_beans:79 kidney_beans:24 lupin_beans:15
    mung_beans:31 natto:33 pinto_beans:39 soybeans:16 soy_milk:34 split_peas:32 tempeh:15 white_beans:31 lentils:32
    tofu:15 hummus:6 carrot:39 beetroot:64 pumpkin:75 sweet_corn:52 green_peas:48 green_beans:15 onion:10 tomato:15
    whole_milk:31 skim_milk:32 yoghurt:36 greek_yoghurt:12 skyr:20 kefir:30 goat_milk:31
    ketchup:55 bbq_sauce:50 salsa:35 passata:35 tomato_paste:35 orange_juice:50 cola_drink:63 energy_drink:70
    beer:66 kombucha:30 oat_drink:69 dark_chocolate:23 cocoa_powder:20 kimchi:15 sauerkraut:15 miso:35
`);
