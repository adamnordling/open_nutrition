import type { AppState } from '../types/state.ts';
import { state } from '../state/store.ts';
import { byId, onClick, setHidden } from '../utils/dom.ts';
import { renderNutrition } from './render.ts';

function setMode(mode: AppState['mode']): void {
    state.mode = mode;
    byId('tab-diet')?.classList.toggle('active', mode === 'diet');
    byId('tab-compare')?.classList.toggle('active', mode === 'compare');
    setHidden('diet-mode-views', mode !== 'diet');
    setHidden('compare-mode-views', mode !== 'compare');
    renderNutrition();
}

export function initModeTabs(): void {
    onClick('tab-diet', () => {
        setMode('diet');
    });
    onClick('tab-compare', () => {
        setMode('compare');
    });
}
