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

    const sides = data.sides.map(({ totals, color }) => ({ color, progress: getCategoryProgress(category, totals) }));
    if (sides.some(side => side.progress === null)) return '';

    return sides
        .map(({ color, progress }) => `<span style="color: ${color};">${String(progress)}%</span>`)
        .join(' <span class="vs-divider">vs</span> ');
}

export function progressBarsHtml(category: CategoryKey, data: PanelData): string {
    const bar = (width: number, fill: string): string =>
        `<div class="category-progress-bar"><div class="category-progress-fill" style="width: ${width}%; ${fill}"></div></div>`;

    if (data.mode === 'single') {
        const progress = getCategoryProgress(category, data.totals);
        return progress === null ? '' : bar(progress, '');
    }

    return data.sides
        .filter(({ totals }) => getCategoryProgress(category, totals) !== null)
        .map(({ totals, color }) =>
            // Limit categories keep their warning color from the stylesheet
            bar(
                getCategoryProgress(category, totals) ?? 0,
                LIMIT_CATEGORIES.has(category) ? '' : `background-color: ${color};`
            )
        )
        .join('');
}
