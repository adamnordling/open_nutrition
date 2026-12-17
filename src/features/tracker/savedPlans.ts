import type { SavedPlan } from '../../types/state.ts';
import { clearSelection, persistActiveWeek, state } from '../../state/store.ts';
import { readSavedPlans, writeSavedPlans } from '../../services/storage.ts';
import { renderAll } from '../../app/render.ts';
import { closeModal, openModal } from '../../ui/modal.ts';
import { showToast } from '../../ui/toast.ts';
import { byId, inputById, onClick } from '../../utils/dom.ts';
import { escapeHtml } from '../../utils/html.ts';

function saveCurrentWeek(): void {
    const name = inputById('plan-name-input')?.value.trim() || `Plan ${Date.now()}`;
    writeSavedPlans({
        ...readSavedPlans(),
        [name]: { name, date: new Date().toLocaleDateString(), data: structuredClone(state.weekData) }
    });
    closeModal();
    showToast(`Saved plan "${name}"`);
}

function loadPlan(plan: SavedPlan): void {
    state.weekData = structuredClone(plan.data);
    clearSelection();
    persistActiveWeek();
    renderAll();
    closeModal();
    showToast(`Loaded "${plan.name}"`);
}

function deletePlan(name: string): void {
    writeSavedPlans(Object.fromEntries(Object.entries(readSavedPlans()).filter(([key]) => key !== name)));
    renderSavedPlans();
    showToast(`Deleted "${name}"`);
}

function createPlanRow(name: string, plan: SavedPlan): HTMLDivElement {
    const row = document.createElement('div');
    row.className = 'saved-plan-item';
    row.innerHTML = `
        <div>
            <div class="saved-plan-name">${escapeHtml(plan.name)}</div>
            <div class="saved-plan-date">Saved on ${escapeHtml(plan.date)}</div>
        </div>
        <div class="plan-item-actions">
            <button type="button" class="plan-load-btn">Load</button>
            <button type="button" class="plan-del-btn" title="Delete plan">&times;</button>
        </div>
    `;

    row.querySelector('.plan-load-btn')?.addEventListener('click', () => {
        loadPlan(plan);
    });
    row.querySelector('.plan-del-btn')?.addEventListener('click', () => {
        deletePlan(name);
    });
    return row;
}

function renderSavedPlans(): void {
    const list = byId('saved-plans-list');
    if (!list) return;
    const plans = Object.entries(readSavedPlans());

    if (plans.length === 0) {
        list.innerHTML = `<div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 12px;">No saved week plans yet.</div>`;
        return;
    }

    list.replaceChildren(...plans.map(([name, plan]) => createPlanRow(name, plan)));
}

export function initSavedPlans(): void {
    onClick('save-week-btn', () => {
        openModal('save-plan-modal');
        const input = inputById('plan-name-input');
        if (input) {
            input.value = `Week Plan (${new Date().toLocaleDateString()})`;
            input.focus();
        }
    });
    onClick('confirm-save-plan-btn', saveCurrentWeek);
    onClick('load-week-btn', () => {
        openModal('load-plan-modal');
        renderSavedPlans();
    });
}
