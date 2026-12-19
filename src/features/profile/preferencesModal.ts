import type { PreferenceField, Preferences } from '../../types/preferences.ts';
import { PREFERENCE_SECTIONS } from '../../config/preferences.ts';
import { defaultPreferences, loadPreferences, savePreferences } from '../../services/preferences.ts';
import { renderAll } from '../../app/render.ts';
import { closeModal, openModal } from '../../ui/modal.ts';
import { byId, onClick, setText } from '../../utils/dom.ts';
import { escapeHtml } from '../../utils/html.ts';

const MODAL_ID = 'preferences-modal';

function setButtonLabel(saved: boolean): void {
    setText('open-preferences-btn', saved ? 'Preferences ✓' : 'Preferences');
}

function fieldHtml(field: PreferenceField, preferences: Preferences): string {
    const current = preferences[field.id];
    if (field.kind === 'single') {
        const options = field.options
            .map(
                o =>
                    `<option value="${escapeHtml(o.value)}"${o.value === current ? ' selected' : ''}>${escapeHtml(o.label)}</option>`
            )
            .join('');
        return `<label class="pref-field">${escapeHtml(field.label)}<select name="${field.id}" class="modal-input pref-select">${options}</select></label>`;
    }

    const chosen = Array.isArray(current) ? current : [];
    const chips = field.options
        .map(
            o =>
                `<label class="pref-chip"><input type="checkbox" name="${field.id}" value="${escapeHtml(o.value)}"${chosen.includes(o.value) ? ' checked' : ''} /><span>${escapeHtml(o.label)}</span></label>`
        )
        .join('');
    return `<fieldset class="pref-field pref-multi"><legend>${escapeHtml(field.label)}<em>${chosen.length === 0 ? 'None' : ''}</em></legend><div class="pref-chips">${chips}</div></fieldset>`;
}

function renderFields(container: HTMLElement, preferences: Preferences): void {
    container.innerHTML = PREFERENCE_SECTIONS.map(
        section =>
            `<section class="pref-section"><h5>${escapeHtml(section.title)}</h5><div class="pref-grid">${section.fields.map(f => fieldHtml(f, preferences)).join('')}</div></section>`
    ).join('');
}

function readForm(form: HTMLFormElement): Preferences {
    const data = new FormData(form);
    const preferences = defaultPreferences();
    for (const section of PREFERENCE_SECTIONS) {
        for (const field of section.fields) {
            const value = data.get(field.id);
            preferences[field.id] =
                field.kind === 'single'
                    ? typeof value === 'string'
                        ? value
                        : field.default
                    : data.getAll(field.id).filter((v): v is string => typeof v === 'string');
        }
    }
    return preferences;
}

/** The "None" tag on a list shows only while nothing in it is ticked. */
function refreshNoneTags(form: HTMLFormElement): void {
    form.querySelectorAll('.pref-multi').forEach(group => {
        const none = group.querySelector('legend em');
        if (none) none.textContent = group.querySelector('input:checked') ? '' : 'None';
    });
}

export function initPreferences(): void {
    const form = byId('preferences-form');
    const container = byId('preferences-fields');
    setButtonLabel(loadPreferences().saved);
    if (!(form instanceof HTMLFormElement) || !container) return;

    onClick('open-preferences-btn', () => {
        renderFields(container, loadPreferences().preferences);
        openModal(MODAL_ID);
    });
    // Every change is stored at once, so closing the modal without Save loses nothing
    form.addEventListener('change', () => {
        refreshNoneTags(form);
        savePreferences(readForm(form));
        setButtonLabel(true);
        renderAll();
    });
    form.addEventListener('submit', e => {
        e.preventDefault();
        savePreferences(readForm(form));
        setButtonLabel(true);
        closeModal();
    });
    onClick('reset-preferences-btn', () => {
        savePreferences(null);
        renderFields(container, defaultPreferences());
        setButtonLabel(false);
        renderAll();
    });
}
