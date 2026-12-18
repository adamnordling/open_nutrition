import type { SparseFoodProfile } from '../../../types/food.ts';
import { algaeOil } from './algaeOil.ts';
import { iodineSupplement } from './iodineSupplement.ts';
import { ironSupplement } from './ironSupplement.ts';
import { magnesiumSupplement } from './magnesiumSupplement.ts';
import { multivitamin } from './multivitamin.ts';
import { omega3FishOil } from './omega3FishOil.ts';
import { seleniumSupplement } from './seleniumSupplement.ts';
import { vitaminB12 } from './vitaminB12.ts';
import { vitaminCSupplement } from './vitaminCSupplement.ts';
import { vitaminD3 } from './vitaminD3.ts';
import { vitaminK2Supplement } from './vitaminK2Supplement.ts';
import { zincSupplement } from './zincSupplement.ts';

export const SUPPLEMENT_FOODS: SparseFoodProfile[] = [
    vitaminD3,
    vitaminB12,
    omega3FishOil,
    algaeOil,
    multivitamin,
    magnesiumSupplement,
    zincSupplement,
    vitaminCSupplement,
    ironSupplement,
    vitaminK2Supplement,
    iodineSupplement,
    seleniumSupplement
];
