import { NUTRIENT_GUIDES, parseSources } from '../../config/guides/index.ts';
import { NUTRIENT_UNITS } from '../../config/nutrients.ts';
import { escapeHtml } from '../../utils/html.ts';
import { amountHtml, formatIntake } from './amount.ts';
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

const UNITS = Object.fromEntries(
    Object.values(NUTRIENT_UNITS).flatMap(compounds =>
        Object.entries(compounds).map(([name, meta]) => [name, meta.unit])
    )
);

function sourceList(title: string, list: string | undefined, unit: string, target: number): string {
    const items = parseSources(list)
        .map(({ food, amount }) => {
            const value = amount === undefined ? '' : amountHtml(`${amount} ${unit}`, Number(amount), target);
            return `<div class="source-item"><span>${food}</span>${value}</div>`;
        })
        .join('');
    return items ? `<div class="sources-list"><h5>${title}</h5>${items}</div>` : '';
}

/** The guide text and food lists. All of it is the app's own config, so none needs escaping. */
function aboutHtml({ name, rda, isLimit }: DrawerNutrient): string {
    const guide = NUTRIENT_GUIDES[name];
    if (!guide) return `<p class="detail-description">${NO_DESCRIPTION}</p>`;

    const unit = UNITS[name] ?? '';
    const sections = [
        ['If you get too little', guide.low],
        ['If you get too much', guide.high],
        ['Good to know', guide.tips]
    ]
        .map(([title, text]) => (text ? `<h5>${title ?? ''}</h5><p>${text}</p>` : ''))
        .join('');
    const measured = parseSources(guide.sources).some(source => source.amount !== undefined);
    const share = rda > 0 ? ` · % of daily ${isLimit ? 'max' : 'target'}` : '';
    const lists =
        sourceList(measured ? `Top sources per 100 g${share}` : 'Where it is found', guide.sources, unit, rda) +
        sourceList(`Lowest per 100 g${share}`, guide.lowest, unit, rda);

    return `
        <p class="detail-description">${guide.about}</p>
        <div class="guide">${sections}</div>
        <div class="sources-container single-column">${lists}</div>
    `;
}

export function createAnalysisHtml(nutrient: DrawerNutrient, value: number, summary: string): string {
    const { rda, ul, unit, isLimit, isReference } = nutrient;
    return `
        <div class="nutrient-details-panel">
            <p class="intake-summary">${summary}</p>
            ${rda > 0 ? createMeter({ value, rda, ul, unit, isLimit, isReference, fillColor: '#10b981' }) : ''}
            ${aboutHtml(nutrient)}
        </div>
    `;
}

export function createComparisonHtml(nutrient: DrawerNutrient, slots: DrawerSlot[]): string {
    const { name, rda, ul, unit, isLimit, isReference } = nutrient;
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
            ${aboutHtml(nutrient)}
        </div>
    `;
}
