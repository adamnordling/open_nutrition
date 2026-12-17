import type { SlotIndex } from '../../types/state.ts';
import { state } from '../../state/store.ts';
import { renderNutrition } from '../../app/render.ts';
import { createFoodPicker } from '../../ui/foodPicker.ts';
import { byId, onClick } from '../../utils/dom.ts';
import { escapeHtml } from '../../utils/html.ts';

function updateSlot(index: SlotIndex): void {
    const slot = state.compareSlots[index];
    const badge = byId(`slot-${index + 1}-card`)?.querySelector<HTMLElement>('.slot-badge');
    const status = byId(`slot-${index + 1}-status`);

    if (badge) badge.style.backgroundColor = slot.color;
    if (!status) return;

    status.classList.toggle('active', slot.parsed !== null);
    if (slot.parsed) {
        status.innerHTML = `Loaded: <strong>${slot.parsed.amount}g</strong> ${escapeHtml(slot.parsed.displayName)}`;
    } else {
        status.textContent = 'No food loaded';
    }
}

function refresh(index: SlotIndex): void {
    updateSlot(index);
    renderNutrition();
}

function initSlot(index: SlotIndex): void {
    const prefix = `slot-${index + 1}`;
    const picker = createFoodPicker(
        {
            searchStep: `${prefix}-step-search`,
            quantityStep: `${prefix}-step-quantity`,
            searchInput: `${prefix}-search-input`,
            dropdown: `${prefix}-dropdown`,
            dropdownList: `${prefix}-dropdown-list`,
            selectedName: `${prefix}-selected-name`,
            cancelButton: `${prefix}-cancel-selection`,
            confirmButton: `${prefix}-confirm-btn`,
            amountInput: `${prefix}-amount-input`,
            amountDropdown: `${prefix}-amount-dropdown`,
            amountDropdownList: `${prefix}-amount-dropdown-list`,
            unitButton: `${prefix}-unit-btn`,
            unitMenu: `${prefix}-unit-menu`,
            unitLabel: `${prefix}-unit-label`
        },
        {
            onConfirm: (foodKey, food, grams) => {
                state.compareSlots[index].parsed = {
                    id: Date.now() + Math.random(),
                    foodKey,
                    amount: grams,
                    displayName: food.displayName
                };
                refresh(index);
            }
        }
    );

    onClick(`clear-slot-${index + 1}-btn`, () => {
        state.compareSlots[index].parsed = null;
        picker.reset();
        refresh(index);
    });

    const dots = document.querySelectorAll(`.color-options[data-slot="${index + 1}"] .color-dot`);
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            dots.forEach(other => {
                other.classList.toggle('active', other === dot);
            });
            state.compareSlots[index].color = dot.getAttribute('data-color') ?? '#0072b2';
            refresh(index);
        });
    });

    updateSlot(index);
}

export function initComparisonMode(): void {
    initSlot(0);
    initSlot(1);
}
