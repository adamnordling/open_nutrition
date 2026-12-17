import type { AggregatedNutrients } from '../../services/nutrition.ts';
import { ALWAYS_OPEN_GROUPS } from '../../config/categories.ts';
import { RDA_TARGETS, UL_TARGETS } from '../../config/targets.ts';
import { state } from '../../state/store.ts';
import { renderNutrition } from '../../app/render.ts';
import { byId, setHidden } from '../../utils/dom.ts';
import { createAnalysisHtml, createComparisonHtml } from './analysisDrawer.ts';
import { createNutrientRow, intakeSummary, readNutrient, type PanelData } from './nutrientRow.ts';
import { getNodes, type NutrientNode } from './nutrientTree.ts';

const PANE_ID = 'nutrient-details';

/** What the pane currently shows, so a redraw of the same nutrient keeps its scroll position. */
let shown = '';

function createHeader(title: string, parent: string | undefined): HTMLElement {
    const header = document.createElement('header');
    header.innerHTML = `<h4></h4><button type="button" class="details-close" aria-label="Close">&times;</button>`;
    const heading = header.querySelector('h4');
    if (heading) heading.textContent = title;

    header.querySelector('.details-close')?.addEventListener('click', () => {
        state.selectedNutrient = null;
        renderNutrition();
    });

    if (parent && state.selectedNutrient) {
        const { category } = state.selectedNutrient;
        const back = document.createElement('button');
        back.type = 'button';
        back.className = 'details-back';
        back.textContent = `← ${parent}`;
        back.addEventListener('click', () => {
            state.selectedNutrient = { category, name: parent };
            renderNutrition();
        });
        header.prepend(back);
    }

    return header;
}

function createAnalysis(node: NutrientNode, data: PanelData): Element | null {
    const selected = state.selectedNutrient;
    if (!selected) return null;
    const { category, name } = selected;

    const nutrient = {
        name,
        rda: RDA_TARGETS[category][name] ?? 0,
        ul: UL_TARGETS[category][name] ?? 0,
        unit: node.meta.unit ?? ''
    };
    const absorbed = (totals: AggregatedNutrients): number => readNutrient(totals, category, name)[1];

    const template = document.createElement('template');
    template.innerHTML =
        data.mode === 'single'
            ? createAnalysisHtml(
                  nutrient,
                  absorbed(data.totals),
                  intakeSummary(...readNutrient(data.totals, category, name), nutrient.unit)
              )
            : createComparisonHtml(
                  nutrient,
                  data.sides.map(({ label, color, totals }) => ({ label, color, value: absorbed(totals) }))
              );
    return template.content.firstElementChild;
}

export function renderDetailsPane(data: PanelData): void {
    const pane = byId(PANE_ID);
    const selected = state.selectedNutrient;
    const nodes = selected ? getNodes(selected.category) : [];
    const node = nodes.find(n => n.name === selected?.name);
    setHidden(PANE_ID, !node);

    if (!pane || !selected || !node) {
        shown = '';
        return;
    }

    const parts: Element[] = [createHeader(selected.name, node.parents.at(-1))];

    const children = ALWAYS_OPEN_GROUPS.has(node.name) ? [] : nodes.filter(n => n.parents.includes(node.name));
    if (children.length > 0) {
        const list = document.createElement('div');
        list.className = 'details-children';
        list.append(...children.map(child => createNutrientRow(selected.category, child, data)));
        parts.push(list);
    }

    const analysis = createAnalysis(node, data);
    if (analysis) parts.push(analysis);
    pane.replaceChildren(...parts);

    const key = `${selected.category}_${selected.name}`;
    if (key !== shown) pane.scrollTop = 0;
    shown = key;
}
