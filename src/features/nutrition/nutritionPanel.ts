import type { SlotIndex } from '../../types/state.ts';
import { leftColumnLayout, rightColumnLayout } from '../../config/categories.ts';
import { calculateAggregate } from '../../services/nutrition.ts';
import { ALL_CATEGORIES, getActiveContext, state } from '../../state/store.ts';
import { byId, onClick, setText } from '../../utils/dom.ts';
import { createCategoryCard, type PanelData } from './categoryCard.ts';
import type { CompareSide } from './nutrientRow.ts';
import { renderSummaryDashboard } from './summaryDashboard.ts';

function compareSide(index: SlotIndex): CompareSide {
    const { parsed, color, displayName } = state.compareSlots[index];
    return {
        totals: calculateAggregate(parsed ? [parsed] : []),
        color,
        label: parsed?.displayName ?? displayName
    };
}

function collectData(): PanelData {
    if (state.mode === 'compare') {
        setText('nutrition-view-indicator', 'Showing: Comparison Mode');
        return { mode: 'compare', sides: [compareSide(0), compareSide(1)] };
    }

    const { items, label } = getActiveContext();
    setText('nutrition-view-indicator', label);
    return { mode: 'single', totals: calculateAggregate(items) };
}

function categoryLists(): [string, Element][] {
    return [...document.querySelectorAll<HTMLElement>('.nutrient-category')].flatMap((card): [string, Element][] => {
        const list = card.querySelector('.category-content');
        const category = card.dataset['category'];
        return list && category ? [[category, list]] : [];
    });
}

export function renderNutritionPanel(): void {
    const data = collectData();
    if (data.mode === 'single') renderSummaryDashboard(data.totals);
    setText('toggle-all-btn', state.allCollapsed ? 'Expand All' : 'Collapse All');

    const scrolled = new Map(categoryLists().map(([category, list]) => [category, list.scrollTop]));

    byId('column-left')?.replaceChildren(...leftColumnLayout.map(c => createCategoryCard(c, data)));
    byId('column-right')?.replaceChildren(...rightColumnLayout.map(c => createCategoryCard(c, data)));

    categoryLists().forEach(([category, list]) => {
        list.scrollTop = scrolled.get(category) ?? 0;
    });
}

export function initNutritionPanel(): void {
    onClick('toggle-all-btn', () => {
        state.allCollapsed = !state.allCollapsed;
        ALL_CATEGORIES.forEach(category => {
            state.collapsedCategories[category] = state.allCollapsed;
        });
        renderNutritionPanel();
    });
}
