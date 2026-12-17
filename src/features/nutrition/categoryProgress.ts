import type { CategoryKey } from '../../types/nutrient.ts';
import { LIMIT_CATEGORIES } from '../../config/categories.ts';
import { getCategoryProgress } from '../../services/nutrition.ts';
import type { PanelData } from './nutrientRow.ts';

/** One percentage, or one per compared food. */
export function progressBadgeHtml(category: CategoryKey, data: PanelData): string {
    if (data.mode === 'single') {
        const progress = getCategoryProgress(category, data.totals);
        return progress === null ? '' : `${progress}%`;
    }

    return data.sides
        .map(({ totals, color }) => `<span style="color: ${color};">${getCategoryProgress(category, totals) ?? 0}%</span>`)
        .join(' <span class="vs-divider">vs</span> ');
}

export function progressBarsHtml(category: CategoryKey, data: PanelData): string {
    const bar = (width: number, fill: string): string =>
        `<div class="category-progress-bar"><div class="category-progress-fill" style="width: ${width}%; ${fill}"></div></div>`;

    if (data.mode === 'single') return bar(getCategoryProgress(category, data.totals) ?? 100, '');

    return data.sides
        .map(({ totals, color }) =>
            // Limit categories keep their warning color from the stylesheet
            bar(
                getCategoryProgress(category, totals) ?? 0,
                LIMIT_CATEGORIES.has(category) ? '' : `background-color: ${color};`
            )
        )
        .join('');
}
