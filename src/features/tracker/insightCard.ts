// The biological profile of the locked food, shown in the nutrition panel's side pane.
import { FOOD_DATABASE } from '../../data/foodDatabase.ts';
import { getCurrentDayData, state } from '../../state/store.ts';
import { renderAll } from '../../app/render.ts';
import { escapeHtml } from '../../utils/html.ts';

const NO_PROFILE = '<p class="pane-hint">Click a food in your tracker to see its biological profile here.</p>';

function lockedFoodProfile(): string | null {
    const day = getCurrentDayData();
    const items = [...day.unassigned, ...day.meals.flatMap(meal => meal.items)];
    const locked = items.find(item => item.id === state.selectedFoodId);
    const food = locked ? FOOD_DATABASE[locked.foodKey] : undefined;
    if (!food?.insights) return null;

    const info = food.insights;
    const tags = (info.tags ?? []).map(tag => `<span class="insight-tag">${escapeHtml(tag)}</span>`).join('');
    const block = (label: string, style: string, text = ''): string =>
        `<div class="insight-block"><span class="insight-label ${style}">${label}</span><p>${escapeHtml(text)}</p></div>`;

    return `
        <div class="food-insight-card">
            <div class="insight-header">
                <div class="insight-title-group">
                    <span class="insight-badge">Biological Profile</span>
                    <h4>${escapeHtml(food.displayName)}</h4>
                </div>
                <button type="button" class="close-insight-btn" aria-label="Close">&times;</button>
            </div>
            <p class="insight-family">${escapeHtml(info.family ?? '')}</p>
            <div class="insight-tags">${tags}</div>
            <div class="insight-body">
                ${block('Physiological Role', 'label-superpower', info.superpower)}
                ${block('Metabolic Nuance', 'label-nuance', info.nuance)}
                ${block('Biochemical Prep Tip', 'label-prep', info.prepTip)}
            </div>
        </div>
    `;
}

/** Fills the pane with the locked food's profile. Returns false, leaving the pane alone, if there is none. */
export function showFoodProfile(pane: HTMLElement): boolean {
    const html = lockedFoodProfile();
    if (!html) return false;

    pane.innerHTML = html;
    pane.classList.add('has-selection');
    pane.querySelector('.close-insight-btn')?.addEventListener('click', () => {
        state.selectedFoodId = null;
        renderAll();
    });
    return true;
}

export function fillOverviewPane(pane: HTMLElement): void {
    if (showFoodProfile(pane)) return;
    pane.classList.remove('has-selection');
    pane.innerHTML = NO_PROFILE;
}
