// The only module that touches localStorage. Changing a key orphans users' saved data.
import type { FoodProfile } from '../types/food.ts';
import type { Preferences } from '../types/preferences.ts';
import type { Profile } from '../types/profile.ts';
import type { SavedPlan, WeekData } from '../types/state.ts';

const KEYS = {
    activeWeek: 'open_nutrition_active_week',
    savedWeeks: 'open_nutrition_saved_weeks',
    customFoods: 'open_nutrition_custom_foods',
    profile: 'open_nutrition_profile',
    preferences: 'open_nutrition_preferences',
    presetBudget: 'open_nutrition_preset_budget'
} as const;

function read(key: string): unknown {
    try {
        return JSON.parse(localStorage.getItem(key) ?? 'null');
    } catch {
        return null;
    }
}

function write(key: string, value: unknown): void {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Storage full or blocked: the app keeps working until reload
    }
}

export function readActiveWeek(): WeekData | null {
    return read(KEYS.activeWeek) as WeekData | null;
}

export function writeActiveWeek(week: WeekData): void {
    write(KEYS.activeWeek, week);
}

export function readSavedPlans(): Record<string, SavedPlan> {
    return (read(KEYS.savedWeeks) ?? {}) as Record<string, SavedPlan>;
}

export function writeSavedPlans(plans: Record<string, SavedPlan>): void {
    write(KEYS.savedWeeks, plans);
}

export function readProfile(): Profile | null {
    const stored = read(KEYS.profile) as Partial<Profile> | null;
    const complete =
        stored && [stored.age, stored.weightKg, stored.heightCm].every(n => typeof n === 'number' && n > 0);
    return complete && stored.sex && stored.activity && stored.goal && stored.status ? (stored as Profile) : null;
}

export function writeProfile(profile: Profile | null): void {
    write(KEYS.profile, profile);
}

/** Unvalidated: callers must check it against the preference config. */
export function readPreferences(): unknown {
    return read(KEYS.preferences);
}

export function writePreferences(preferences: Preferences | null): void {
    write(KEYS.preferences, preferences);
}

/** Monthly food budget in kr for presets, or null for no limit. */
export function readPresetBudget(): number | null {
    const value = Number(read(KEYS.presetBudget));
    return Number.isFinite(value) && value > 0 ? value : null;
}

export function writePresetBudget(monthlyKr: number | null): void {
    write(KEYS.presetBudget, monthlyKr);
}

export function readCustomFoods(): Record<string, FoodProfile> {
    return (read(KEYS.customFoods) ?? {}) as Record<string, FoodProfile>;
}

export function writeCustomFoods(foods: Record<string, FoodProfile>): void {
    write(KEYS.customFoods, foods);
}
