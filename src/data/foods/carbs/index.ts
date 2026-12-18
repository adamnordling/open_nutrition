import type { SparseFoodProfile } from '../../../types/food.ts';
import { barley } from './barley.ts';
import { brownRice } from './brownRice.ts';
import { buckwheat } from './buckwheat.ts';
import { bulgur } from './bulgur.ts';
import { couscous } from './couscous.ts';
import { oats } from './oats.ts';
import { potato } from './potato.ts';
import { quinoa } from './quinoa.ts';
import { ryeBread } from './ryeBread.ts';
import { sweetPotato } from './sweetPotato.ts';
import { whiteBread } from './whiteBread.ts';
import { whitePasta } from './whitePasta.ts';
import { whiteRice } from './whiteRice.ts';
import { wholeWheatBread } from './wholeWheatBread.ts';
import { wholeWheatPasta } from './wholeWheatPasta.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const CARB_FOODS: SparseFoodProfile[] = [
    sweetPotato,
    potato,
    brownRice,
    whiteRice,
    wholeWheatPasta,
    whitePasta,
    wholeWheatBread,
    ryeBread,
    whiteBread,
    oats,
    quinoa,
    bulgur,
    couscous,
    buckwheat,
    barley
];
