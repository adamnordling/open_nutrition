import type { Preferences } from '../types/preferences.ts';
import { PREFERENCE_FIELDS } from '../config/preferences.ts';
import { readPreferences, writePreferences } from './storage.ts';

/** Every field at its default: "Normal" diet, no allergies, no budget. */
export function defaultPreferences(): Preferences {
    return Object.fromEntries(PREFERENCE_FIELDS.map(field => [field.id, field.kind === 'single' ? field.default : []]));
}

/** Stored answers with anything unknown dropped, so edited or outdated storage cannot break the form. */
export function loadPreferences(): { preferences: Preferences; saved: boolean } {
    const stored = readPreferences();
    const preferences = defaultPreferences();
    if (typeof stored !== 'object' || stored === null) return { preferences, saved: false };

    const raw = stored as Record<string, unknown>;
    for (const field of PREFERENCE_FIELDS) {
        const valid = new Set(field.options.map(option => option.value));
        const value = raw[field.id];
        if (field.kind === 'single') {
            if (typeof value === 'string' && valid.has(value)) preferences[field.id] = value;
        } else if (Array.isArray(value)) {
            preferences[field.id] = value.filter((v): v is string => typeof v === 'string' && valid.has(v));
        }
    }
    return { preferences, saved: true };
}

export function savePreferences(preferences: Preferences | null): void {
    writePreferences(preferences);
}
