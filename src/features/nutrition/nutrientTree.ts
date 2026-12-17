import type { CategoryKey, NutrientMeta } from '../../types/nutrient.ts';
import { ALWAYS_OPEN_GROUPS } from '../../config/categories.ts';
import { NUTRIENT_UNITS } from '../../config/nutrients.ts';

export interface NutrientNode {
    name: string;
    meta: NutrientMeta;
    /** Names of the rows this one is nested under, outermost first. */
    parents: string[];
    /** Number of rows nested under this one. */
    children: number;
}

/** Turns a category's flat, indented list into rows that know their parents. */
function buildNodes(category: CategoryKey): NutrientNode[] {
    const open: NutrientNode[] = [];

    return Object.entries(NUTRIENT_UNITS[category]).map(([name, meta]) => {
        const node: NutrientNode = { name, meta, parents: [], children: 0 };
        if (meta.isSubheader) return node;

        while (open.length > 0 && (open.at(-1)?.meta.indent ?? 0) >= (meta.indent ?? 0)) open.pop();
        node.parents = open.map(parent => parent.name);
        open.forEach(parent => {
            parent.children++;
        });
        open.push(node);
        return node;
    });
}

/** The rows to show: a nested row needs each parent to be always open, selected, or above the selection. */
export function getVisibleNodes(category: CategoryKey, selected: string | null): NutrientNode[] {
    const nodes = buildNodes(category);
    const active = nodes.find(node => node.name === selected);
    const opened = new Set(active ? [...active.parents, active.name] : []);

    return nodes.filter(node => node.parents.every(name => ALWAYS_OPEN_GROUPS.has(name) || opened.has(name)));
}
