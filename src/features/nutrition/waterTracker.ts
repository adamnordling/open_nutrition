import { renderNutrition } from '../../app/render.ts';
import { onClick } from '../../utils/dom.ts';

const MAX_GLASSES = 8;
export const GLASS_ML = 250;

let glasses = 0;

export function getWaterGlasses(): number {
    return glasses;
}

function setGlasses(count: number): void {
    glasses = Math.max(0, Math.min(MAX_GLASSES, count));
    document.querySelectorAll('.glass-btn').forEach((glass, index) => {
        glass.classList.toggle('active', index < glasses);
    });
    renderNutrition();
}

export function initWaterTracker(): void {
    onClick('water-plus-btn', () => {
        setGlasses(glasses + 1);
    });
    onClick('water-minus-btn', () => {
        setGlasses(glasses - 1);
    });

    // Clicking the last filled glass empties it, any other fills up to it
    document.querySelectorAll('.glass-btn').forEach((glass, index) => {
        glass.addEventListener('click', () => {
            setGlasses(index + 1 === glasses ? index : index + 1);
        });
    });
}
