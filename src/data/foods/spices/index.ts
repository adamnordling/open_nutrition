import type { SparseFoodProfile } from '../../../types/food.ts';
import { blackPepper } from './blackPepper.ts';
import { capers } from './capers.ts';
import { cardamom } from './cardamom.ts';
import { cayenne } from './cayenne.ts';
import { celerySeed } from './celerySeed.ts';
import { cinnamon } from './cinnamon.ts';
import { cloves } from './cloves.ts';
import { coriander } from './coriander.ts';
import { cumin } from './cumin.ts';
import { curryPowder } from './curryPowder.ts';
import { fennelSeed } from './fennelSeed.ts';
import { garlicPowder } from './garlicPowder.ts';
import { ginger } from './ginger.ts';
import { gingerFresh } from './gingerFresh.ts';
import { mustardSeed } from './mustardSeed.ts';
import { nutmeg } from './nutmeg.ts';
import { paprika } from './paprika.ts';
import { saffron } from './saffron.ts';
import { turmeric } from './turmeric.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const SPICE_FOODS: SparseFoodProfile[] = [
    garlicPowder,
    gingerFresh,
    curryPowder,
    celerySeed,
    coriander,
    mustardSeed,
    fennelSeed,
    blackPepper,
    turmeric,
    cinnamon,
    cumin,
    paprika,
    cayenne,
    ginger,
    cloves,
    saffron,
    cardamom,
    nutmeg,
    capers
];
