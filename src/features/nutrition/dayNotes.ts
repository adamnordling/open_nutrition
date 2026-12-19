// Warnings and gaps for what is logged, shown beside the overview.
import type { CategoryKey } from '../../types/nutrient.ts';
import { CATEGORY_ORDER, ESSENTIAL_NUTRIENTS, LIMIT_NUTRIENTS } from '../../config/categories.ts';
import { NUTRIENT_GUIDES, parseSources } from '../../config/guides/index.ts';
import { HARD_TO_GET } from '../../config/nutrientGuides.ts';
import { NUTRIENT_UNITS } from '../../config/nutrients.ts';
import { RDA_TARGETS, REFERENCE_TARGETS, UL_TARGETS } from '../../config/targets.ts';
import { countedAmount, type AggregatedNutrients } from '../../services/nutrition.ts';
import type { DietItem } from '../../types/state.ts';
import { loadPreferences } from '../../services/preferences.ts';
import { preferenceNotes } from '../../services/preferenceNotes.ts';
import { formatIntake } from './amount.ts';

/** Share of the target under which a nutrient counts as missing. */
const LOW_SHARE = 0.5;
const MAX_GAPS = 6;

interface Note {
    title: string;
    text: string;
}

function findExcesses(totals: AggregatedNutrients): Note[] {
    return CATEGORY_ORDER.flatMap(category =>
        Object.entries(NUTRIENT_UNITS[category]).flatMap(([name, meta]) => {
            const official = RDA_TARGETS[category][name];
            const isLimit = LIMIT_NUTRIENTS.has(name);
            const max = isLimit ? (official ?? REFERENCE_TARGETS[category][name]) : UL_TARGETS[category][name];
            const value = totals[category][name] ?? 0;
            if (max === undefined || value <= max) return [];

            const unit = meta.unit ?? '';
            const level = official === undefined ? 'an unofficial level' : isLimit ? 'the maximum' : 'the upper limit';
            const limit = unit === 'level' ? '' : ` of ${max} ${unit}`;
            return [{ title: `High in ${name}`, text: `${formatIntake(name, value, unit)}, over ${level}${limit}.` }];
        })
    );
}

function findGaps(totals: AggregatedNutrients): Note[] {
    const candidates: [CategoryKey, string][] = [
        ...(['vitamins', 'minerals'] as const).flatMap(category =>
            (ESSENTIAL_NUTRIENTS[category] ?? []).map((name): [CategoryKey, string] => [category, name])
        ),
        ['lipids', 'EPA'],
        ['lipids', 'DHA']
    ];

    return (
        candidates
            .map(([category, name]) => {
                const target = RDA_TARGETS[category][name] ?? 0;
                const share = target > 0 ? countedAmount(totals, category, name) / target : 1;
                return { name, share };
            })
            .filter(gap => gap.share < LOW_SHARE)
            // The hard ones first, since those are the ones worth acting on
            .sort((a, b) => Number(b.name in HARD_TO_GET) - Number(a.name in HARD_TO_GET) || a.share - b.share)
            .slice(0, MAX_GAPS)
            .map(({ name, share }) => {
                const sources = parseSources(NUTRIENT_GUIDES[name]?.sources)
                    .slice(0, 4)
                    .map(source => source.food)
                    .join(', ');
                return {
                    title: `Missing ${name} (${Math.round(share * 100)}%)`,
                    text: HARD_TO_GET[name] ?? (sources ? `Good sources: ${sources}` : '')
                };
            })
    );
}

function section(title: string, kind: string, notes: Note[]): string {
    if (notes.length === 0) return '';

    const items = notes.map(
        note => `<li class="day-note ${kind}"><strong>${note.title}</strong><p>${note.text}</p></li>`
    );
    return `<h4>${title}</h4><ul class="day-notes">${items.join('')}</ul>`;
}

/** Config text needs no escaping, and preference notes escape the food names they quote. */
export function dayNotesHtml(totals: AggregatedNutrients, items: DietItem[]): string {
    const { preferences, saved } = loadPreferences();
    const mine = saved ? preferenceNotes(preferences, items, totals) : [];
    const pick = (kind: string): Note[] => mine.filter(n => n.kind === kind);
    const hint = saved
        ? ''
        : '<p class="pane-hint">Set your preferences to get warnings and tips for your situation.</p>';

    return (
        section('Conflicts with your preferences', 'is-warning', pick('conflict')) +
        section('Warnings for you', 'is-warning', pick('warning')) +
        section('Warnings', 'is-warning', findExcesses(totals)) +
        section('Tips for you', 'is-gap', pick('tip')) +
        section('Gaps', 'is-gap', findGaps(totals)) +
        hint
    );
}
