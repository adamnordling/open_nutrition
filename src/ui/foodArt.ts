// Procedural 3D-style illustrations: every food is a shaded shape in its own colours, lit from the upper left,
// with a soft contact shadow. Shapes are shared by many foods; colours and form tell them apart.
import { FOOD_ART, PALETTES, type Palette } from '../config/foodArt.ts';
import { SUPPLEMENTS } from '../config/foodTags.ts';
import { ANIMAL } from './foodShapes/animal.ts';
import { PANTRY } from './foodShapes/pantry.ts';
import { PRODUCE } from './foodShapes/produce.ts';
import { type Ctx, type ShapeFn } from './foodShapes/shared.ts';

const SHAPES: Record<string, ShapeFn> = { ...PRODUCE, ...ANIMAL, ...PANTRY };

let counter = 0;

function defs(id: string, p: Palette): string {
    return (
        `<radialGradient id="b${id}" cx="34%" cy="28%" r="78%"><stop offset="0" stop-color="${p.l}"/><stop offset=".5" stop-color="${p.m}"/><stop offset="1" stop-color="${p.d}"/></radialGradient>` +
        `<linearGradient id="t${id}" x1="0" x2="1"><stop offset="0" stop-color="${p.d}"/><stop offset=".3" stop-color="${p.l}"/><stop offset=".55" stop-color="${p.m}"/><stop offset="1" stop-color="${p.d}"/></linearGradient>` +
        `<radialGradient id="s${id}"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`
    );
}

/** An inline SVG of the food. Illustrations are decorative, so they are hidden from screen readers. */
export function foodSvg(foodKey: string, size = 96): string {
    const art =
        FOOD_ART[foodKey] ??
        (SUPPLEMENTS.has(foodKey) ? { shape: 'capsule', palette: 'teal' } : { shape: 'rice', palette: 'tan' });
    const p = PALETTES[art.palette] ?? PALETTES['tan'] ?? { l: '#e8cfa5', m: '#c9a063', d: '#8a6532', a: '#5a3f1a' };
    const id = String(counter++);
    const ctx: Ctx = { p, body: `url(#b${id})`, tube: `url(#t${id})` };
    return (
        `<svg class="food-art" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">` +
        `<defs>${defs(id, p)}</defs><ellipse cx="50" cy="92" rx="34" ry="6" fill="url(#s${id})"/>${(SHAPES[art.shape] ?? PANTRY['rice'])?.(ctx) ?? ''}</svg>`
    );
}
