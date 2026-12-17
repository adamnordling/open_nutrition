import type { Profile } from '../../types/profile.ts';
import { applyProfile, computeTargets } from '../../services/profileTargets.ts';
import { readProfile, writeProfile } from '../../services/storage.ts';
import { renderAll } from '../../app/render.ts';
import { closeModal, openModal } from '../../ui/modal.ts';
import { byId, onClick, setText } from '../../utils/dom.ts';

const MODAL_ID = 'profile-modal';

function setButtonLabel(saved: boolean): void {
    setText('open-profile-btn', saved ? 'My targets ✓' : 'Set up profile');
}

/** Reads the form. Returns null while a field is missing or out of range. */
function readForm(form: HTMLFormElement): Profile | null {
    if (!form.checkValidity()) return null;
    const data = new FormData(form);
    const text = (key: string): string => {
        const value = data.get(key);
        return typeof value === 'string' ? value : '';
    };

    // The options in the markup are the only possible values
    return {
        sex: text('sex') as Profile['sex'],
        age: Number(text('age')),
        weightKg: Number(text('weightKg')),
        heightCm: Number(text('heightCm')),
        activity: text('activity') as Profile['activity'],
        goal: text('goal') as Profile['goal'],
        status: text('status') as Profile['status'],
        periodsStopped: data.has('periodsStopped'),
        smoker: data.has('smoker')
    };
}

function fillForm(form: HTMLFormElement, profile: Profile): void {
    for (const [key, value] of Object.entries(profile)) {
        const field = form.elements.namedItem(key);
        if (field instanceof HTMLInputElement && field.type === 'checkbox') field.checked = value === true;
        else if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.value = String(value);
    }
}

function renderPreview(form: HTMLFormElement): void {
    const female = new FormData(form).get('sex') === 'female';
    form.querySelectorAll('.female-only').forEach(el => {
        el.classList.toggle('hidden', !female);
    });

    const preview = byId('profile-preview');
    if (!preview) return;
    const profile = readForm(form);
    if (!profile) {
        preview.textContent = 'Fill in age, weight and height to see your targets.';
        return;
    }

    const targets = computeTargets(profile);
    const rows: [string, number | undefined, string][] = [
        ['Energy', targets.general['Calories'], 'kcal'],
        ['Protein', targets.proteins_and_aminos['Total Protein'], 'g'],
        ['Carbohydrates', targets.carbohydrates['Total Carbohydrates'], 'g'],
        ['Fat', targets.lipids['Total Fat'], 'g'],
        ['Water, including food', targets.general['Water'], 'ml'],
        ['Iron', targets.minerals['Iron'], 'mg'],
        ['Calcium', targets.minerals['Calcium'], 'mg'],
        ['Magnesium', targets.minerals['Magnesium'], 'mg'],
        ['Vitamin D', targets.vitamins['Vitamin D Total'], 'mcg'],
        ['Folate', targets.vitamins['Vitamin B9 (Folate DFE)'], 'mcg']
    ];
    preview.innerHTML = rows
        .map(([label, value, unit]) => `<div><span>${label}</span><strong>${value ?? 0} ${unit}</strong></div>`)
        .join('');
}

export function initProfile(): void {
    const form = byId('profile-form');
    const stored = readProfile();
    applyProfile(stored);
    setButtonLabel(stored !== null);
    if (!(form instanceof HTMLFormElement)) return;

    onClick('open-profile-btn', () => {
        const current = readProfile();
        form.reset();
        if (current) fillForm(form, current);
        renderPreview(form);
        openModal(MODAL_ID);
    });
    form.addEventListener('input', () => {
        renderPreview(form);
    });

    const save = (profile: Profile | null): void => {
        writeProfile(profile);
        applyProfile(profile);
        setButtonLabel(profile !== null);
        closeModal();
        renderAll();
    };
    form.addEventListener('submit', e => {
        e.preventDefault();
        const profile = readForm(form);
        if (profile) save(profile);
    });
    onClick('reset-profile-btn', () => {
        save(null);
    });
}
