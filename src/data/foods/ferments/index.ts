import type { SparseFoodProfile } from '../../../types/food.ts';
import { brewersYeast } from './brewersYeast.ts';
import { kimchi } from './kimchi.ts';
import { miso } from './miso.ts';
import { nutritionalYeast } from './nutritionalYeast.ts';
import { sauerkraut } from './sauerkraut.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const FERMENT_FOODS: SparseFoodProfile[] = [
    nutritionalYeast, brewersYeast, sauerkraut, kimchi, miso
];
