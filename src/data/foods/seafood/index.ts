import type { SparseFoodProfile } from '../../../types/food.ts';
import { anchovies } from './anchovies.ts';
import { clams } from './clams.ts';
import { crab } from './crab.ts';
import { mussels } from './mussels.ts';
import { oysters } from './oysters.ts';
import { pike } from './pike.ts';
import { salmonRoe } from './salmonRoe.ts';
import { sardines } from './sardines.ts';
import { scallops } from './scallops.ts';
import { sockeyeSalmon } from './sockeyeSalmon.ts';
import { squid } from './squid.ts';
import { swordfish } from './swordfish.ts';
import { trout } from './trout.ts';
import { yellowfinTuna } from './yellowfinTuna.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const SEAFOOD_FOODS: SparseFoodProfile[] = [
    sockeyeSalmon,
    salmonRoe,
    yellowfinTuna,
    sardines,
    anchovies,
    mussels,
    oysters,
    clams,
    scallops,
    crab,
    squid,
    trout,
    swordfish,
    pike
];
