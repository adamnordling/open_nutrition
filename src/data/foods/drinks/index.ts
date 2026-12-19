import type { SparseFoodProfile } from '../../../types/food.ts';
import { blackTea } from './blackTea.ts';
import { coffee } from './coffee.ts';
import { greenTea } from './greenTea.ts';
import { tapWater } from './tapWater.ts';
import { mineralWater } from './mineralWater.ts';
import { beer } from './beer.ts';
import { redWine } from './redWine.ts';
import { whiteWine } from './whiteWine.ts';
import { vodka } from './vodka.ts';
import { energyDrink } from './energyDrink.ts';
import { colaDrink } from './colaDrink.ts';
import { orangeJuice } from './orangeJuice.ts';
import { kombucha } from './kombucha.ts';
import { oatDrink } from './oatDrink.ts';

// Order matters for matching imported product names: the longer name must come before the one it contains
export const DRINK_FOODS: SparseFoodProfile[] = [
    greenTea,
    coffee,
    blackTea,
    tapWater,
    mineralWater,
    beer,
    redWine,
    whiteWine,
    vodka,
    energyDrink,
    colaDrink,
    orangeJuice,
    kombucha,
    oatDrink
];
