import type { AggregatedNutrients } from '../../services/nutrition.ts';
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

/** Both figures for tooltips and the info panel, so rows can show one number. */
export function intakeSummary(name: string, eaten: number, absorbed: number, unit: string): string {
    return `Eaten: ${formatIntake(name, eaten, unit)} · Absorbed (estimate): ${formatIntake(name, absorbed, unit)}`;
}

const percentOf = (value: number, rda: number): number => (rda > 0 ? (value / rda) * 100 : 0);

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
function barClass({ rda, ul, isLimit }: RowContext, eaten: number): string {
    if (isLimit) return eaten > rda ? 'limit-over' : 'limit-under';
    if (ul > 0 && eaten > ul) return 'over-limit';
    return eaten > rda ? 'exceeded' : '';
}

export function singleRowHtml(ctx: RowContext, totals: AggregatedNutrients): string {
    const { category, name, meta, rda, ul, isLimit } = ctx;
    const unit = meta.unit ?? '';
    const [eaten, absorbed] = readNutrient(totals, category, name);
    const infoOnly = isInfoOnly(ctx);
    const amount = infoOnly || unit === 'level' ? formatIntake(name, eaten, unit) : formatAmount(eaten);

    const info = `
        <div class="nutrient-info" title="${intakeSummary(name, eaten, absorbed, unit)}">
            ${nameHtml(ctx)}
            <span class="nutrient-value">${amount} ${infoOnly ? '' : targetHtml(ctx)}</span>
        </div>
    `;
    if (infoOnly) return info;

    const percent = percentOf(eaten, rda);
    const width = isLimit && rda <= 0 && eaten > 0 ? 100 : Math.min(100, percent);
    const textClass = !isLimit && ul > 0 && eaten > ul ? 'over-limit-text' : '';

    return `
        ${info}
        <div class="rda-container">
            <div class="rda-bar-wrapper">
                <div class="rda-bar ${barClass(ctx, eaten)}" style="width: ${width}%;"></div>
            </div>
            <span class="percentage-label ${textClass}">${rda > 0 ? `${Math.round(percent)}%` : ''}</span>
        </div>
    `;
}

export function compareRowHtml(ctx: RowContext, sides: CompareSide[]): string {
    const { category, name, meta, rda } = ctx;
    const unit = meta.unit ?? '';
    const infoOnly = isInfoOnly(ctx);
    const values = sides.map(({ totals, color }) => {
        const [eaten, absorbed] = readNutrient(totals, category, name);
        return { eaten, absorbed, color };
    });

    const amounts = values
        .map(
            v =>
                `<span style="color: ${v.color};" title="${intakeSummary(name, v.eaten, v.absorbed, unit)}">${unit === 'level' ? formatIntake(name, v.eaten, unit) : formatAmount(v.eaten)}</span>`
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
                    <div class="rda-bar compare-bar" style="width: ${Math.min(100, percentOf(v.eaten, rda))}%; background-color: ${v.color};"></div>
                </div>
            `
        )
        .join('');

    const percentages = values
        .map(
            v =>
                `<span class="compare-pct" style="color: ${v.color};">${rda > 0 ? `${Math.round(percentOf(v.eaten, rda))}%` : ''}</span>`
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
