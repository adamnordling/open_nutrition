import { NUTRIENT_ANALYTICS, type NutrientSourceItem } from '../../config/nutrientInfo.ts';
import { MINERAL_GUIDES } from '../../config/mineralGuides.ts';
import { VITAMIN_GUIDES } from '../../config/vitaminGuides.ts';
import { escapeHtml } from '../../utils/html.ts';
import { formatIntake } from './amount.ts';
import { createMeter } from './meters.ts';

export interface DrawerNutrient {
    name: string;
    rda: number;
    ul: number;
    unit: string;
    isLimit: boolean;
    isReference: boolean;
}

export interface DrawerSlot {
    label: string;
    color: string;
    value: number;
}

const NO_DESCRIPTION = 'No description added yet.';

const GUIDES = { ...VITAMIN_GUIDES, ...MINERAL_GUIDES };

function aboutHtml(name: string): string {
    const guide = GUIDES[name];
    const description = NUTRIENT_ANALYTICS[name]?.description;
    const intro = [guide?.does, description].filter(Boolean).join('\n\n') || NO_DESCRIPTION;
    const sections = guide
        ? [
              ['If you get too little', guide.low],
              ['If you get too much', guide.high],
              ['Getting the most from it', guide.tips],
              ['Good sources', guide.foods]
          ]
              .map(([title, text]) => `<h5>${title}</h5><p>${text}</p>`)
              .join('')
        : '';

    return `<p class="detail-description">${intro}</p><div class="guide">${sections}</div>`;
}

function sourceList(title: string, sources: NutrientSourceItem[]): string {
    const items = sources
        .map(s => `<div class="source-item"><span>${s.food}</span><span>${s.amount}</span></div>`)
        .join('');
    return `<div class="sources-list"><h5>${title}</h5>${items}</div>`;
}

export function createAnalysisHtml({ name, rda, ul, unit, isLimit, isReference }: DrawerNutrient, value: number, summary: string): string {
    const details = NUTRIENT_ANALYTICS[name];
    let sources = '';

    if (details) {
        const left = sourceList(details.sourcesTitleLeft ?? 'Highest Sources', details.sourcesLeft);
        const right = details.sourcesRight ? sourceList(details.sourcesTitleRight ?? '', details.sourcesRight) : '';
        sources = `<div class="sources-container ${right ? '' : 'single-column'}">${left}${right}</div>`;
    }

    return `
        <div class="nutrient-details-panel">
            <p class="intake-summary">${summary}</p>
            ${rda > 0 ? createMeter({ value, rda, ul, unit, isLimit, isReference, fillColor: '#10b981' }) : ''}
            ${aboutHtml(name)}
            ${sources}
        </div>
    `;
}

export function createComparisonHtml({ name, rda, ul, unit, isLimit, isReference }: DrawerNutrient, slots: DrawerSlot[]): string {
    // Without a target there is no scale to draw, so the amounts are listed
    const meters = slots
        .map(({ label, color, value }) => {
            const heading = `${escapeHtml(label)} (${formatIntake(name, value, unit)})`;
            if (rda <= 0) return `<p class="intake-summary" style="color: ${color};">${heading}</p>`;

            return createMeter({
                value,
                rda,
                ul,
                unit,
                isLimit,
                isReference,
                fillColor: color,
                label: heading
            });
        })
        .join('');

    return `
        <div class="nutrient-details-panel">
            <div class="compare-meters-wrapper">${meters}</div>
            ${aboutHtml(name)}
        </div>
    `;
}
