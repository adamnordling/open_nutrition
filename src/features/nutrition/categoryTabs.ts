import type { PanelView } from '../../types/state.ts';
import { CATEGORY_NAMES, PRIMARY_CATEGORIES, SECONDARY_CATEGORIES } from '../../config/categories.ts';
import { state } from '../../state/store.ts';
import { renderNutrition } from '../../app/render.ts';
import { byId } from '../../utils/dom.ts';

/** Switches the panel to a category or back to the overview, starting at the top, optionally with a nutrient open. */
export function showView(view: PanelView, nutrient?: string): void {
    state.view = view;
    state.selectedNutrient = nutrient && view !== 'overview' ? { category: view, name: nutrient } : null;
    renderNutrition();
    byId('panel-scroll')?.scrollTo({ top: 0 });
    document.querySelector('#panel-content .is-selected')?.scrollIntoView({ block: 'nearest' });
}

function createTab(view: PanelView, label: string): HTMLButtonElement {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'category-tab';
    tab.textContent = label;
    tab.classList.toggle('active', state.view === view);
    tab.addEventListener('click', () => {
        showView(view);
    });
    return tab;
}

function createMoreSelect(): HTMLSelectElement {
    const select = document.createElement('select');
    select.className = 'category-tab';
    select.setAttribute('aria-label', 'More categories');
    select.add(new Option('More', ''));
    SECONDARY_CATEGORIES.forEach(category => {
        select.add(new Option(CATEGORY_NAMES[category], category));
    });

    const current = SECONDARY_CATEGORIES.find(category => category === state.view);
    select.value = current ?? '';
    select.classList.toggle('active', current !== undefined);
    select.addEventListener('change', () => {
        const picked = SECONDARY_CATEGORIES.find(category => category === select.value);
        if (picked) showView(picked);
    });
    return select;
}

export function renderCategoryTabs(): void {
    byId('category-tabs')?.replaceChildren(
        createTab('overview', 'Overview'),
        ...PRIMARY_CATEGORIES.map(category => createTab(category, CATEGORY_NAMES[category])),
        createMoreSelect()
    );
}
