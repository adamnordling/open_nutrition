import type { FoodComponent } from '../../types/food.ts';
import type { DayData, DietItem, Meal } from '../../types/state.ts';
import { getCurrentDayData, persistActiveWeek, QUICK_LOG_ID, state } from '../../state/store.ts';
import { sumCalories } from '../../services/nutrition.ts';
import { renderAll } from '../../app/render.ts';
import { byId, setText } from '../../utils/dom.ts';
import { escapeHtml } from '../../utils/html.ts';
import { formatMultiUnits } from '../../utils/format.ts';
import { FOOD_DATABASE } from '../../data/foodDatabase.ts';
import { costOf, formatKrExact, pricePer100g } from '../../services/pricing.ts';

/** Items whose ingredient dropdown is open; survives the full re-render on every click. */
const expandedItems = new Set<string>();

function toggleFoodLock(item: DietItem): void {
    if (state.selectedFoodId === item.id) {
        state.selectedFoodId = null;
    } else {
        state.selectedFoodId = item.id;
        state.selectedMealId = null;
    }
    renderAll();
}

function toggleMealLock(mealId: string): void {
    state.selectedMealId = state.selectedMealId === mealId ? null : mealId;
    state.selectedFoodId = null;
    renderAll();
}

function removeFood(items: DietItem[], item: DietItem): void {
    if (state.selectedFoodId === item.id) {
        state.selectedFoodId = null;
    }
    items.splice(items.indexOf(item), 1);
    persistActiveWeek();
    renderAll();
}

function createComponentList(item: DietItem, components: FoodComponent[]): HTMLDetailsElement {
    const details = document.createElement('details');
    details.className = 'diet-components';
    details.open = expandedItems.has(item.id);
    const rows = components
        .map(c => {
            const grams = (item.amount * c.percent) / 100;
            const base = c.foodKey ? FOOD_DATABASE[c.foodKey] : undefined;
            const kcal = base ? Math.round(((base.general['Calories'] ?? 0) * grams) / 100) : null;
            return `<li class="diet-component-row">
                <span>${escapeHtml(c.name)}</span>
                <span>${c.percent}% &middot; ${parseFloat(grams.toFixed(1))} g${kcal === null ? '' : ` &middot; ${kcal} kcal`}</span>
            </li>`;
        })
        .join('');
    details.innerHTML = `<summary>${components.length} ingredients</summary><ul>${rows}</ul>`;
    details.addEventListener('click', e => {
        e.stopPropagation();
    });
    details.addEventListener('toggle', () => {
        if (details.open) expandedItems.add(item.id);
        else expandedItems.delete(item.id);
    });
    return details;
}

function createFoodItem(items: DietItem[], item: DietItem): HTMLLIElement {
    const li = document.createElement('li');
    li.className = `diet-item ${state.selectedFoodId === item.id ? 'selected' : ''}`;
    li.innerHTML = `
        <div class="diet-item-info">
            <span class="diet-food-title">${escapeHtml(item.displayName)}</span>
            <span class="diet-unit-breakdown">(${formatMultiUnits(item.amount)})</span>
            ${pricePer100g(item.foodKey) === null ? '' : `<span class="diet-cost">(${formatKrExact(costOf([item]))} kr)</span>`}
        </div>
        <button class="remove-btn" type="button" title="Remove">&times;</button>
    `;

    const components = FOOD_DATABASE[item.foodKey]?.components;
    if (components?.length) li.append(createComponentList(item, components));

    li.addEventListener('click', e => {
        e.stopPropagation();
        toggleFoodLock(item);
    });
    li.querySelector('.remove-btn')?.addEventListener('click', e => {
        e.stopPropagation();
        removeFood(items, item);
    });

    return li;
}

function createMealCard(day: DayData, meal: Meal): HTMLDivElement {
    const card = document.createElement('div');
    card.className = `meal-group-card ${state.selectedMealId === meal.id ? 'selected' : ''}`;
    card.innerHTML = `
        <div class="meal-group-header">
            <span class="meal-header-left">
                <span>${escapeHtml(meal.name)}</span>
                <span class="meal-cals-badge">${sumCalories(meal.items)} kcal</span>
                <span class="meal-cost-badge">${formatKrExact(costOf(meal.items))} kr</span>
            </span>
            <span class="meal-header-right">
                <button type="button" class="meal-delete-btn" title="Delete meal">&times;</button>
            </span>
        </div>
        <ul class="diet-list meal-items-list"></ul>
    `;

    card.addEventListener('click', e => {
        if (e.target instanceof Element && e.target.closest('.diet-item, .meal-delete-btn')) return;
        toggleMealLock(meal.id);
    });

    card.querySelector('.meal-delete-btn')?.addEventListener('click', e => {
        e.stopPropagation();
        day.meals = day.meals.filter(m => m.id !== meal.id);
        if (state.selectedMealId === meal.id) state.selectedMealId = null;
        persistActiveWeek();
        renderAll();
    });

    card.querySelector('.meal-items-list')?.append(...meal.items.map(item => createFoodItem(meal.items, item)));
    return card;
}

function createQuickLogCard(items: DietItem[]): HTMLDivElement {
    const card = document.createElement('div');
    card.className = `quick-log-card ${state.selectedMealId === QUICK_LOG_ID ? 'selected' : ''}`;
    card.innerHTML = `
        <div class="quick-log-header">
            <span class="quick-log-title">Quick Log</span>
            <span class="quick-log-cals">${sumCalories(items)} kcal · ${formatKrExact(costOf(items))} kr</span>
        </div>
        <ul class="diet-list quick-items-list" style="padding: 4px;"></ul>
    `;

    card.addEventListener('click', e => {
        if (e.target instanceof Element && e.target.closest('.diet-item')) return;
        toggleMealLock(QUICK_LOG_ID);
    });

    card.querySelector('.quick-items-list')?.append(...items.map(item => createFoodItem(items, item)));
    return card;
}

export function renderDietList(): void {
    setText('active-day-badge', state.currentDay);

    const day = getCurrentDayData();
    const dayCost = costOf([...day.unassigned, ...day.meals.flatMap(meal => meal.items)]);
    const badge = byId('day-cost-badge');
    if (badge) {
        badge.textContent = `${formatKrExact(dayCost)} kr today`;
        badge.classList.toggle('hidden', dayCost === 0);
    }
    byId('tracker-meals-container')?.replaceChildren(...day.meals.map(meal => createMealCard(day, meal)));
    byId('diet-list')?.replaceChildren(...(day.unassigned.length > 0 ? [createQuickLogCard(day.unassigned)] : []));
}
