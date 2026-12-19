import type { SparseFoodProfile } from '../../../types/food.ts';
import { blackBeans } from './blackBeans.ts';
import { blackEyedPeas } from './blackEyedPeas.ts';
import { chickpeas } from './chickpeas.ts';
import { edamame } from './edamame.ts';
import { favaBeans } from './favaBeans.ts';
import { kidneyBeans } from './kidneyBeans.ts';
import { lupinBeans } from './lupinBeans.ts';
import { mungBeans } from './mungBeans.ts';
import { natto } from './natto.ts';
import { pintoBeans } from './pintoBeans.ts';
import { soyMilk } from './soyMilk.ts';
import { soybeans } from './soybeans.ts';
import { splitPeas } from './splitPeas.ts';
import { tempeh } from './tempeh.ts';
import { whiteBeans } from './whiteBeans.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const LEGUME_FOODS: SparseFoodProfile[] = [
    soybeans,
    edamame,
    natto,
    tempeh,
    blackBeans,
    whiteBeans,
    kidneyBeans,
    pintoBeans,
    chickpeas,
    splitPeas,
    favaBeans,
    blackEyedPeas,
    mungBeans,
    lupinBeans,
    soyMilk
];
