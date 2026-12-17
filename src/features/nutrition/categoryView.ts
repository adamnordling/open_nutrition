import type { CategoryKey } from '../../types/nutrient.ts';
import { ALWAYS_OPEN_GROUPS, CATEGORY_ICONS, CATEGORY_NAMES, LIMIT_CATEGORIES } from '../../config/categories.ts';
import { RDA_TARGETS, UL_TARGETS } from '../../config/targets.ts';
import type { AggregatedNutrients } from '../../services/nutrition.ts';
import { state } from '../../state/store.ts';
import { createAnalysisHtml, createComparisonHtml } from './analysisDrawer.ts';
import { progressBadgeHtml, progressBarsHtml } from './categoryProgress.ts';
import { createNutrientRow, intakeSummary, readNutrient, type PanelData } from './nutrientRow.ts';
import { getColumns, type NutrientNode } from './nutrientTree.ts';

/** The description, scale and sources that open under a clicked row. */
function createDrawer(category: CategoryKey, node: NutrientNode, data: PanelData): Element | null {
    const nutrient = {
        name: node.name,
        rda: RDA_TARGETS[category][node.name] ?? 0,
        ul: UL_TARGETS[category][node.name] ?? 0,
        unit: node.meta.unit ?? ''
    };
    const absorbed = (totals: AggregatedNutrients): number => readNutrient(totals, category, node.name)[1];

    const template = document.createElement('template');
    template.innerHTML =
        data.mode === 'single'
            ? createAnalysisHtml(
                  nutrient,
                  absorbed(data.totals),
                  intakeSummary(...readNutrient(data.totals, category, node.name), nutrient.unit)
              )
            : createComparisonHtml(
                  nutrient,
                  data.sides.map(({ label, color, totals }) => ({ label, color, value: absorbed(totals) }))
              );
    return template.content.firstElementChild;
}

function createColumn(category: CategoryKey, nodes: NutrientNode[], data: PanelData): HTMLDivElement {
    const column = document.createElement('div');
    const selected = state.selectedNutrient?.category === category ? state.selectedNutrient.name : null;
    // A group's description waits until its sub-rows are listed, so they appear right under the click
    let pending: { indent: number; drawer: Element } | null = null;

    for (const node of nodes) {
        if (pending && (node.meta.isSubheader || (node.meta.indent ?? 0) <= pending.indent)) {
            column.append(pending.drawer);
            pending = null;
        }

        column.append(createNutrientRow(category, node, data));
        if (node.name !== selected) continue;

        const drawer = createDrawer(category, node, data);
        if (!drawer) continue;
        if (node.children > 0 && !ALWAYS_OPEN_GROUPS.has(node.name)) {
            pending = { indent: node.meta.indent ?? 0, drawer };
        } else {
            column.append(drawer);
        }
    }

    if (pending) column.append(pending.drawer);
    return column;
}

/** One category filling the panel, in two columns. */
export function createCategoryView(category: CategoryKey, data: PanelData): HTMLElement {
    const view = document.createElement('section');
    view.className = `category-view ${LIMIT_CATEGORIES.has(category) ? 'limit-category' : ''}`;
    view.innerHTML = `
        <h3>
            ${CATEGORY_ICONS[category]}
            <span>${CATEGORY_NAMES[category]}</span>
            <span class="cat-progress-badge">${progressBadgeHtml(category, data)}</span>
        </h3>
        ${progressBarsHtml(category, data)}
    `;

    const selected = state.selectedNutrient?.category === category ? state.selectedNutrient.name : null;
    const list = document.createElement('div');
    list.className = 'nutrient-grid';
    list.append(...getColumns(category, selected).map(nodes => createColumn(category, nodes, data)));
    view.append(list);
    return view;
}
