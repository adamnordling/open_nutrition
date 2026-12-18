import type { SparseFoodProfile } from '../../../types/food.ts';
import { almonds } from './almonds.ts';
import { avocado } from './avocado.ts';
import { brazilNuts } from './brazilNuts.ts';
import { butter } from './butter.ts';
import { cashews } from './cashews.ts';
import { chiaSeeds } from './chiaSeeds.ts';
import { coconutOil } from './coconutOil.ts';
import { flaxSeeds } from './flaxSeeds.ts';
import { hazelnuts } from './hazelnuts.ts';
import { hempSeeds } from './hempSeeds.ts';
import { macadamias } from './macadamias.ts';
import { oliveOil } from './oliveOil.ts';
import { olives } from './olives.ts';
import { peanutButter } from './peanutButter.ts';
import { peanuts } from './peanuts.ts';
import { pecans } from './pecans.ts';
import { pistachios } from './pistachios.ts';
import { pumpkinSeeds } from './pumpkinSeeds.ts';
import { rapeseedOil } from './rapeseedOil.ts';
import { sesameSeeds } from './sesameSeeds.ts';
import { sunflowerSeeds } from './sunflowerSeeds.ts';
import { walnuts } from './walnuts.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const FAT_FOODS: SparseFoodProfile[] = [
    avocado,
    oliveOil,
    olives,
    rapeseedOil,
    coconutOil,
    peanutButter,
    peanuts,
    butter,
    almonds,
    walnuts,
    cashews,
    pistachios,
    hazelnuts,
    pecans,
    macadamias,
    brazilNuts,
    chiaSeeds,
    flaxSeeds,
    pumpkinSeeds,
    sunflowerSeeds,
    sesameSeeds,
    hempSeeds
];
