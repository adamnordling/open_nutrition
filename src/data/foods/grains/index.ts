import type { SparseFoodProfile } from '../../../types/food.ts';
import { millet } from './millet.ts';
import { oatBran } from './oatBran.ts';
import { sorghum } from './sorghum.ts';
import { spelt } from './spelt.ts';
import { wheatBran } from './wheatBran.ts';
import { wheatGerm } from './wheatGerm.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const GRAIN_FOODS: SparseFoodProfile[] = [
    wheatGerm, wheatBran, oatBran, millet, sorghum, spelt
];
