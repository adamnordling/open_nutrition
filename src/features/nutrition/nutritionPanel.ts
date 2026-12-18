import type { SlotIndex } from '../../types/state.ts';
import { calculateAggregate } from '../../services/nutrition.ts';
import { getActiveContext, state } from '../../state/store.ts';
import { renderNutrition } from '../../app/render.ts';
import { byId, setHidden, setText } from '../../utils/dom.ts';
import { fillOverviewPane } from '../tracker/insightCard.ts';
import { initCategoryTabs, renderCategoryTabs } from './categoryTabs.ts';
import { createCategoryView } from './categoryView.ts';
import type { CompareSide, PanelData } from './nutrientRow.ts';
import { createOverview } from './overview.ts';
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

interface ScrollState {
    key: string;
    list: number;
    pane: number;
}

/** Where the category view is scrolled to, keyed by what it shows. */
function readScroll(): ScrollState {
    const view = document.querySelector<HTMLElement>('#panel-content .category-view');
    return {
        key: view?.dataset['category'] ?? '',
        list: view?.querySelector('.nutrient-scroll')?.scrollTop ?? 0,
        pane: view?.querySelector('.nutrient-pane')?.scrollTop ?? 0
    };
}

let paneSubject = '';

function restoreScroll(before: ScrollState): void {
    const view = document.querySelector<HTMLElement>('#panel-content .category-view');
    const list = view?.querySelector('.nutrient-scroll');
    const pane = view?.querySelector('.nutrient-pane');
    const subject = state.selectedNutrient?.name ?? '';

    if (view?.dataset['category'] === before.key) {
        if (list) list.scrollTop = before.list;
        // A newly opened nutrient starts at the top
        if (pane && subject === paneSubject) pane.scrollTop = before.pane;
    }
    paneSubject = subject;
}

export function renderNutritionPanel(): void {
    const data = collectData();
    const isOverview = state.view === 'overview';

    if (data.mode === 'single') renderSummaryDashboard(data.totals, getActiveContext().items);
    setHidden('nutrition-summary-dashboard', !isOverview || data.mode !== 'single');

    // The overview shares the panel with the food profile
    const isSplit = isOverview && data.mode === 'single';
    const pane = byId('overview-pane');
    byId('panel-scroll')?.classList.toggle('is-split', isSplit);
    setHidden('overview-pane', !isSplit);
    if (pane && data.mode === 'single' && isSplit) fillOverviewPane(pane, data.totals);
    else pane?.replaceChildren();

    renderCategoryTabs();
    const scroll = readScroll();
    byId('panel-content')?.classList.toggle('is-category', !isOverview);
    byId('panel-content')?.replaceChildren(
        ...(state.view === 'overview' ? createOverview(data) : [createCategoryView(state.view, data)])
    );
    restoreScroll(scroll);
}

function closeDescription(): void {
    state.selectedNutrient = null;
    renderNutrition();
}

export function initNutritionPanel(): void {
    initCategoryTabs();

    // Capture phase, so clicks that other handlers stop (food rows, for one) still count
    document.addEventListener(
        'click',
        e => {
            const isInside = e.composedPath().some(el => el instanceof Element && el.matches('.right-panel'));
            if (!isInside && state.selectedNutrient) closeDescription();
        },
        true
    );

    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape' || !state.selectedNutrient) return;
        closeDescription();
    });
}
