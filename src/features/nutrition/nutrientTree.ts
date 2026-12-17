import type { CategoryKey, NutrientMeta } from '../../types/nutrient.ts';
import { ALWAYS_OPEN_GROUPS, IMPORTANCE_ORDER } from '../../config/categories.ts';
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
function getNodes(category: CategoryKey): NutrientNode[] {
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

/** Sorts top-level groups by importance. Sub-rows travel with their parent. */
function sortByImportance(category: CategoryKey, nodes: NutrientNode[]): NutrientNode[] {
    const order = IMPORTANCE_ORDER[category];
    if (!order) return nodes;

    const rank = (node: NutrientNode): number => {
        const index = order.indexOf(node.parents[0] ?? node.name);
        return index < 0 ? order.length : index;
    };
    // The sort is stable, so sub-rows keep their order within a group
    return [...nodes].sort((a, b) => rank(a) - rank(b));
}

/** Rows to show, split into two columns that are read top to bottom, left one first. */
export function getColumns(category: CategoryKey, selected: string | null): [NutrientNode[], NutrientNode[]] {
    const nodes = sortByImportance(category, getNodes(category));
    const active = nodes.find(node => node.name === selected);
    const opened = new Set(active ? [...active.parents, active.name] : []);
    const isOpen = (name: string): boolean => ALWAYS_OPEN_GROUPS.has(name);

    // The split is made on the closed list, so opening a row never moves others to the other column
    const closed = nodes.filter(node => node.parents.every(isOpen)).map(node => node.name);
    const left = new Set(closed.slice(0, Math.ceil(closed.length / 2)));
    const visible = nodes.filter(node => node.parents.every(name => isOpen(name) || opened.has(name)));
    const inLeft = (node: NutrientNode): boolean => {
        const anchor = [node.name, ...[...node.parents].reverse()].find(name => closed.includes(name));
        return anchor !== undefined && left.has(anchor);
    };

    return [visible.filter(inLeft), visible.filter(node => !inLeft(node))];
}
