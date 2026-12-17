import { NUTRIENT_ANALYTICS, type NutrientSourceItem } from '../../config/nutrientInfo.ts';
import { escapeHtml } from '../../utils/html.ts';
import { formatAmount } from '../../utils/format.ts';
import { createMeter } from './meters.ts';

export interface DrawerNutrient {
    name: string;
    rda: number;
    ul: number;
    unit: string;
}

export interface DrawerSlot {
    label: string;
    color: string;
    value: number;
}

const NO_DESCRIPTION = 'No description added yet.';

function sourceList(title: string, sources: NutrientSourceItem[]): string {
    const items = sources
        .map(s => `<div class="source-item"><span>${s.food}</span><span>${s.amount}</span></div>`)
        .join('');
    return `<div class="sources-list"><h5>${title}</h5>${items}</div>`;
}

export function createAnalysisHtml({ name, rda, ul, unit }: DrawerNutrient, value: number, summary: string): string {
    const details = NUTRIENT_ANALYTICS[name];
    let sources = '';

    if (details) {
        const left = sourceList(details.sourcesTitleLeft ?? 'Highest Sources', details.sourcesLeft);
        const right = details.sourcesRight ? sourceList(details.sourcesTitleRight ?? '', details.sourcesRight) : '';
        sources = `<div class="sources-container ${right ? '' : 'single-column'}">${left}${right}</div>`;
    }

    return `
        <div class="nutrient-details-panel">
            <h4>${name} Analysis</h4>
            <p class="intake-summary">${summary}</p>
            ${createMeter({ value, rda, ul, unit, fillColor: '#10b981' })}
            <p class="detail-description">${details?.description ?? NO_DESCRIPTION}</p>
            ${sources}
        </div>
    `;
}

export function createComparisonHtml({ name, rda, ul, unit }: DrawerNutrient, slots: DrawerSlot[]): string {
    const meters = slots
        .map(({ label, color, value }) =>
            createMeter({
                value,
                rda,
                ul,
                unit,
                fillColor: color,
                label: `${escapeHtml(label)} (${formatAmount(value)} ${unit})`
            })
        )
        .join('');

    return `
        <div class="nutrient-details-panel">
            <h4>${name} Comparison</h4>
            <div class="compare-meters-wrapper">${meters}</div>
            <p class="detail-description">${NUTRIENT_ANALYTICS[name]?.description ?? `${name} comparison across loaded dietary inputs.`}</p>
        </div>
    `;
}
