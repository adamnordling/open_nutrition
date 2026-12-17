import { FOOD_DATABASE } from '../../data/foodDatabase.ts';
import { state } from '../../state/store.ts';
import { renderAll } from '../../app/render.ts';
import { byId, onClick, setHidden, setText } from '../../utils/dom.ts';

const CARD_ID = 'food-insight-card';

export function showFoodInsight(foodKey: string): void {
    const food = FOOD_DATABASE[foodKey];
    if (!food?.insights) return;
    const info = food.insights;

    setText('insight-food-title', food.displayName);
    setText('insight-family', info.family ?? '');
    setText('insight-superpower', info.superpower ?? '');
    setText('insight-nuance', info.nuance ?? '');
    setText('insight-prep', info.prepTip ?? '');

    byId('insight-tags')?.replaceChildren(
        ...(info.tags ?? []).map(tag => {
            const span = document.createElement('span');
            span.className = 'insight-tag';
            span.textContent = tag;
            return span;
        })
    );

    setHidden(CARD_ID, false);
}

export function hideFoodInsight(): void {
    setHidden(CARD_ID, true);
}

export function initInsightCard(): void {
    onClick('close-insight-btn', () => {
        hideFoodInsight();
        state.selectedFoodId = null;
        renderAll();
    });
}
