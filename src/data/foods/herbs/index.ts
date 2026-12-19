import type { SparseFoodProfile } from '../../../types/food.ts';
import { basil } from './basil.ts';
import { chives } from './chives.ts';
import { cilantro } from './cilantro.ts';
import { dill } from './dill.ts';
import { mint } from './mint.ts';
import { oreganoDried } from './oreganoDried.ts';
import { parsley } from './parsley.ts';
import { parsleyDried } from './parsleyDried.ts';
import { rosemary } from './rosemary.ts';
import { sageDried } from './sageDried.ts';
import { thyme } from './thyme.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const HERB_FOODS: SparseFoodProfile[] = [
    parsleyDried,
    oreganoDried,
    sageDried,
    parsley,
    basil,
    cilantro,
    dill,
    mint,
    thyme,
    rosemary,
    chives
];
