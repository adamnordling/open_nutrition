import type { PanelView } from '../../types/state.ts';
import { CATEGORY_NAMES, CATEGORY_ORDER } from '../../config/categories.ts';
import { CATEGORY_ICONS } from '../../config/icons.ts';
import { state } from '../../state/store.ts';
import { renderNutrition } from '../../app/render.ts';
import { byId } from '../../utils/dom.ts';

/** Switches the panel to a category or back to the overview, starting at the top, optionally with a nutrient open. */
export function showView(view: PanelView, nutrient?: string): void {
    state.view = view;
    // General opens on Calories, but not on narrow screens where that would raise a sheet over the list
    const opened = nutrient ?? (view === 'general' && window.matchMedia('(min-width: 1081px)').matches ? 'Calories' : '');
    state.selectedNutrient = opened && view !== 'overview' ? { category: view, name: opened } : null;
    renderNutrition();
    byId('panel-main')?.scrollTo({ top: 0 });
    document.querySelector('#panel-content .is-selected')?.scrollIntoView({ block: 'nearest' });
}

function createTab(view: PanelView, label: string): HTMLButtonElement {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'category-tab';
    tab.innerHTML = `${CATEGORY_ICONS[view]}<span>${label}</span>`;
    tab.classList.toggle('active', state.view === view);
    tab.addEventListener('click', () => {
        showView(view);
    });
    return tab;
}

/** Pixels the mouse must travel before a press counts as a drag rather than a click. */
const DRAG_THRESHOLD = 4;
/** Width of the faded edge, kept clear when bringing the active tab into view. */
const FADE_WIDTH = 32;

let shownView: PanelView | null = null;

/** Fades whichever edge has more tabs beyond it. */
function updateFades(nav: HTMLElement): void {
    const hidden = nav.scrollWidth - nav.clientWidth;
    nav.classList.toggle('fade-start', nav.scrollLeft > 1);
    nav.classList.toggle('fade-end', nav.scrollLeft < hidden - 1);
}

function revealActiveTab(nav: HTMLElement): void {
    const tab = nav.querySelector('.category-tab.active');
    if (!tab) return;

    const bounds = nav.getBoundingClientRect();
    const { left, right } = tab.getBoundingClientRect();
    if (left < bounds.left + FADE_WIDTH) nav.scrollLeft -= bounds.left + FADE_WIDTH - left;
    else if (right > bounds.right - FADE_WIDTH) nav.scrollLeft += right - bounds.right + FADE_WIDTH;
}

export function renderCategoryTabs(): void {
    const nav = byId('category-tabs');
    if (!nav) return;

    nav.replaceChildren(
        createTab('overview', 'Overview'),
        ...CATEGORY_ORDER.map(category => createTab(category, CATEGORY_NAMES[category]))
    );
    // Only on a change of view, so redraws leave the menu where the user scrolled it
    if (state.view !== shownView) revealActiveTab(nav);
    shownView = state.view;
    updateFades(nav);
}

/** Lets the menu be scrolled with the wheel and dragged with the mouse. Touch scrolls natively. */
export function initCategoryTabs(): void {
    const nav = byId('category-tabs');
    if (!nav) return;

    let start: { x: number; scroll: number } | null = null;
    const stop = (): void => {
        start = null;
        nav.classList.remove('dragging');
    };

    nav.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        e.preventDefault(); // no text selection while dragging
        start = { x: e.clientX, scroll: nav.scrollLeft };
    });
    nav.addEventListener('pointermove', e => {
        if (!start) return;
        const distance = e.clientX - start.x;
        if (!nav.classList.contains('dragging')) {
            if (Math.abs(distance) < DRAG_THRESHOLD) return;
            // Capturing also keeps the release from clicking the tab under the pointer
            nav.setPointerCapture(e.pointerId);
            nav.classList.add('dragging');
        }
        nav.scrollLeft = start.scroll - distance;
    });
    nav.addEventListener('pointerup', stop);
    nav.addEventListener('pointercancel', stop);
    nav.addEventListener('pointerleave', stop);

    nav.addEventListener(
        'wheel',
        e => {
            if (nav.scrollWidth <= nav.clientWidth || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
            e.preventDefault();
            nav.scrollLeft += e.deltaY;
        },
        { passive: false }
    );

    nav.addEventListener('scroll', () => {
        updateFades(nav);
    });
    new ResizeObserver(() => {
        updateFades(nav);
    }).observe(nav);
}
