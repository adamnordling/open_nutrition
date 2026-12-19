import type { SparseFoodProfile } from '../../../types/food.ts';
import { chanterelle } from './chanterelle.ts';
import { driedShiitake } from './driedShiitake.ts';
import { lionsMane } from './lionsMane.ts';
import { maitake } from './maitake.ts';
import { oysterMushroom } from './oysterMushroom.ts';
import { shiitake } from './shiitake.ts';
import { uvMushroom } from './uvMushroom.ts';
import { whiteMushroom } from './whiteMushroom.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const MUSHROOM_FOODS: SparseFoodProfile[] = [
    driedShiitake,
    shiitake,
    oysterMushroom,
    maitake,
    chanterelle,
    lionsMane,
    uvMushroom,
    whiteMushroom
];
