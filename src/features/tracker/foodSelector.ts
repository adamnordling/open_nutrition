import { getCurrentDayData, persistActiveWeek, state } from '../../state/store.ts';
import { renderAll } from '../../app/render.ts';
import { createFoodPicker } from '../../ui/foodPicker.ts';
import { byId } from '../../utils/dom.ts';

export function initFoodSelector(): void {
    createFoodPicker(
        {
            searchStep: 'food-step-search',
            quantityStep: 'food-step-quantity',
            searchInput: 'food-search-input',
            dropdown: 'food-dropdown',
            dropdownList: 'food-dropdown-list',
            selectedName: 'selected-food-name',
            cancelButton: 'cancel-food-selection',
            confirmButton: 'confirm-add-food-btn',
            amountInput: 'food-amount-input',
            amountDropdown: 'amount-dropdown',
            amountDropdownList: 'amount-dropdown-list',
            unitButton: 'unit-trigger-btn',
            unitMenu: 'unit-menu',
            unitLabel: 'current-unit-label'
        },
        {
            onSearchStart: () => {
                byId('first-time-hint')?.classList.add('hidden');
            },
            onConfirm: (foodKey, food, grams) => {
                const day = getCurrentDayData();
                // The quick log, or a meal that no longer exists, falls back to unassigned
                const target = day.meals.find(m => m.id === state.selectedMealId)?.items ?? day.unassigned;
                target.push({
                    id: Date.now() + Math.random(),
                    foodKey,
                    amount: grams,
                    displayName: food.displayName
                });
                persistActiveWeek();
                renderAll();
            }
        }
    );
}
