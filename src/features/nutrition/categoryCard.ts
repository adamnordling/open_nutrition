import type { CategoryKey } from '../../types/nutrient.ts';
import { ALWAYS_OPEN_GROUPS, CATEGORY_ICONS, CATEGORY_NAMES } from '../../config/categories.ts';
import { RDA_TARGETS, UL_TARGETS } from '../../config/targets.ts';
import { getCategoryProgress, type AggregatedNutrients } from '../../services/nutrition.ts';
import { state } from '../../state/store.ts';
import { renderNutrition } from '../../app/render.ts';
import { getVisibleNodes } from './nutrientTree.ts';
import { createAnalysisHtml, createComparisonHtml } from './analysisDrawer.ts';
import { compareRowHtml, intakeSummary, readNutrient, singleRowHtml, type CompareSide, type RowContext } from './nutrientRow.ts';

export type PanelData =
    { mode: 'single'; totals: AggregatedNutrients } | { mode: 'compare'; sides: [CompareSide, CompareSide] };

function progressBadge(category: CategoryKey, data: PanelData): string {
    if (data.mode === 'single') {
        const progress = getCategoryProgress(category, data.totals);
        return progress === null ? '' : `(${progress}%)`;
    }

    return data.sides
        .map(
            ({ totals, color }) =>
                `<span style="color: ${color}; font-size: 11px;">(${getCategoryProgress(category, totals) ?? 0}%)</span>`
        )
        .join(' <span style="font-size: 10px; color: #aaa;">vs</span> ');
}

function createProgressBar(category: CategoryKey, data: PanelData, isLimit: boolean): HTMLDivElement {
    const container = document.createElement('div');

    if (data.mode === 'single') {
        container.className = 'category-progress-bar';
        container.innerHTML = `<div class="category-progress-fill" style="width: ${getCategoryProgress(category, data.totals) ?? 100}%"></div>`;
        return container;
    }

    container.className = 'category-progress-bar compare-category-bar';
    container.innerHTML = data.sides
        .map(({ totals, color }) => {
            // Limit categories keep their warning color from the stylesheet
            const fill = isLimit ? '' : `background-color: ${color};`;
            return `
                <div class="category-progress-bar" style="margin: 0; height: 3px;">
                    <div class="category-progress-fill" style="width: ${getCategoryProgress(category, totals) ?? 0}%; ${fill}"></div>
                </div>
            `;
        })
        .join('');
    return container;
}

function createDrawer(ctx: RowContext, data: PanelData): Element | null {
    const nutrient = { name: ctx.name, rda: ctx.rda, ul: ctx.ul, unit: ctx.meta.unit ?? '' };
    const absorbed = (totals: AggregatedNutrients): number => readNutrient(totals, ctx.category, ctx.name)[1];

    const template = document.createElement('template');
    template.innerHTML =
        data.mode === 'single'
            ? createAnalysisHtml(
                  nutrient,
                  absorbed(data.totals),
                  intakeSummary(...readNutrient(data.totals, ctx.category, ctx.name), nutrient.unit)
              )
            : createComparisonHtml(
                  nutrient,
                  data.sides.map(({ label, color, totals }) => ({ label, color, value: absorbed(totals) }))
              );
    return template.content.firstElementChild;
}

function appendNutrientRows(content: HTMLElement, category: CategoryKey, data: PanelData, isLimit: boolean): void {
    const prefix = `${category}_`;
    const selected = state.expandedNutrient?.startsWith(prefix) ? state.expandedNutrient.slice(prefix.length) : null;
    // An opened group's analysis waits until its sub-rows are listed, so they appear right under the click
    let pending: { indent: number; drawer: Element } | null = null;

    for (const { name, meta, children } of getVisibleNodes(category, selected)) {
        if (pending && (meta.isSubheader || (meta.indent ?? 0) <= pending.indent)) {
            content.appendChild(pending.drawer);
            pending = null;
        }

        const row = document.createElement('div');

        if (meta.isSubheader) {
            row.className = 'nutrient-row subheader';
            row.innerHTML = `<span>${meta.label ?? ''}</span>`;
            content.appendChild(row);
            continue;
        }

        const ctx: RowContext = {
            category,
            name,
            meta,
            rda: RDA_TARGETS[category][name] ?? 0,
            ul: UL_TARGETS[category][name] ?? 0,
            isLimit
        };
        const key = `${prefix}${name}`;
        const isSelected = state.expandedNutrient === key;
        const isGroup = children > 0 && !ALWAYS_OPEN_GROUPS.has(name);

        row.className = `nutrient-row clickable-row ${meta.indent ? `indent-${meta.indent}` : ''}`;
        row.innerHTML = data.mode === 'single' ? singleRowHtml(ctx, data.totals) : compareRowHtml(ctx, data.sides);
        if (isGroup && !isSelected) {
            const count = document.createElement('span');
            count.className = 'sub-count';
            count.textContent = `+${children}`;
            row.querySelector('.nutrient-name')?.append(count);
        }
        row.addEventListener('click', e => {
            if (e.target instanceof Element && e.target.closest('.rda-container')) return;
            state.expandedNutrient = isSelected ? null : key;
            renderNutrition();
        });
        content.appendChild(row);

        const drawer = isSelected ? createDrawer(ctx, data) : null;
        if (drawer && isGroup) pending = { indent: meta.indent ?? 0, drawer };
        else if (drawer) content.appendChild(drawer);
    }

    if (pending) content.appendChild(pending.drawer);
}

export function createCategoryCard(category: CategoryKey, data: PanelData): HTMLDivElement {
    const isLimit = category === 'antinutrients' || category === 'biogenic_amines';
    const badge = progressBadge(category, data);

    const card = document.createElement('div');
    card.className = `nutrient-category ${isLimit ? 'limit-category' : ''}`;

    card.dataset['category'] = category;

    const header = document.createElement('h3');
    header.innerHTML = `
        <span class="cat-title-left">
            ${CATEGORY_ICONS[category]}
            <span>${CATEGORY_NAMES[category]}</span>
            ${badge ? `<span class="cat-progress-badge">${badge}</span>` : ''}
        </span>
    `;

    const content = document.createElement('div');
    content.className = 'category-content resizable-scroll-container';
    appendNutrientRows(content, category, data, isLimit);

    card.append(header, createProgressBar(category, data, isLimit), content);
    return card;
}
