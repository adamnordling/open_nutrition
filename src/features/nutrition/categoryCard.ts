import type { CategoryKey } from '../../types/nutrient.ts';
import { CATEGORY_ICONS, CATEGORY_NAMES, SHORT_VIEW_DEPTH } from '../../config/categories.ts';
import { NUTRIENT_UNITS } from '../../config/nutrients.ts';
import { RDA_TARGETS, UL_TARGETS } from '../../config/targets.ts';
import { getCategoryProgress, type AggregatedNutrients } from '../../services/nutrition.ts';
import { ALL_CATEGORIES, state } from '../../state/store.ts';
import { renderNutrition } from '../../app/render.ts';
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
    const all = Object.entries(NUTRIENT_UNITS[category]);
    const depth = SHORT_VIEW_DEPTH[category] ?? 0;
    const short = all.filter(([, meta]) => !meta.isSubheader && (meta.indent ?? 0) <= depth);
    const total = all.filter(([, meta]) => !meta.isSubheader).length;
    const isDetailed = state.detailedCategories[category] ?? false;

    for (const [name, meta] of isDetailed ? all : short) {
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
        const key = `${category}_${name}`;

        row.className = `nutrient-row clickable-row ${meta.indent ? `indent-${meta.indent}` : ''}`;
        row.innerHTML = data.mode === 'single' ? singleRowHtml(ctx, data.totals) : compareRowHtml(ctx, data.sides);
        row.addEventListener('click', e => {
            if (e.target instanceof Element && e.target.closest('.rda-container')) return;
            e.stopPropagation();
            state.expandedNutrient = state.expandedNutrient === key ? null : key;
            renderNutrition();
        });
        content.appendChild(row);

        if (state.expandedNutrient === key) {
            const drawer = createDrawer(ctx, data);
            if (drawer) content.appendChild(drawer);
        }
    }

    if (short.length < total) {
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'detail-toggle';
        toggle.textContent = isDetailed ? 'Show less' : `Show all ${total}`;
        toggle.addEventListener('click', () => {
            state.detailedCategories[category] = !isDetailed;
            renderNutrition();
        });
        content.appendChild(toggle);
    }
}

export function createCategoryCard(category: CategoryKey, data: PanelData): HTMLDivElement {
    const isCollapsed = state.collapsedCategories[category];
    const isLimit = category === 'antinutrients' || category === 'biogenic_amines';
    const badge = progressBadge(category, data);

    const card = document.createElement('div');
    card.className = `nutrient-category ${isLimit ? 'limit-category' : ''} ${isCollapsed ? 'collapsed' : ''}`;

    card.dataset['category'] = category;

    const header = document.createElement('h3');
    header.innerHTML = `
        <span class="cat-title-left">
            ${CATEGORY_ICONS[category]}
            <span>${CATEGORY_NAMES[category]}</span>
            ${badge ? `<span class="cat-progress-badge">${badge}</span>` : ''}
        </span>
        <span class="toggle-icon">▼</span>
    `;

    const content = document.createElement('div');
    content.className = `category-content resizable-scroll-container ${isCollapsed ? 'hidden' : ''}`;
    if (!isCollapsed) appendNutrientRows(content, category, data, isLimit);

    card.append(header, createProgressBar(category, data, isLimit), content);
    card.addEventListener('click', e => {
        if (e.target instanceof Element && e.target.closest('.category-content')) return;
        state.collapsedCategories[category] = !isCollapsed;
        state.allCollapsed = ALL_CATEGORIES.every(c => state.collapsedCategories[c]);
        renderNutrition();
    });

    return card;
}
