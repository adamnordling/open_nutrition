import { clearSelection, state } from '../../state/store.ts';
import { renderAll } from '../../app/render.ts';

const KEEPS_SELECTION = '.meal-group-card, .quick-log-card, .input-card, .right-panel';

/** A click outside the tracker and the nutrition panel releases the locked food or meal. */
export function initSelectionReset(): void {
    document.addEventListener('click', e => {
        // composedPath is fixed at dispatch, so it still works after the clicked node was re-rendered
        const isInside = e.composedPath().some(el => el instanceof Element && el.matches(KEEPS_SELECTION));
        if (isInside || (state.selectedMealId === null && state.selectedFoodId === null)) return;

        clearSelection();
        renderAll();
    });
}
