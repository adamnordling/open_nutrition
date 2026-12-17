export interface UnitConfig {
    toGrams: number;
    presets: number[];
}

export type UnitKey = 'g' | 'kg' | 'mg' | 'oz' | 'lbs';

export const UNIT_CONVERSIONS: Record<UnitKey, UnitConfig> = {
    g: { toGrams: 1, presets: [50, 100, 150, 200, 250, 500, 750, 1000] },
    kg: { toGrams: 1000, presets: [0.1, 0.2, 0.25, 0.5, 0.75, 1.0] },
    mg: { toGrams: 0.001, presets: [250, 500, 1000, 2000] },
    oz: { toGrams: 28.3495231, presets: [2, 4, 6, 8, 10, 12, 16] },
    lbs: { toGrams: 453.59237, presets: [0.25, 0.5, 0.75, 1.0, 1.5, 2.0] }
};
