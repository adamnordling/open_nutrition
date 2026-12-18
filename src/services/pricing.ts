import type { DietItem } from '../types/state.ts';
import { FOOD_PRICE, PRICE_VERIFIED } from '../config/prices.ts';

/** Kr per 100 g, or null for foods without a price (imported products). */
export function pricePer100g(foodKey: string): number | null {
    return FOOD_PRICE[foodKey] ?? null;
}

export function isPriceVerified(foodKey: string): boolean {
    return PRICE_VERIFIED.has(foodKey);
}

export function formatKr(value: number): string {
    return value >= 100 ? String(Math.round(value)) : value >= 10 ? value.toFixed(0) : value.toFixed(1);
}

/** What the logged foods cost, in kr. Foods without a price count as free. */
export function costOf(items: DietItem[]): number {
    return items.reduce((sum, item) => sum + ((pricePer100g(item.foodKey) ?? 0) * item.amount) / 100, 0);
}

/** Exact amount in kr, to the öre. */
export function formatKrExact(value: number): string {
    return value.toFixed(2).replace('.', ',');
}
