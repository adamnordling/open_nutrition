import type { SparseFoodProfile } from '../../../types/food.ts';
import { bbqSauce } from './bbqSauce.ts';
import { fishSauce } from './fishSauce.ts';
import { hotSauce } from './hotSauce.ts';
import { hummus } from './hummus.ts';
import { ketchup } from './ketchup.ts';
import { mayonnaise } from './mayonnaise.ts';
import { mustard } from './mustard.ts';
import { passata } from './passata.ts';
import { pesto } from './pesto.ts';
import { salsa } from './salsa.ts';
import { soySauce } from './soySauce.ts';
import { tomatoPaste } from './tomatoPaste.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const SAUCE_FOODS: SparseFoodProfile[] = [
    tomatoPaste,
    passata,
    hotSauce,
    fishSauce,
    soySauce,
    ketchup,
    mayonnaise,
    mustard,
    bbqSauce,
    pesto,
    salsa,
    hummus
];
