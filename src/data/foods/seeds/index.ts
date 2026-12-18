import type { SparseFoodProfile } from '../../../types/food.ts';
import { cocoaPowder } from './cocoaPowder.ts';
import { darkChocolate } from './darkChocolate.ts';
import { poppySeeds } from './poppySeeds.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const SEED_FOODS: SparseFoodProfile[] = [
    cocoaPowder, poppySeeds, darkChocolate
];
