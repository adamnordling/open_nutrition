import type { Palette } from '../../config/foodArt.ts';

export interface Ctx {
    p: Palette;
    /** Radial gradient for round bodies, and the tube gradient for cylinders, already in the SVG's defs. */
    body: string;
    tube: string;
}

export type ShapeFn = (c: Ctx) => string;

export const circ = (cx: number, cy: number, r: number, fill: string, extra = ''): string =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;

export const ell = (cx: number, cy: number, rx: number, ry: number, fill: string, rot = 0, extra = ''): string =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''} ${extra}/>`;

export const pth = (d: string, fill: string, extra = ''): string => `<path d="${d}" fill="${fill}" ${extra}/>`;

export const line = (d: string, stroke: string, width = 2, opacity = 1): string =>
    `<path d="${d}" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

export const gloss = (cx: number, cy: number, rx: number, ry: number, rot = -30): string =>
    ell(cx, cy, rx, ry, '#fff', rot, 'opacity=".38"');

/** A group drawn at another position and size. */
export const at = (x: number, y: number, scale: number, inner: string, rot = 0): string =>
    `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale}) translate(-50 -50)">${inner}</g>`;

type Item = (x: number, y: number, i: number, c: Ctx) => string;

const HEAP: [number, number][] = [
    [22, 54],
    [32, 52],
    [42, 50],
    [52, 49],
    [62, 50],
    [72, 52],
    [80, 54],
    [27, 60],
    [37, 58],
    [47, 57],
    [57, 57],
    [67, 58],
    [76, 60],
    [32, 46],
    [42, 43],
    [52, 42],
    [62, 43],
    [72, 46],
    [38, 38],
    [47, 35],
    [57, 35],
    [66, 38]
];

/** A white bowl heaped with small items: the basis for grains, beans, nuts and seeds. */
export const heapBowl =
    (item: Item): ShapeFn =>
    c =>
        HEAP.map(([x, y], i) => item(x, y, i, c)).join('') +
        pth('M10 56H90Q88 84 50 86Q12 84 10 56z', '#eef2f5') +
        pth('M10 56H90Q88 84 50 86Q12 84 10 56z', c.p.d, 'opacity=".1"') +
        `<rect x="10" y="53" width="80" height="6" rx="3" fill="#fff"/>`;

/** A loose pile on a small dish, for spices and powders. */
export const pile =
    (item: Item): ShapeFn =>
    c =>
        ell(50, 80, 40, 9, '#e9eef2') +
        ell(50, 77, 36, 7, '#fff') +
        HEAP.map(([x, y], i) => item(x, y + 20 - Math.abs(x - 50) * 0.25, i, c)).join('');
