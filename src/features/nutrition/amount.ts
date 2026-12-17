import { ESTIMATE_CATEGORIES, ESTIMATE_NUTRIENTS, LEVEL_REFERENCE } from '../../config/categories.ts';
import type { CategoryKey } from '../../types/nutrient.ts';
import { formatAmount } from '../../utils/format.ts';

/** A value with its unit, or a word for nutrients that only have a rough level. */
export function formatIntake(name: string, value: number, unit: string): string {
    if (unit !== 'level') return `${formatAmount(value)} ${unit}`;
    if (value <= 0) return 'None';

    const share = value / (LEVEL_REFERENCE[name] ?? 1);
    if (share >= 1) return 'High';
    return share >= 1 / 3 ? 'Medium' : 'Low';
}

/** An amount followed by its share of the daily target, where there is one. */
export function amountHtml(amount: string, value: number, target: number): string {
    if (target <= 0) return `<span class="source-amount">${amount}</span>`;

    const percent = (value / target) * 100;
    const label = percent > 0 && percent < 1 ? '<1' : String(Math.round(percent));
    return `<span class="source-amount">${amount}<span class="source-percent">${label}%</span></span>`;
}

export function isEstimate(category: CategoryKey, name: string): boolean {
    return ESTIMATE_CATEGORIES.has(category) || ESTIMATE_NUTRIENTS.has(name);
}
