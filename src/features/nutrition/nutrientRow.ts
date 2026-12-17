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

const percentOf = (value: number, rda: number): number => (rda > 0 ? (value / rda) * 100 : 0);

export function singleRowHtml(ctx: RowContext, totals: AggregatedNutrients): string {
    const { category, name, meta, rda, ul, isLimit } = ctx;
    const unit = meta.unit ?? '';
    const [gross, absorbed] = readNutrient(totals, category, name);
    const amounts = `${formatAmount(absorbed)} net (${formatAmount(gross)} gross) ${unit}`;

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
        <div class="nutrient-info">
            <span>${name}</span>
            <span>${amounts} / ${rda} ${unit}</span>
        </div>
        <div class="rda-container">
            <div class="rda-bar-wrapper" style="display: flex; flex: 1; height: 100%; background-color: #e9ecef; border-radius: 3px; overflow: hidden;">
                <div class="rda-bar ${barClass}" style="width: ${solidWidth}%;"></div>
                <div class="rda-bar unabsorbed" style="width: ${fadedWidth}%; background-color: var(--primary-color);"></div>
            </div>
            <span class="percentage-label ${textClass}">${Math.round(absorbedPct)}% (${Math.round(grossPct)}%)</span>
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
                `<span style="color: ${v.color}; font-weight: bold;">${formatAmount(v.absorbed)} (${formatAmount(v.gross)}) ${unit}</span>`
        )
        .join('<span class="vs-divider">vs</span>');

    const bars = values
        .map(v => {
            const solid = Math.min(100, percentOf(v.absorbed, rda));
            const faded = Math.max(0, Math.min(100, percentOf(v.gross, rda)) - solid);
            return `
                <div class="rda-bar-wrapper" style="display: flex; width: 100%; height: 5px; background: #e9ecef; border-radius: 2px; overflow: hidden;">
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
            <span>${name}</span>
            <span class="compare-vals">${amounts}<span class="target-val">/ ${rda} ${unit}</span></span>
        </div>
        <div class="rda-container compare-container">
            <div class="compare-bars-wrapper">${bars}</div>
            <div class="compare-percentages">${percentages}</div>
        </div>
    `;
}
