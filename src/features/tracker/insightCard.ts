// Biological profiles of foods, shown in the nutrition panel's side pane.
import { FOOD_DATABASE } from '../../data/foodDatabase.ts';
import type { FoodProfile } from '../../types/food.ts';
import type { DietItem } from '../../types/state.ts';
import type { AggregatedNutrients } from '../../services/nutrition.ts';
import { loadPreferences } from '../../services/preferences.ts';
import { foodConflictNotes } from '../../services/preferenceNotes.ts';
import { dayNotesHtml } from '../nutrition/dayNotes.ts';
import { getCurrentDayData, state } from '../../state/store.ts';
import { renderAll } from '../../app/render.ts';
import { escapeHtml } from '../../utils/html.ts';

function loggedItems(): DietItem[] {
    const day = getCurrentDayData();
    return [...day.unassigned, ...day.meals.flatMap(meal => meal.items)];
}

function profileHtml(food: FoodProfile, canClose: boolean): string {
    const info = food.insights;
    if (!info) return '';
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
                ${canClose ? '<button type="button" class="close-insight-btn" aria-label="Close">&times;</button>' : ''}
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

/** Fills the pane with the selected food's profile. Returns false, leaving the pane alone, if there is none. */
export function showFoodProfile(pane: HTMLElement): boolean {
    const locked = loggedItems().find(item => item.id === state.selectedFoodId);
    const food = locked ? FOOD_DATABASE[locked.foodKey] : undefined;
    if (!food?.insights) return false;

    // A composite product also shows the full profile of every ingredient it was built from
    const parts = [...new Set((food.components ?? []).map(c => c.foodKey))]
        .map(key => (key ? FOOD_DATABASE[key] : undefined))
        .filter((part): part is FoodProfile => part !== undefined)
        .map(part => profileHtml(part, false))
        .join('');
    const { preferences, saved } = loadPreferences();
    const conflicts = saved && locked ? foodConflictNotes(preferences, [locked]) : [];
    const conflictHtml = conflicts
        .map(n => `<div class="day-note is-warning"><strong>${n.title}</strong><p>${n.text}</p></div>`)
        .join('');
    pane.innerHTML = conflictHtml + profileHtml(food, true) + (parts ? `<h4>Ingredient profiles</h4>${parts}` : '');
    pane.classList.add('has-selection');
    pane.querySelector('.close-insight-btn')?.addEventListener('click', () => {
        state.selectedFoodId = null;
        renderAll();
    });
    return true;
}

/** With no food selected: warnings and gaps for what is logged. */
export function fillOverviewPane(pane: HTMLElement, totals: AggregatedNutrients): void {
    if (showFoodProfile(pane)) return;

    const items = loggedItems();
    const hasItems = items.length > 0;
    pane.classList.remove('has-selection');
    pane.innerHTML = hasItems ? dayNotesHtml(totals, items) : '<p class="pane-hint">Log a food to see warnings and gaps.</p>';
}
