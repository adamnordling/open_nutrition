export interface PreferenceOption {
    value: string;
    label: string;
}

interface PreferenceFieldBase {
    id: string;
    label: string;
    options: PreferenceOption[];
}

/** One choice from a dropdown. */
export interface SinglePreferenceField extends PreferenceFieldBase {
    kind: 'single';
    default: string;
}

/** Any number of choices, shown as chips. None selected means "None". */
export interface MultiPreferenceField extends PreferenceFieldBase {
    kind: 'multi';
}

export type PreferenceField = SinglePreferenceField | MultiPreferenceField;

export interface PreferenceSection {
    title: string;
    fields: PreferenceField[];
}

/** Field id to the chosen option value, or the list of chosen values for multi fields. */
export type Preferences = Record<string, string | string[]>;
