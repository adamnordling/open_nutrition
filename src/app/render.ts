// Features ask for a redraw here instead of importing each other, which avoids import cycles.
interface Renderers {
    dietList: () => void;
    nutrition: () => void;
}

let renderers: Renderers | null = null;

export function registerRenderers(next: Renderers): void {
    renderers = next;
}

export function renderNutrition(): void {
    renderers?.nutrition();
}

export function renderAll(): void {
    renderers?.dietList();
    renderers?.nutrition();
}
