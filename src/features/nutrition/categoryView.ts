import type { CategoryKey } from '../../types/nutrient.ts';
import { CATEGORY_ICONS, CATEGORY_NAMES, LIMIT_CATEGORIES } from '../../config/categories.ts';
import { progressBadgeHtml, progressBarsHtml } from './categoryProgress.ts';
import { createNutrientRow, type PanelData } from './nutrientRow.ts';
import { getListedNodes } from './nutrientTree.ts';

/** One category filling the panel, rows laid out in as many columns as fit. */
export function createCategoryView(category: CategoryKey, data: PanelData): HTMLElement {
    const view = document.createElement('section');
    view.className = `category-view ${LIMIT_CATEGORIES.has(category) ? 'limit-category' : ''}`;
    view.innerHTML = `
        <h3>
            ${CATEGORY_ICONS[category]}
            <span>${CATEGORY_NAMES[category]}</span>
            <span class="cat-progress-badge">${progressBadgeHtml(category, data)}</span>
        </h3>
        ${progressBarsHtml(category, data)}
    `;

    const list = document.createElement('div');
    list.className = 'nutrient-grid';
    list.append(...getListedNodes(category).map(node => createNutrientRow(category, node, data)));
    view.append(list);
    return view;
}
