import type { SparseFoodProfile } from '../../../types/food.ts';
import { blueCheese } from './blueCheese.ts';
import { brie } from './brie.ts';
import { cheddar } from './cheddar.ts';
import { creamCheese } from './creamCheese.ts';
import { edam } from './edam.ts';
import { emmental } from './emmental.ts';
import { feta } from './feta.ts';
import { goatCheese } from './goatCheese.ts';
import { goatMilk } from './goatMilk.ts';
import { gouda } from './gouda.ts';
import { greekYoghurt } from './greekYoghurt.ts';
import { halloumi } from './halloumi.ts';
import { heavyCream } from './heavyCream.ts';
import { jarlsberg } from './jarlsberg.ts';
import { kefir } from './kefir.ts';
import { mozzarella } from './mozzarella.ts';
import { munster } from './munster.ts';
import { parmesan } from './parmesan.ts';
import { quark } from './quark.ts';
import { ricotta } from './ricotta.ts';
import { skimMilk } from './skimMilk.ts';
import { skyr } from './skyr.ts';
import { wholeMilk } from './wholeMilk.ts';
import { yoghurt } from './yoghurt.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const DAIRY_FOODS: SparseFoodProfile[] = [
    creamCheese,
    goatCheese,
    blueCheese,
    goatMilk,
    skimMilk,
    greekYoghurt,
    skyr,
    quark,
    kefir,
    yoghurt,
    heavyCream,
    wholeMilk,
    parmesan,
    cheddar,
    gouda,
    edam,
    jarlsberg,
    emmental,
    munster,
    feta,
    mozzarella,
    brie,
    ricotta,
    halloumi
];
