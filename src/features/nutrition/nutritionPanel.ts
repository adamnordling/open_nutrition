import type { SlotIndex } from '../../types/state.ts';
import { calculateAggregate } from '../../services/nutrition.ts';
import { getActiveContext, state } from '../../state/store.ts';
import { renderNutrition } from '../../app/render.ts';
import { byId, setHidden, setText } from '../../utils/dom.ts';
import { renderCategoryTabs } from './categoryTabs.ts';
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

export function renderNutritionPanel(): void {
    const data = collectData();
    const isOverview = state.view === 'overview';

    if (data.mode === 'single') renderSummaryDashboard(data.totals);
    setHidden('nutrition-summary-dashboard', !isOverview || data.mode !== 'single');

    renderCategoryTabs();
    byId('panel-content')?.replaceChildren(
        ...(state.view === 'overview' ? createOverview(data) : [createCategoryView(state.view, data)])
    );
}

function closeDescription(): void {
    state.selectedNutrient = null;
    renderNutrition();
}

export function initNutritionPanel(): void {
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
