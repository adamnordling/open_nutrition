import type { SparseFoodProfile } from '../../../types/food.ts';
import { beefBrain } from './beefBrain.ts';
import { beefHeart } from './beefHeart.ts';
import { beefKidney } from './beefKidney.ts';
import { beefTongue } from './beefTongue.ts';
import { chickenHeart } from './chickenHeart.ts';
import { chickenLiver } from './chickenLiver.ts';
import { gooseLiverPate } from './gooseLiverPate.ts';
import { lambLiver } from './lambLiver.ts';
import { porkLiver } from './porkLiver.ts';
import { thymus } from './thymus.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const OFFAL_FOODS: SparseFoodProfile[] = [
    gooseLiverPate,
    chickenLiver,
    chickenHeart,
    porkLiver,
    lambLiver,
    beefHeart,
    beefKidney,
    beefTongue,
    beefBrain,
    thymus
];
