// The info panel beside the list: a category intro, or everything about one nutrient.
import type { CategoryKey } from '../../types/nutrient.ts';
import { CATEGORY_NAMES, LIMIT_NUTRIENTS } from '../../config/categories.ts';
import { CATEGORY_INTROS } from '../../config/nutrientGuides.ts';
import { RDA_TARGETS, REFERENCE_TARGETS, UL_TARGETS } from '../../config/targets.ts';
import { getNutrientValue, type AggregatedNutrients } from '../../services/nutrition.ts';
import { getActiveContext, state } from '../../state/store.ts';
import { renderNutrition } from '../../app/render.ts';
import { escapeHtml } from '../../utils/html.ts';
import { amountHtml, formatIntake, isEstimate } from './amount.ts';
import { createAnalysisHtml, createComparisonHtml } from './analysisDrawer.ts';
import { showFoodProfile } from '../tracker/insightCard.ts';
import { intakeSummary, readNutrient, type PanelData } from './nutrientRow.ts';
import { getNodes } from './nutrientTree.ts';

const TOP_FOODS = 5;

function introHtml(category: CategoryKey): string {
    return `
        <h4>About ${CATEGORY_NAMES[category].toLowerCase()}</h4>
        <p class="detail-description">${CATEGORY_INTROS[category]}</p>
        <p class="pane-hint">Click a nutrient to read about it.</p>
    `;
}

/** Which logged foods supply the nutrient, largest first. */
function contributorsHtml(category: CategoryKey, name: string, unit: string, target: number): string {
    const rows = getActiveContext()
        .items.map(item => ({ label: item.displayName, value: getNutrientValue(item, category, name) }))
        .filter(row => row.value > 0)
        .sort((a, b) => b.value - a.value)
        .slice(0, TOP_FOODS)
        .map(
            row =>
                `<div class="source-item"><span>${escapeHtml(row.label)}</span>${amountHtml(formatIntake(name, row.value, unit), row.value, target)}</div>`
        )
        .join('');

    return rows ? `<div class="guide"><h5>From your foods</h5>${rows}</div>` : '';
}

function nutrientHtml(category: CategoryKey, name: string, data: PanelData): string {
    const unit = getNodes(category).find(node => node.name === name)?.meta.unit ?? '';
    const official = RDA_TARGETS[category][name];
    const nutrient = {
        name,
        rda: official ?? REFERENCE_TARGETS[category][name] ?? 0,
        ul: UL_TARGETS[category][name] ?? 0,
        unit,
        isLimit: LIMIT_NUTRIENTS.has(name),
        isReference: official === undefined
    };
    const eaten = (totals: AggregatedNutrients): number => readNutrient(totals, category, name)[0];
    const notes = [
        isEstimate(category, name) ? '≈ Rough estimate: few foods have measured values.' : '',
        nutrient.isReference && nutrient.rda > 0 ? '~ Unofficial reference value, not a recommendation.' : ''
    ];
    const note = notes.map(text => (text ? `<p class="pane-hint">${text}</p>` : '')).join('');

    if (data.mode === 'compare') {
        const slots = data.sides.map(({ label, color, totals }) => ({ label, color, value: eaten(totals) }));
        const meta = { unit };
        const summaries = data.sides
            .map(({ label, color, totals }) => {
                const summary = intakeSummary(totals, {
                    category,
                    name,
                    meta,
                    rda: nutrient.rda,
                    isLimit: nutrient.isLimit
                });
                return `<p class="intake-summary" style="color: ${color};">${escapeHtml(label)}\n${summary}</p>`;
            })
            .join('');
        return note + summaries + createComparisonHtml(nutrient, slots);
    }

    const meta = { unit };
    const summary = intakeSummary(data.totals, { category, name, meta, rda: nutrient.rda, isLimit: nutrient.isLimit });
    return (
        note +
        contributorsHtml(category, name, unit, nutrient.rda) +
        createAnalysisHtml(nutrient, eaten(data.totals), summary)
    );
}

function selectedName(category: CategoryKey): string | null {
    return state.selectedNutrient?.category === category ? state.selectedNutrient.name : null;
}

/** Fills the pane with the selected nutrient, or the food profile or category intro when there is none. */
export function fillPane(pane: HTMLElement, category: CategoryKey, data: PanelData): void {
    const name = selectedName(category);
    pane.classList.toggle('has-selection', name !== null);

    if (!name) {
        if (!showFoodProfile(pane)) pane.innerHTML = introHtml(category);
        return;
    }

    pane.innerHTML = `<header><h4>${name}</h4></header>${nutrientHtml(category, name, data)}`;
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'details-close';
    close.setAttribute('aria-label', 'Close');
    close.textContent = '×';
    close.addEventListener('click', () => {
        state.selectedNutrient = null;
        renderNutrition();
    });
    pane.querySelector('header')?.append(close);
}
