import type { SparseFoodProfile } from '../../../types/food.ts';
import { apple } from './apple.ts';
import { apricot } from './apricot.ts';
import { banana } from './banana.ts';
import { bilberry } from './bilberry.ts';
import { blackberry } from './blackberry.ts';
import { blackcurrant } from './blackcurrant.ts';
import { blueberry } from './blueberry.ts';
import { cantaloupe } from './cantaloupe.ts';
import { cherry } from './cherry.ts';
import { clementine } from './clementine.ts';
import { cloudberry } from './cloudberry.ts';
import { coconut } from './coconut.ts';
import { cranberry } from './cranberry.ts';
import { dates } from './dates.ts';
import { driedApricot } from './driedApricot.ts';
import { driedFig } from './driedFig.ts';
import { fig } from './fig.ts';
import { goldKiwi } from './goldKiwi.ts';
import { gooseberry } from './gooseberry.ts';
import { grapefruit } from './grapefruit.ts';
import { grapes } from './grapes.ts';
import { guava } from './guava.ts';
import { honeydew } from './honeydew.ts';
import { kiwi } from './kiwi.ts';
import { lemon } from './lemon.ts';
import { lime } from './lime.ts';
import { lingonberry } from './lingonberry.ts';
import { lychee } from './lychee.ts';
import { mango } from './mango.ts';
import { nectarine } from './nectarine.ts';
import { orange } from './orange.ts';
import { papaya } from './papaya.ts';
import { passionFruit } from './passionFruit.ts';
import { peach } from './peach.ts';
import { pear } from './pear.ts';
import { persimmon } from './persimmon.ts';
import { pineapple } from './pineapple.ts';
import { plum } from './plum.ts';
import { pomegranate } from './pomegranate.ts';
import { prunes } from './prunes.ts';
import { raisins } from './raisins.ts';
import { raspberry } from './raspberry.ts';
import { redcurrant } from './redcurrant.ts';
import { seaBuckthorn } from './seaBuckthorn.ts';
import { strawberry } from './strawberry.ts';
import { watermelon } from './watermelon.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const FRUIT_FOODS: SparseFoodProfile[] = [
    pineapple,
    pomegranate,
    apple,
    pear,
    banana,
    grapefruit,
    grapes,
    watermelon,
    honeydew,
    cantaloupe,
    clementine,
    orange,
    lemon,
    lime,
    strawberry,
    bilberry,
    blueberry,
    raspberry,
    blackberry,
    lingonberry,
    cranberry,
    blackcurrant,
    redcurrant,
    gooseberry,
    cloudberry,
    seaBuckthorn,
    cherry,
    plum,
    peach,
    nectarine,
    driedApricot,
    apricot,
    mango,
    papaya,
    goldKiwi,
    kiwi,
    passionFruit,
    driedFig,
    fig,
    dates,
    raisins,
    prunes,
    guava,
    lychee,
    persimmon,
    coconut
];
