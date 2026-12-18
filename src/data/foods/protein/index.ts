import type { SparseFoodProfile } from '../../../types/food.ts';
import { beef } from './beef.ts';
import { beefLiver } from './beefLiver.ts';
import { chicken } from './chicken.ts';
import { cod } from './cod.ts';
import { cottageCheese } from './cottageCheese.ts';
import { egg } from './egg.ts';
import { herring } from './herring.ts';
import { lentils } from './lentils.ts';
import { mackerel } from './mackerel.ts';
import { pork } from './pork.ts';
import { salmon } from './salmon.ts';
import { shrimp } from './shrimp.ts';
import { tofu } from './tofu.ts';
import { tuna } from './tuna.ts';

export const PROTEIN_FOODS: SparseFoodProfile[] = [
    chicken,
    beefLiver,
    beef,
    pork,
    egg,
    salmon,
    mackerel,
    herring,
    cod,
    tuna,
    shrimp,
    cottageCheese,
    lentils,
    tofu
];
