import type { SparseFoodProfile } from '../../../types/food.ts';
import { avocadoOil } from './avocadoOil.ts';
import { beefTallow } from './beefTallow.ts';
import { cocoaButter } from './cocoaButter.ts';
import { codLiverOil } from './codLiverOil.ts';
import { cornOil } from './cornOil.ts';
import { flaxseedOil } from './flaxseedOil.ts';
import { ghee } from './ghee.ts';
import { grapeseedOil } from './grapeseedOil.ts';
import { highOleicSunflowerOil } from './highOleicSunflowerOil.ts';
import { lard } from './lard.ts';
import { palmKernelOil } from './palmKernelOil.ts';
import { palmOil } from './palmOil.ts';
import { peanutOil } from './peanutOil.ts';
import { riceBranOil } from './riceBranOil.ts';
import { safflowerOil } from './safflowerOil.ts';
import { sesameOil } from './sesameOil.ts';
import { soybeanOil } from './soybeanOil.ts';
import { sunflowerOil } from './sunflowerOil.ts';
import { wheatGermOil } from './wheatGermOil.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const OIL_FOODS: SparseFoodProfile[] = [
    highOleicSunflowerOil,
    palmKernelOil,
    wheatGermOil,
    cocoaButter,
    codLiverOil,
    sunflowerOil,
    safflowerOil,
    cornOil,
    soybeanOil,
    palmOil,
    avocadoOil,
    sesameOil,
    peanutOil,
    flaxseedOil,
    grapeseedOil,
    riceBranOil,
    lard,
    beefTallow,
    ghee
];
