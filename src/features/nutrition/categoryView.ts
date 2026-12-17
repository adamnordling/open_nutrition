import type { CategoryKey } from '../../types/nutrient.ts';
import { CATEGORY_NAMES, LIMIT_CATEGORIES } from '../../config/categories.ts';
import { CATEGORY_ICONS } from '../../config/icons.ts';
import { state } from '../../state/store.ts';
import { progressBadgeHtml, progressBarsHtml } from './categoryProgress.ts';
import { fillPane } from './nutrientPane.ts';
import { createNutrientRow, type PanelData } from './nutrientRow.ts';
import { getVisibleNodes } from './nutrientTree.ts';

/** One category filling the panel: a scrolling list on the left, the info pane on the right. */
export function createCategoryView(category: CategoryKey, data: PanelData): HTMLElement {
    const view = document.createElement('section');
    view.className = `category-view ${LIMIT_CATEGORIES.has(category) ? 'limit-category' : ''}`;
    view.dataset['category'] = category;
    view.innerHTML = `
        <h3>
            ${CATEGORY_ICONS[category]}
            <span>${CATEGORY_NAMES[category]}</span>
            <span class="cat-progress-badge">${progressBadgeHtml(category, data)}</span>
        </h3>
        ${progressBarsHtml(category, data)}
        <div class="category-body">
            <div class="nutrient-scroll resizable-scroll-container"><div class="nutrient-list"></div></div>
            <aside class="nutrient-pane resizable-scroll-container" aria-label="Nutrient information"></aside>
        </div>
    `;

    const list = view.querySelector('.nutrient-list');
    const pane = view.querySelector<HTMLElement>('.nutrient-pane');
    const selected = state.selectedNutrient?.category === category ? state.selectedNutrient.name : null;
    if (!list || !pane) return view;

    list.append(...getVisibleNodes(category, selected).map(node => createNutrientRow(category, node, data)));

    fillPane(pane, category, data);
    return view;
}
