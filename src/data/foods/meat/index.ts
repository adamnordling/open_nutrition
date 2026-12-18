import type { SparseFoodProfile } from '../../../types/food.ts';
import { lamb } from './lamb.ts';
import { salami } from './salami.ts';
import { turkey } from './turkey.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const MEAT_FOODS: SparseFoodProfile[] = [
    turkey, lamb, salami
];
