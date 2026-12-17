// Search a food, then pick an amount and unit. Used by the tracker and both comparison slots.
import type { FoodProfile } from '../types/food.ts';
import { UNIT_CONVERSIONS, type UnitKey } from '../config/measureUnits.ts';
import { FOOD_DATABASE } from '../data/foodDatabase.ts';
import { byId, inputById } from '../utils/dom.ts';
import { escapeHtml } from '../utils/html.ts';

export interface FoodPickerIds {
    searchStep: string;
    quantityStep: string;
    searchInput: string;
    dropdown: string;
    dropdownList: string;
    selectedName: string;
    cancelButton: string;
    confirmButton: string;
    amountInput: string;
    amountDropdown: string;
    amountDropdownList: string;
    unitButton: string;
    unitMenu: string;
    unitLabel: string;
}

export interface FoodPickerOptions {
    onConfirm: (foodKey: string, food: FoodProfile, grams: number) => void;
    onSearchStart?: () => void;
}

export interface FoodPicker {
    reset: () => void;
}

const MAX_RESULTS = 10;

function isUnitKey(value: string | null): value is UnitKey {
    return value !== null && value in UNIT_CONVERSIONS;
}

function searchFoods(query: string): [string, FoodProfile][] {
    const q = query.trim().toLowerCase();
    return Object.entries(FOOD_DATABASE)
        .filter(
            ([, food]) =>
                !q || food.displayName.toLowerCase().includes(q) || food.aliases.some(a => a.toLowerCase().includes(q))
        )
        .sort(([, a], [, b]) => a.displayName.localeCompare(b.displayName))
        .slice(0, MAX_RESULTS);
}

/** Next highlighted index for the arrow keys, wrapping at both ends. */
function step(index: number, direction: 1 | -1, length: number): number {
    if (index < 0) return direction === 1 ? 0 : length - 1;
    return (index + direction + length) % length;
}

export function createFoodPicker(ids: FoodPickerIds, options: FoodPickerOptions): FoodPicker {
    const searchStep = byId(ids.searchStep);
    const quantityStep = byId(ids.quantityStep);
    const searchInput = inputById(ids.searchInput);
    const dropdown = byId(ids.dropdown);
    const dropdownList = byId(ids.dropdownList);
    const amountInput = inputById(ids.amountInput);
    const amountDropdown = byId(ids.amountDropdown);
    const amountList = byId(ids.amountDropdownList);
    const unitButton = byId(ids.unitButton);
    const unitMenu = byId(ids.unitMenu);

    let selectedKey: string | null = null;
    let unit: UnitKey = 'g';
    let foodIndex = -1;
    let presetIndex = -1;

    const closeFoods = (): void => {
        dropdown?.classList.add('hidden');
        foodIndex = -1;
    };

    const closePresets = (): void => {
        amountDropdown?.classList.add('hidden');
        presetIndex = -1;
    };

    const selectFood = (key: string): void => {
        const food = FOOD_DATABASE[key];
        if (!food) return;
        selectedKey = key;

        const name = byId(ids.selectedName);
        if (name) name.textContent = food.displayName;
        closeFoods();
        searchStep?.classList.add('hidden');
        quantityStep?.classList.remove('hidden');

        if (amountInput) {
            amountInput.value = '';
            amountInput.focus();
        }
    };

    const renderFoods = (): void => {
        if (!dropdownList) return;
        dropdownList.innerHTML = '';
        const query = searchInput?.value.trim() ?? '';
        const results = searchFoods(query);

        if (results.length === 0) {
            dropdownList.innerHTML = `
                <li style="padding: 10px; font-size: 12px; color: var(--text-muted); text-align: center;">
                    No matching foods found
                </li>
            `;
            return;
        }

        results.forEach(([key, food], index) => {
            const li = document.createElement('li');
            li.className = 'food-dropdown-item';
            li.classList.toggle('is-matched', query !== '');
            li.classList.toggle('is-selected', index === foodIndex);
            li.innerHTML = `
                <span>${escapeHtml(food.displayName)}</span>
                <span class="item-calories">${food.general['Calories'] ?? 0} kcal/100g</span>
            `;
            li.addEventListener('mousedown', e => {
                e.preventDefault();
                selectFood(key);
            });
            dropdownList.appendChild(li);
        });

        dropdownList.querySelector('.is-selected')?.scrollIntoView({ block: 'nearest' });
    };

    const openFoods = (): void => {
        dropdown?.classList.remove('hidden');
        foodIndex = -1;
        renderFoods();
    };

    const renderPresets = (): void => {
        if (!amountList) return;
        amountList.innerHTML = '';

        UNIT_CONVERSIONS[unit].presets.forEach((value, index) => {
            const li = document.createElement('li');
            li.className = 'amount-preset-item';
            li.classList.toggle('is-selected', index === presetIndex);
            li.innerHTML = `<span>${value} ${unit}</span>`;
            li.addEventListener('mousedown', e => {
                e.preventDefault();
                if (amountInput) amountInput.value = String(value);
                closePresets();
                amountInput?.focus();
            });
            amountList.appendChild(li);
        });

        amountList.querySelector('.is-selected')?.scrollIntoView({ block: 'nearest' });
    };

    const openPresets = (): void => {
        amountDropdown?.classList.remove('hidden');
        renderPresets();
    };

    const reset = (): void => {
        selectedKey = null;
        closePresets();
        closeFoods();
        unitMenu?.classList.add('hidden');
        quantityStep?.classList.add('hidden');
        searchStep?.classList.remove('hidden');

        if (searchInput) {
            searchInput.value = '';
            searchInput.blur();
        }
    };

    const confirm = (): void => {
        if (!selectedKey) return;
        const food = FOOD_DATABASE[selectedKey];
        const amount = parseFloat(amountInput?.value ?? '');
        if (!food || isNaN(amount) || amount <= 0) return;

        options.onConfirm(selectedKey, food, Math.round(amount * UNIT_CONVERSIONS[unit].toGrams));
        reset();
    };

    const switchUnit = (next: UnitKey): void => {
        const amount = parseFloat(amountInput?.value ?? '');
        if (amountInput && next !== unit && amount > 0) {
            const converted = (amount * UNIT_CONVERSIONS[unit].toGrams) / UNIT_CONVERSIONS[next].toGrams;
            amountInput.value = String(parseFloat(converted.toFixed(2)));
        }

        unit = next;
        const label = byId(ids.unitLabel);
        if (label) label.textContent = next;
        unitMenu?.querySelectorAll('.unit-opt').forEach(option => {
            option.classList.toggle('active', option.getAttribute('data-unit') === next);
        });
        unitMenu?.classList.add('hidden');
        renderPresets();
    };

    byId(ids.cancelButton)?.addEventListener('click', reset);
    byId(ids.confirmButton)?.addEventListener('click', confirm);

    unitButton?.addEventListener('click', () => {
        unitMenu?.classList.toggle('hidden');
    });

    document.addEventListener('click', e => {
        if (e.target instanceof Node && !unitButton?.parentElement?.contains(e.target)) {
            unitMenu?.classList.add('hidden');
        }
    });

    unitMenu?.querySelectorAll('.unit-opt').forEach(option => {
        option.addEventListener('click', () => {
            const next = option.getAttribute('data-unit');
            if (isUnitKey(next)) switchUnit(next);
        });
    });

    searchInput?.addEventListener('focus', () => {
        options.onSearchStart?.();
        openFoods();
    });
    searchInput?.addEventListener('input', openFoods);
    // Delayed so a click on a result lands before the list closes
    searchInput?.addEventListener('blur', () => {
        setTimeout(closeFoods, 150);
    });

    searchInput?.addEventListener('keydown', e => {
        const results = searchFoods(searchInput.value);

        if (e.key === 'Escape') {
            closeFoods();
        } else if (results.length === 0) {
            return;
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            foodIndex = step(foodIndex, e.key === 'ArrowDown' ? 1 : -1, results.length);
            renderFoods();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            const pick = results[foodIndex] ?? results[0];
            if (pick) selectFood(pick[0]);
        }
    });

    amountInput?.addEventListener('focus', openPresets);
    amountInput?.addEventListener('blur', () => {
        setTimeout(closePresets, 150);
    });

    amountInput?.addEventListener('keydown', e => {
        const { presets } = UNIT_CONVERSIONS[unit];
        const isOpen = !amountDropdown?.classList.contains('hidden');

        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            presetIndex = step(isOpen ? presetIndex : -1, e.key === 'ArrowDown' ? 1 : -1, presets.length);
            openPresets();
        } else if (e.key === 'Enter') {
            const preset = isOpen ? presets[presetIndex] : undefined;
            if (preset === undefined) {
                confirm();
            } else {
                e.preventDefault();
                amountInput.value = String(preset);
                closePresets();
            }
        } else if (e.key === 'Escape') {
            closePresets();
        }
    });

    return { reset };
}
