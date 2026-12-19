// Biological profiles of foods, shown in the overview side pane.
import { FOOD_DATABASE } from '../../data/foodDatabase.ts';
import type { FoodProfile } from '../../types/food.ts';
import type { DietItem } from '../../types/state.ts';
import type { AggregatedNutrients } from '../../services/nutrition.ts';
import { loadPreferences } from '../../services/preferences.ts';
import { foodConflictNotes } from '../../services/preferenceNotes.ts';
import { dayNotesHtml } from '../nutrition/dayNotes.ts';
import { getCurrentDayData, QUICK_LOG_ID, state } from '../../state/store.ts';
import { renderAll } from '../../app/render.ts';
import { escapeHtml } from '../../utils/html.ts';
import { costOf, formatKr, formatKrExact, isPriceVerified, pricePer100g } from '../../services/pricing.ts';
import { foodSvg } from '../../ui/foodArt.ts';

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

    const price = pricePer100g(food.id);
    const priceHtml =
        price === null
            ? ''
            : `<p class="insight-price">≈ ${formatKr(price)} kr per 100 g <span>${isPriceVerified(food.id) ? 'Swedish shop price' : 'estimate'}</span></p>`;

    return `
        <div class="food-insight-card">
            <div class="insight-header">
                <div class="insight-art">${foodSvg(food.id, 64)}</div>
                <div class="insight-title-group">
                    <span class="insight-badge">Biological Profile</span>
                    <h4>${escapeHtml(food.displayName)}</h4>
                </div>
                ${canClose ? '<button type="button" class="close-insight-btn" aria-label="Close">&times;</button>' : ''}
            </div>
            <p class="insight-family">${escapeHtml(info.family ?? '')}</p>
            ${priceHtml}
            <div class="insight-tags">${tags}</div>
            <div class="insight-body">
                ${block('Physiological Role', 'label-superpower', info.superpower)}
                ${block('Metabolic Nuance', 'label-nuance', info.nuance)}
                ${block('Biochemical Prep Tip', 'label-prep', info.prepTip)}
            </div>
        </div>
    `;
}

const noteHtml = (n: { title: string; text: string }): string =>
    `<div class="day-note is-warning"><strong>${n.title}</strong><p>${n.text}</p></div>`;

/** Each ingredient of a composite product, collapsed so a long list stays short. */
function ingredientsHtml(food: FoodProfile): string {
    const rows = (food.components ?? []).flatMap(c => {
        const part = c.foodKey ? FOOD_DATABASE[c.foodKey] : undefined;
        if (!part?.insights) return [];
        return [
            `<details class="ingredient-profile"><summary><span>${escapeHtml(c.name)}</span><em>${c.percent}%</em></summary>${profileHtml(part, false)}</details>`
        ];
    });
    return rows.length ? `<h4>Ingredients</h4>${rows.join('')}` : '';
}

/** The selected food's profile, its conflicts with your preferences, and its ingredients. Empty if nothing is selected. */
function selectedFoodHtml(): string {
    const locked = loggedItems().find(item => item.id === state.selectedFoodId);
    const food = locked ? FOOD_DATABASE[locked.foodKey] : undefined;
    if (!locked || !food?.insights) return '';

    const { preferences, saved } = loadPreferences();
    const conflicts = saved ? foodConflictNotes(preferences, [locked]).map(noteHtml).join('') : '';
    return profileHtml(food, true) + conflicts + ingredientsHtml(food);
}

/** Illustrations of foods, largest first and sized by how much of each there is. */
function plateHtml(items: DietItem[], smallest: number, largest: number): string {
    const figures = [...items]
        .sort((a, b) => b.amount - a.amount)
        .map(item => {
            const size = Math.round(
                Math.min(largest, Math.max(smallest, smallest - 12 + Math.sqrt(item.amount) * 4.5))
            );
            return `<figure class="meal-figure">${foodSvg(item.foodKey, size)}<figcaption>${escapeHtml(item.displayName)}<span>${Math.round(item.amount)} g</span></figcaption></figure>`;
        })
        .join('');
    return `<div class="meal-plate">${figures}</div>`;
}

const costLine = (items: DietItem[]): string => `<p class="meal-cost">${formatKrExact(costOf(items))} kr</p>`;

/** Every food in the selected meal as an illustration. */
function selectedMealHtml(): string {
    const day = getCurrentDayData();
    const meal = day.meals.find(m => m.id === state.selectedMealId);
    const items = state.selectedMealId === QUICK_LOG_ID ? day.unassigned : meal?.items;
    if (!items || items.length === 0) return '';

    const name = state.selectedMealId === QUICK_LOG_ID ? 'Quick Log' : (meal?.name ?? 'meal');
    return `<div class="meal-scene"><h4>Your ${escapeHtml(name)}</h4>${plateHtml(items, 52, 120)}${costLine(items)}</div>`;
}

/** The whole day, one small plate per meal. */
function dayHtml(): string {
    const day = getCurrentDayData();
    const groups = [
        ...day.meals.map(meal => ({ name: meal.name, items: meal.items })),
        { name: 'Quick Log', items: day.unassigned }
    ].filter(group => group.items.length > 0);
    if (groups.length === 0) return '';

    const plates = groups
        .map(
            g =>
                `<h5 class="meal-label">${escapeHtml(g.name)} <span>${formatKrExact(costOf(g.items))} kr</span></h5>${plateHtml(g.items, 40, 72)}`
        )
        .join('');
    return `<div class="meal-scene"><h4>Your day</h4>${plates}<p class="meal-cost">${formatKrExact(costOf(groups.flatMap(g => g.items)))} kr in total</p></div>`;
}

/** Overview side pane: the selected food's profile first, then warnings and gaps for what is logged. */
export function fillOverviewPane(pane: HTMLElement, totals: AggregatedNutrients): void {
    const items = loggedItems();
    const selected = selectedFoodHtml() || selectedMealHtml();
    const overview = selected === '' ? dayHtml() : '';
    const notes =
        items.length > 0
            ? dayNotesHtml(totals, items)
            : '<p class="pane-hint">Log a food to see warnings and gaps.</p>';

    pane.classList.toggle('has-selection', selected !== '' && state.selectedFoodId !== null);
    pane.innerHTML = selected + overview + notes;
    pane.querySelector('.close-insight-btn')?.addEventListener('click', () => {
        state.selectedFoodId = null;
        renderAll();
    });
}
