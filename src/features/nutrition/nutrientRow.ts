import { countedAmount, type AggregatedNutrients } from '../../services/nutrition.ts';
import type { CategoryKey, NutrientMeta } from '../../types/nutrient.ts';
import { ALWAYS_OPEN_GROUPS, DIMMED_NUTRIENTS, LIMIT_NUTRIENTS } from '../../config/categories.ts';
import { RDA_TARGETS, REFERENCE_TARGETS, UL_TARGETS } from '../../config/targets.ts';
import { state } from '../../state/store.ts';
import { renderNutrition } from '../../app/render.ts';
import type { NutrientNode } from './nutrientTree.ts';
import { formatAmount } from '../../utils/format.ts';
import { formatIntake, isEstimate } from './amount.ts';

export interface RowContext {
    category: CategoryKey;
    name: string;
    meta: NutrientMeta;
    rda: number;
    ul: number;
    isLimit: boolean;
    /** The target is an unofficial reference value. */
    isReference: boolean;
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

/** The explanation behind a row, for its hover text and the info panel. */
export function intakeSummary(
    totals: AggregatedNutrients,
    { category, name, meta, rda, isLimit }: Pick<RowContext, 'category' | 'name' | 'meta' | 'rda' | 'isLimit'>
): string {
    const unit = meta.unit ?? '';
    const [eaten, absorbed] = readNutrient(totals, category, name);
    const share = rda > 0 ? ` (${Math.round(percentOf(eaten, rda))}% of ${isLimit ? 'max' : 'target'})` : '';
    const lines = [
        `Eaten: ${formatIntake(name, eaten, unit)}${share}`,
        `Absorbed, estimated: ${formatIntake(name, absorbed, unit)}`
    ];

    if (!isLimit && rda > 0 && eaten > 0) {
        const counted = countedAmount(totals, category, name);
        const verdict =
            counted < eaten * 0.95 ? 'less well than usual' : counted > eaten * 1.05 ? 'better than usual' : 'as usual';
        lines.push(
            `Counts as ${Math.round(percentOf(counted, rda))}% of target: absorbed ${verdict} from these foods.`,
            'Dark bar: what counts. Light bar: eaten but lost.'
        );
    }

    return lines.join('\n');
}

/** Nutrients with neither a goal nor a maximum show an amount and no bar. */
const isInfoOnly = ({ rda, isLimit }: RowContext): boolean => rda <= 0 && !isLimit;

function targetHtml({ meta, rda, isLimit, isReference }: RowContext): string {
    return `<span class="nutrient-target">/ ${isLimit ? 'max ' : ''}${isReference ? '~' : ''}${rda} ${meta.unit === 'level' ? '' : (meta.unit ?? '')}</span>`;
}

function nameHtml({ category, name }: RowContext): string {
    const mark = isEstimate(category, name) ? '<span class="estimate-mark" title="Rough estimate">≈</span>' : '';
    return `<span class="nutrient-name">${name}${mark}</span>`;
}

/** A maximum of 0 counts as passed as soon as anything is eaten. */
function barClass({ rda, ul, isLimit }: RowContext, eaten: number, counted: number): string {
    if (isLimit) return eaten > rda ? 'limit-over' : 'limit-under';
    if (ul > 0 && eaten > ul) return 'over-limit';
    return counted > rda ? 'exceeded' : '';
}

/** Widths of the dark and light parts. Maximums are about what was eaten, so they have no light part. */
function barWidths({ rda, isLimit }: RowContext, eaten: number, counted: number): [number, number] {
    if (isLimit) return [rda <= 0 && eaten > 0 ? 100 : Math.min(100, percentOf(eaten, rda)), 0];
    const dark = Math.min(100, percentOf(counted, rda));
    return [dark, Math.max(0, Math.min(100, percentOf(eaten, rda)) - dark)];
}

export function singleRowHtml(ctx: RowContext, totals: AggregatedNutrients): string {
    const { category, name, meta, rda, ul, isLimit } = ctx;
    const unit = meta.unit ?? '';
    const [eaten] = readNutrient(totals, category, name);
    const infoOnly = isInfoOnly(ctx);
    const amount = infoOnly || unit === 'level' ? formatIntake(name, eaten, unit) : formatAmount(eaten);

    const info = `
        <div class="nutrient-info" title="${intakeSummary(totals, ctx)}">
            ${nameHtml(ctx)}
            <span class="nutrient-value">${amount} ${infoOnly ? '' : targetHtml(ctx)}</span>
        </div>
    `;
    if (infoOnly) return info;

    const counted = isLimit ? eaten : countedAmount(totals, category, name);
    const percent = percentOf(counted, rda);
    const [dark, light] = barWidths(ctx, eaten, counted);
    const style = barClass(ctx, eaten, counted);
    const textClass = !isLimit && ul > 0 && eaten > ul ? 'over-limit-text' : '';

    return `
        ${info}
        <div class="rda-container">
            <div class="rda-bar-wrapper">
                <div class="rda-bar ${style}" style="width: ${dark}%;"></div>
                <div class="rda-bar unabsorbed ${style}" style="width: ${light}%;"></div>
            </div>
            <span class="percentage-label ${textClass}">${rda > 0 ? `${Math.round(percent)}%` : ''}</span>
        </div>
    `;
}

export function compareRowHtml(ctx: RowContext, sides: CompareSide[]): string {
    const { category, name, meta, rda, isLimit } = ctx;
    const unit = meta.unit ?? '';
    const infoOnly = isInfoOnly(ctx);
    const values = sides.map(({ totals, color }) => {
        const [eaten] = readNutrient(totals, category, name);
        const counted = isLimit ? eaten : countedAmount(totals, category, name);
        return { eaten, counted, widths: barWidths(ctx, eaten, counted), color, tip: intakeSummary(totals, ctx) };
    });

    const amounts = values
        .map(
            v =>
                `<span style="color: ${v.color};" title="${v.tip}">${unit === 'level' ? formatIntake(name, v.eaten, unit) : formatAmount(v.eaten)}</span>`
        )
        .join('<span class="vs-divider">vs</span>');
    const suffix = infoOnly
        ? `<span class="nutrient-target">${unit === 'level' ? '' : unit}</span>`
        : targetHtml(ctx);

    const info = `
        <div class="nutrient-info compare-info">
            ${nameHtml(ctx)}
            <span class="compare-vals">${amounts}${suffix}</span>
        </div>
    `;
    if (infoOnly) return info;

    const bars = values
        .map(
            v => `
                <div class="rda-bar-wrapper">
                    <div class="rda-bar compare-bar" style="width: ${v.widths[0]}%; background-color: ${v.color};"></div>
                    <div class="rda-bar compare-bar unabsorbed" style="width: ${v.widths[1]}%; background-color: ${v.color};"></div>
                </div>
            `
        )
        .join('');

    const percentages = values
        .map(
            v =>
                `<span class="compare-pct" style="color: ${v.color};">${rda > 0 ? `${Math.round(percentOf(v.counted, rda))}%` : ''}</span>`
        )
        .join('');

    return `
        ${info}
        <div class="rda-container compare-container">
            <div class="compare-bars-wrapper">${bars}</div>
            <div class="compare-percentages">${percentages}</div>
        </div>
    `;
}

export type PanelData =
    { mode: 'single'; totals: AggregatedNutrients } | { mode: 'compare'; sides: [CompareSide, CompareSide] };

/** One nutrient row. Clicking opens its description underneath. */
export function createNutrientRow(category: CategoryKey, node: NutrientNode, data: PanelData): HTMLElement {
    const { name, meta, children } = node;

    if (meta.isSubheader) {
        const heading = document.createElement('div');
        heading.className = 'nutrient-row subheader';
        heading.textContent = meta.label ?? '';
        return heading;
    }

    const ctx: RowContext = {
        category,
        name,
        meta,
        rda: RDA_TARGETS[category][name] ?? REFERENCE_TARGETS[category][name] ?? 0,
        ul: UL_TARGETS[category][name] ?? 0,
        isLimit: LIMIT_NUTRIENTS.has(name),
        isReference: RDA_TARGETS[category][name] === undefined
    };
    const selected = state.selectedNutrient;
    const isSelected = selected?.category === category && selected.name === name;

    const row = document.createElement('div');
    row.className = `nutrient-row clickable-row ${meta.indent ? `indent-${meta.indent}` : ''}`;
    row.classList.toggle('is-selected', isSelected);
    row.classList.toggle('is-dim', DIMMED_NUTRIENTS.has(name));
    row.innerHTML = data.mode === 'single' ? singleRowHtml(ctx, data.totals) : compareRowHtml(ctx, data.sides);

    if (children > 0 && !ALWAYS_OPEN_GROUPS.has(name)) {
        const count = document.createElement('span');
        count.className = 'sub-count';
        count.textContent = `+${children}`;
        row.querySelector('.nutrient-name')?.append(count);
    }

    // Sub-nutrients are read-only: the parent's description covers them
    if (node.parents.some(parent => !ALWAYS_OPEN_GROUPS.has(parent))) {
        row.classList.add('is-static');
        return row;
    }

    row.addEventListener('click', () => {
        state.selectedNutrient = isSelected ? null : { category, name };
        renderNutrition();
    });
    return row;
}
