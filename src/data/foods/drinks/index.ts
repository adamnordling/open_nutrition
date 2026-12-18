import type { SparseFoodProfile } from '../../../types/food.ts';
import { blackTea } from './blackTea.ts';
import { coffee } from './coffee.ts';
import { greenTea } from './greenTea.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const DRINK_FOODS: SparseFoodProfile[] = [
    greenTea, coffee, blackTea
];
