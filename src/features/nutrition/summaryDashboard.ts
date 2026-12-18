import type { CategoryKey } from '../../types/nutrient.ts';
import { NUTRIENT_UNITS } from '../../config/nutrients.ts';
import { RDA_TARGETS } from '../../config/targets.ts';
import { LIMIT_NUTRIENTS } from '../../config/categories.ts';
import type { DietItem } from '../../types/state.ts';
import { glycemicLoad } from '../../services/glycemic.ts';
import { countedAmount, type AggregatedNutrients } from '../../services/nutrition.ts';
import { byId, setText } from '../../utils/dom.ts';
import { getWaterGlasses, GLASS_ML } from './waterTracker.ts';

const SCORED_CATEGORIES: CategoryKey[] = ['vitamins', 'minerals', 'proteins_and_aminos', 'lipids'];

/** Average RDA fulfilment across the scored categories, each nutrient capped at 100%. */
function rdaScore(totals: AggregatedNutrients): number {
    let sum = 0;
    let count = 0;

    for (const category of SCORED_CATEGORIES) {
        for (const [name, meta] of Object.entries(NUTRIENT_UNITS[category])) {
            const rda = RDA_TARGETS[category][name] ?? 0;
            if (meta.isSubheader || rda <= 0 || LIMIT_NUTRIENTS.has(name)) continue;
            sum += Math.min(100, (countedAmount(totals, category, name) / rda) * 100);
            count++;
        }
    }

    return count > 0 ? Math.round(sum / count) : 0;
}

function setRing(id: string, percent: number): void {
    byId(id)?.setAttribute('stroke-dasharray', `${percent}, 100`);
}

function setWidth(id: string, percent: number): void {
    const bar = byId(id);
    if (bar) bar.style.width = `${Math.min(100, percent)}%`;
}

function updateMacro(id: string, value: number, target: number, unit: string): void {
    const percent = Math.round((value / target) * 100);
    setText(`macro-${id}-text`, `${value.toFixed(1)} / ${target.toFixed(1)} ${unit}`);
    setText(`macro-${id}-pct`, `${percent}%`);
    setWidth(`macro-${id}-bar`, percent);
}

export function renderSummaryDashboard(totals: AggregatedNutrients, items: DietItem[]): void {
    const { general, proteins_and_aminos: protein, carbohydrates, lipids } = totals;
    const calories = Math.round(general['Calories'] ?? 0);
    const calorieTarget = RDA_TARGETS.general['Calories'] ?? 2000;
    const remaining = Math.max(0, calorieTarget - calories);
    const score = rdaScore(totals);

    setRing('ring-energy-fill', Math.min(100, Math.round((calories / calorieTarget) * 100)));
    setRing('ring-target-fill', score);
    setRing('ring-remaining-fill', Math.min(100, Math.round((remaining / calorieTarget) * 100)));
    setText('ring-energy-val', String(calories));
    setText('ring-target-pct', `${score}%`);
    setText('ring-remaining-val', String(remaining));

    const waterMl = (general['Water'] ?? 0) + getWaterGlasses() * GLASS_ML;
    setText('water-vol-text', `${(waterMl / 1000).toFixed(2)} L / ${(waterMl * 0.033814).toFixed(1)} fl oz`);
    setWidth('water-progress-bar', Math.round((waterMl / (RDA_TARGETS.general['Water'] ?? 2500)) * 100));

    const proteinTarget = RDA_TARGETS.proteins_and_aminos['Total Protein'] ?? 56;
    const carbTarget = RDA_TARGETS.carbohydrates['Total Carbohydrates'] ?? 275;
    const fatTarget = RDA_TARGETS.lipids['Total Fat'] ?? 78;
    updateMacro('energy', calories, calorieTarget, 'kcal');
    updateMacro('protein', protein['Total Protein'] ?? 0, proteinTarget, 'g');
    updateMacro('carbs', carbohydrates['Total Carbohydrates'] ?? 0, carbTarget, 'g');
    updateMacro('fat', lipids['Total Fat'] ?? 0, fatTarget, 'g');

    const methionine = protein['Methionine'] ?? 0;
    const ratio = methionine > 0 ? (protein['Glycine'] ?? 0) / methionine : 0;
    setText('glycine-ratio-val', `${ratio.toFixed(2)} : 1.0 (Target ≥ 1.0)`);
    setWidth('glycine-bar', Math.round((ratio / 1.5) * 100));

    const sodium = totals.minerals['Sodium'] ?? 0;
    const potassium = totals.minerals['Potassium'] ?? 0;
    const sodiumRatio = potassium > 0 ? sodium / potassium : 0;
    setText('sodium-ratio-val', potassium > 0 ? `${sodiumRatio.toFixed(2)} : 1.0 (Target ≤ 0.6)` : '– (Target ≤ 0.6)');
    setWidth('sodium-bar', Math.round((sodiumRatio / 1.2) * 100));

    const load = glycemicLoad(items);
    setText('glycemic-load-val', `${Math.round(load)} (Target < 100)`);
    setWidth('glycemic-bar', Math.round((load / 200) * 100));
}
