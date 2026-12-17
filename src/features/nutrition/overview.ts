import type { CategoryKey } from '../../types/nutrient.ts';
import {
    CATEGORY_ICONS,
    CATEGORY_NAMES,
    ESSENTIAL_NUTRIENTS,
    LIMIT_CATEGORIES,
    PRIMARY_CATEGORIES,
    SECONDARY_CATEGORIES
} from '../../config/categories.ts';
import { RDA_TARGETS } from '../../config/targets.ts';
import type { AggregatedNutrients } from '../../services/nutrition.ts';
import { progressBadgeHtml, progressBarsHtml } from './categoryProgress.ts';
import { showView } from './categoryTabs.ts';
import type { PanelData } from './nutrientRow.ts';

const LOW_COUNT = 6;

interface LowNutrient {
    category: CategoryKey;
    name: string;
    percent: number;
}

/** Essential nutrients furthest below target, by amount eaten (targets already allow for absorption). */
function findLowest(totals: AggregatedNutrients): LowNutrient[] {
    return PRIMARY_CATEGORIES.flatMap(category =>
        (ESSENTIAL_NUTRIENTS[category] ?? []).map(name => {
            const rda = RDA_TARGETS[category][name] ?? 0;
            const percent = rda > 0 ? Math.round(((totals[category][name] ?? 0) / rda) * 100) : 100;
            return { category, name, percent };
        })
    )
        .filter(nutrient => nutrient.percent < 100)
        .sort((a, b) => a.percent - b.percent)
        .slice(0, LOW_COUNT);
}

function createLowList(totals: AggregatedNutrients): HTMLElement {
    const section = document.createElement('section');
    section.className = 'low-list';
    section.innerHTML = '<h3>Lowest right now <small>share of target eaten</small></h3>';

    for (const { category, name, percent } of findLowest(totals)) {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'low-item';
        item.innerHTML = `<span>${name}</span><strong>${percent}%</strong>`;
        item.addEventListener('click', () => {
            showView(category, name);
        });
        section.append(item);
    }

    return section;
}

function createTile(category: CategoryKey, data: PanelData): HTMLButtonElement {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = `category-tile ${LIMIT_CATEGORIES.has(category) ? 'limit-category' : ''}`;
    tile.innerHTML = `
        <span class="tile-head">
            ${CATEGORY_ICONS[category]}
            <span class="tile-name">${CATEGORY_NAMES[category]}</span>
            <span class="cat-progress-badge">${progressBadgeHtml(category, data)}</span>
        </span>
        ${progressBarsHtml(category, data)}
    `;
    tile.addEventListener('click', () => {
        showView(category);
    });
    return tile;
}

export function createOverview(data: PanelData): HTMLElement[] {
    const tiles = document.createElement('div');
    tiles.className = 'category-tiles';
    tiles.append(...[...PRIMARY_CATEGORIES, ...SECONDARY_CATEGORIES].map(category => createTile(category, data)));

    const hasFood = data.mode === 'single' && (data.totals.general['Calories'] ?? 0) > 0;
    return hasFood ? [createLowList(data.totals), tiles] : [tiles];
}
