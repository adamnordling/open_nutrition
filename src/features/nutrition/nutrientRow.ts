import type { AggregatedNutrients } from '../../services/nutrition.ts';
import type { CategoryKey, NutrientMeta } from '../../types/nutrient.ts';
import { formatAmount } from '../../utils/format.ts';

export interface RowContext {
    category: CategoryKey;
    name: string;
    meta: NutrientMeta;
    rda: number;
    ul: number;
    isLimit: boolean;
}

export interface CompareSide {
    totals: AggregatedNutrients;
    color: string;
    label: string;
}

/** Returns `[gross, absorbed]`. */
export function readNutrient(totals: AggregatedNutrients, category: CategoryKey, name: string): [number, number] {
    return [totals[category][name] ?? 0, totals[category][`${name}_absorbed`] ?? 0];
}

/** Full figures for tooltips and the analysis drawer, so rows can show one number. */
export function intakeSummary(eaten: number, absorbed: number, unit: string): string {
    return `Eaten: ${formatAmount(eaten)} ${unit} · Absorbed: ${formatAmount(absorbed)} ${unit}`;
}

const percentOf = (value: number, rda: number): number => (rda > 0 ? (value / rda) * 100 : 0);

export function singleRowHtml(ctx: RowContext, totals: AggregatedNutrients): string {
    const { category, name, meta, rda, ul, isLimit } = ctx;
    const unit = meta.unit ?? '';
    const [gross, absorbed] = readNutrient(totals, category, name);

    const grossPct = percentOf(gross, rda);
    const absorbedPct = percentOf(absorbed, rda);
    const solidWidth = Math.min(100, absorbedPct);
    const fadedWidth = Math.max(0, Math.min(100, grossPct) - solidWidth);

    let barClass = '';
    let textClass = '';
    if (isLimit) {
        barClass = rda > 0 && gross > rda ? 'limit-over' : 'limit-under';
    } else if (ul > 0 && gross > ul) {
        barClass = 'over-limit';
        textClass = 'over-limit-text';
    } else if (rda > 0 && gross > rda) {
        barClass = 'exceeded';
    }

    return `
        <div class="nutrient-info" title="${intakeSummary(gross, absorbed, unit)}">
            <span class="nutrient-name">${name}</span>
            <span class="nutrient-value">${formatAmount(absorbed)} <span class="nutrient-target">/ ${rda} ${unit}</span></span>
        </div>
        <div class="rda-container">
            <div class="rda-bar-wrapper">
                <div class="rda-bar ${barClass}" style="width: ${solidWidth}%;"></div>
                <div class="rda-bar unabsorbed" style="width: ${fadedWidth}%;"></div>
            </div>
            <span class="percentage-label ${textClass}">${Math.round(absorbedPct)}%</span>
        </div>
    `;
}

export function compareRowHtml(ctx: RowContext, sides: CompareSide[]): string {
    const { category, name, meta, rda } = ctx;
    const unit = meta.unit ?? '';
    const values = sides.map(({ totals, color }) => {
        const [gross, absorbed] = readNutrient(totals, category, name);
        return { gross, absorbed, color };
    });

    const amounts = values
        .map(
            v =>
                `<span style="color: ${v.color};" title="${intakeSummary(v.gross, v.absorbed, unit)}">${formatAmount(v.absorbed)}</span>`
        )
        .join('<span class="vs-divider">vs</span>');

    const bars = values
        .map(v => {
            const solid = Math.min(100, percentOf(v.absorbed, rda));
            const faded = Math.max(0, Math.min(100, percentOf(v.gross, rda)) - solid);
            return `
                <div class="rda-bar-wrapper">
                    <div class="rda-bar compare-bar" style="width: ${solid}%; background-color: ${v.color};"></div>
                    <div class="rda-bar compare-bar unabsorbed" style="width: ${faded}%; background-color: ${v.color};"></div>
                </div>
            `;
        })
        .join('');

    const percentages = values
        .map(
            v =>
                `<span class="compare-pct" style="color: ${v.color};">${Math.round((v.absorbed / (rda || 1)) * 100)}%</span>`
        )
        .join('');

    return `
        <div class="nutrient-info compare-info">
            <span class="nutrient-name">${name}</span>
            <span class="compare-vals">${amounts}<span class="nutrient-target">/ ${rda} ${unit}</span></span>
        </div>
        <div class="rda-container compare-container">
            <div class="compare-bars-wrapper">${bars}</div>
            <div class="compare-percentages">${percentages}</div>
        </div>
    `;
}
