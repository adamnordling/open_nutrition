// Procedural 3D-style illustrations: every food is a shaded shape in its own colours, lit from the upper left,
// with a soft contact shadow. Shapes are shared by many foods; colours and form tell them apart.
import { FOOD_ART, PALETTES, type Palette, type Shape } from '../config/foodArt.ts';
import { SUPPLEMENTS } from '../config/foodTags.ts';

let counter = 0;

interface Ctx {
    p: Palette;
    /** Radial body gradient and the horizontal "tube" gradient, already in <defs>. */
    body: string;
    tube: string;
}

const gloss = (cx: number, cy: number, rx: number, ry: number, rot = -30): string =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".38" transform="rotate(${rot} ${cx} ${cy})"/>`;

const SHAPES: Record<Shape, (c: Ctx) => string> = {
    sph: ({ p, body }) =>
        `<circle cx="50" cy="54" r="32" fill="${body}"/><path d="M50 24q4-12 20-12-2 12-20 12z" fill="${p.a}"/>${gloss(39, 40, 11, 7)}`,
    ber: ({ body }) =>
        [[34, 62, 15], [62, 62, 15], [48, 42, 15], [30, 38, 11], [68, 40, 11]]
            .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${body}"/>${gloss((x ?? 0) - 4, (y ?? 0) - 4, (r ?? 0) / 3, (r ?? 0) / 4.5)}`)
            .join(''),
    leaf: ({ p, tube }) =>
        `<path d="M50 90C16 72 14 32 50 8c36 24 34 64 0 82z" fill="${tube}"/><path d="M50 88V16" stroke="${p.d}" stroke-width="2" opacity=".6" fill="none"/>` +
        `<path d="M50 40l-14-10M50 54l-18-12M50 40l14-10M50 54l18-12" stroke="${p.d}" stroke-width="1.5" opacity=".45" fill="none"/>`,
    stalk: ({ tube }) =>
        [22, 38, 54, 70]
            .map(
                (x, i) =>
                    `<rect x="${x}" y="${14 + (i % 2) * 6}" width="13" height="${72 - (i % 2) * 6}" rx="6" fill="${tube}"/>`
            )
            .join(''),
    root: ({ p, tube }) =>
        `<path d="M34 28Q50 16 66 28L54 88Q50 94 46 88z" fill="${tube}"/><path d="M42 40h14M44 54h10M46 68h6" stroke="${p.d}" opacity=".35" stroke-width="2" fill="none"/>` +
        `<path d="M50 24q-12-8-16-20 12 4 16 20zM50 24q0-14 8-22 4 12-8 22zM50 24q12-6 20-4-6 10-20 4z" fill="${p.a}"/>`,
    flor: ({ body, tube }) =>
        `<rect x="42" y="56" width="16" height="32" rx="6" fill="${tube}" opacity=".9"/>` +
        [[30, 48, 16], [50, 36, 19], [70, 48, 16], [40, 58, 14], [62, 58, 14]]
            .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${body}"/>`)
            .join('') +
        gloss(44, 30, 10, 6),
    bread: ({ p, body }) =>
        `<path d="M10 62Q10 28 50 28Q90 28 90 62V76Q90 84 82 84H18Q10 84 10 76z" fill="${body}"/>` +
        `<path d="M32 40l8 16M50 36l8 18M68 40l8 16" stroke="${p.l}" stroke-width="4" stroke-linecap="round" opacity=".7" fill="none"/>` +
        gloss(34, 40, 14, 5, -15),
    fil: ({ p, body }) =>
        `<path d="M8 58Q20 26 54 28Q88 30 94 56Q82 82 46 80Q18 78 8 58z" fill="${body}"/>` +
        `<path d="M24 52Q44 40 70 50M26 64Q48 54 76 62" stroke="${p.a}" stroke-width="3" opacity=".55" fill="none" stroke-linecap="round"/>` +
        gloss(36, 40, 16, 5, -10),
    egg: ({ p }) =>
        `<path d="M14 58Q10 34 36 30Q60 22 82 36Q92 52 80 70Q62 86 32 78Q16 72 14 58z" fill="#fff"/>` +
        `<path d="M14 58Q10 34 36 30Q60 22 82 36Q92 52 80 70Q62 86 32 78Q16 72 14 58z" fill="${p.d}" opacity=".12"/>` +
        `<circle cx="50" cy="54" r="16" fill="${PALETTES['yellow']?.m ?? '#fbc02d'}"/>` +
        gloss(44, 47, 6, 4),
    wedge: ({ p }) =>
        `<path d="M18 52L58 34 86 46 46 64z" fill="${p.l}"/><path d="M18 52L46 64V86L18 72z" fill="${p.m}"/><path d="M46 64L86 46V68L46 86z" fill="${p.d}"/>` +
        `<circle cx="64" cy="48" r="3" fill="${p.d}" opacity=".45"/><circle cx="36" cy="58" r="3" fill="${p.d}" opacity=".35"/><circle cx="62" cy="68" r="3" fill="${p.l}" opacity=".5"/>`,
    bowl: ({ p, body }) =>
        [[24, 50], [36, 44], [48, 40], [60, 44], [72, 50], [30, 56], [44, 52], [58, 54], [66, 58], [38, 60]]
            .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="${body}" transform="rotate(${((x ?? 0) * 7) % 60 - 30} ${x} ${y})"/>`)
            .join('') +
        `<path d="M10 56H90Q88 84 50 86Q12 84 10 56z" fill="#e9eef2"/><path d="M10 56H90Q88 84 50 86Q12 84 10 56z" fill="${p.d}" opacity=".12"/>` +
        `<rect x="10" y="53" width="80" height="6" rx="3" fill="#fff"/>`,
    bot: ({ p, tube }) =>
        `<path d="M42 10h16v14q12 6 12 20v38q0 8-8 8H38q-8 0-8-8V44q0-14 12-20z" fill="${tube}"/>` +
        `<rect x="40" y="6" width="20" height="9" rx="3" fill="${p.a}"/><rect x="32" y="50" width="36" height="24" rx="3" fill="#fffaf0" opacity=".9"/>` +
        `<path d="M36 28v50" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>`,
    glass: ({ p, tube }) =>
        `<path d="M24 18H76L70 86Q70 92 62 92H38Q30 92 30 86z" fill="#dcebf5" opacity=".55"/>` +
        `<path d="M27 38H73L70 86Q70 92 62 92H38Q30 92 30 86z" fill="${tube}"/><ellipse cx="50" cy="38" rx="23" ry="4" fill="${p.l}"/>` +
        `<path d="M32 24L36 84" stroke="#fff" stroke-width="3.5" opacity=".5" stroke-linecap="round"/>`,
    jar: ({ p, tube }) =>
        `<rect x="22" y="26" width="56" height="62" rx="12" fill="${tube}"/><rect x="26" y="10" width="48" height="18" rx="5" fill="${p.a}"/>` +
        `<rect x="30" y="46" width="40" height="26" rx="4" fill="#fffaf0" opacity=".9"/><path d="M30 34v46" stroke="#fff" stroke-width="3.5" opacity=".4" stroke-linecap="round"/>`,
    mush: ({ p, body }) =>
        `<path d="M38 52H62L66 86Q50 92 34 86z" fill="#f3ead8"/><path d="M38 52H62L66 86Q50 92 34 86z" fill="${p.d}" opacity=".1"/>` +
        `<path d="M10 54Q10 14 50 14Q90 14 90 54z" fill="${body}"/><path d="M10 54H90" stroke="${p.d}" stroke-width="3"/>` +
        gloss(34, 30, 14, 6, -20),
    pill: ({ p }) =>
        `<g transform="rotate(-35 50 50)"><rect x="12" y="36" width="76" height="28" rx="14" fill="${p.m}"/><rect x="50" y="36" width="38" height="28" rx="14" fill="#fffdf6"/>` +
        `<rect x="50" y="36" width="12" height="28" fill="#fffdf6"/><rect x="12" y="36" width="42" height="28" rx="14" fill="${p.m}"/><rect x="44" y="36" width="12" height="28" fill="${p.m}"/>` +
        `<rect x="18" y="40" width="64" height="8" rx="4" fill="#fff" opacity=".4"/></g>` +
        `<circle cx="76" cy="80" r="8" fill="${p.l}"/><circle cx="73" cy="77" r="2.5" fill="#fff" opacity=".6"/>`,
    mound: ({ p, body }) =>
        `<path d="M10 84Q24 38 50 32Q76 38 90 84z" fill="${body}"/>` +
        [[40, 62], [54, 54], [62, 70], [34, 74], [50, 72], [70, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${p.l}" opacity=".8"/>`).join(''),
    bar: ({ p }) =>
        [0, 1, 2]
            .map(i => [0, 1].map(j => `<rect x="${14 + i * 24}" y="${28 + j * 26}" width="22" height="24" rx="4" fill="${p.m}"/><rect x="${14 + i * 24}" y="${28 + j * 26}" width="22" height="7" rx="3" fill="${p.l}" opacity=".7"/>`).join(''))
            .join(''),
    cup: ({ p, tube }) =>
        `<path d="M22 36H70V68Q70 88 52 88H40Q22 88 22 68z" fill="#f4f6f8"/><path d="M22 36H70V68Q70 88 52 88H40Q22 88 22 68z" fill="${p.d}" opacity=".08"/>` +
        `<ellipse cx="46" cy="36" rx="24" ry="5" fill="${tube}"/><path d="M70 44h6q10 0 10 12t-14 12" stroke="#f4f6f8" stroke-width="5" fill="none"/>` +
        `<path d="M36 28q-6-8 0-14M48 28q-6-8 0-14M60 28q-6-8 0-14" stroke="#b0bec5" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    fish: ({ p, body }) =>
        `<path d="M78 50L96 32V68z" fill="${p.d}"/><path d="M10 50Q30 22 62 34Q80 42 80 50Q80 58 62 66Q30 78 10 50z" fill="${body}"/>` +
        `<path d="M20 52Q44 60 74 52" stroke="#fff" opacity=".5" stroke-width="3" fill="none"/><circle cx="26" cy="46" r="3.5" fill="#fff"/><circle cx="26" cy="46" r="1.8" fill="#111"/>`,
    shrimp: ({ p, body }) =>
        `<path d="M24 28Q70 12 82 46Q86 74 58 82Q44 84 38 72Q56 74 62 62Q66 42 44 38Q30 36 24 28z" fill="${body}"/>` +
        `<path d="M52 40l8 14M60 52l4 14M44 38l6 10" stroke="${p.d}" stroke-width="2.5" opacity=".5" fill="none"/><circle cx="28" cy="32" r="2.5" fill="#111"/>`,
    shell: ({ p, body }) =>
        `<path d="M10 76Q10 26 50 20Q90 26 90 76Q50 90 10 76z" fill="${body}"/>` +
        `<path d="M50 84V26M34 80L26 34M66 80L74 34M20 74L14 46M80 74L86 46" stroke="${p.d}" stroke-width="2.5" opacity=".5" fill="none"/>` +
        gloss(36, 38, 12, 5, -25),
    pot: ({ p, body }) =>
        `<path d="M14 56Q14 28 46 28Q86 28 88 58Q86 80 52 80Q16 80 14 56z" fill="${body}"/>` +
        `<circle cx="36" cy="50" r="2" fill="${p.d}" opacity=".5"/><circle cx="62" cy="62" r="2" fill="${p.d}" opacity=".5"/>` +
        gloss(34, 40, 12, 5, -20),
    ban: ({ p, body }) =>
        `<path d="M12 34Q18 80 76 74Q90 72 94 58Q80 74 46 62Q22 54 20 30z" fill="${body}"/><path d="M12 34l8-6 2 8z" fill="${p.a}"/><circle cx="92" cy="60" r="3" fill="${p.a}"/>` +
        `<path d="M24 44Q40 66 74 66" stroke="#fff" opacity=".4" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    pear: ({ p, body }) =>
        `<path d="M50 20Q62 20 62 34Q62 42 72 54Q86 72 68 86Q50 94 32 86Q14 72 28 54Q38 42 38 34Q38 20 50 20z" fill="${body}"/>` +
        `<path d="M50 20q2-8 8-12" stroke="${p.a}" stroke-width="3" fill="none" stroke-linecap="round"/>` + gloss(38, 62, 7, 12, -15),
    lem: ({ p, body }) =>
        `<path d="M6 54Q8 26 50 26Q92 26 94 54Q92 82 50 82Q8 82 6 54z" fill="${body}"/><circle cx="6" cy="54" r="5" fill="${p.m}"/><circle cx="94" cy="54" r="5" fill="${p.m}"/>` +
        gloss(36, 42, 14, 6, -15),
    cyl: ({ tube }) =>
        `<g transform="rotate(-25 50 50)"><rect x="8" y="34" width="84" height="32" rx="16" fill="${tube}"/></g>`,
    corn: ({ p, body }) =>
        `<ellipse cx="50" cy="50" rx="19" ry="38" fill="${body}"/>` +
        [28, 40, 52, 64, 76].map(y => `<path d="M33 ${y}H67" stroke="${p.d}" stroke-width="1.5" opacity=".4"/>`).join('') +
        [42, 50, 58].map(x => `<path d="M${x} 16V84" stroke="${p.d}" stroke-width="1.5" opacity=".4"/>`).join('') +
        `<path d="M34 94Q18 60 30 28Q38 54 50 90zM66 94Q82 60 70 28Q62 54 50 90z" fill="#5a9a32" opacity=".95"/>`,
    pump: ({ p, body }) =>
        `<ellipse cx="50" cy="56" rx="38" ry="30" fill="${body}"/><path d="M30 28Q22 56 30 84M50 26V86M70 28Q78 56 70 84" stroke="${p.d}" stroke-width="3" opacity=".35" fill="none"/>` +
        `<rect x="45" y="16" width="10" height="12" rx="3" fill="${p.a}"/>`,
    bulb: ({ p, body }) =>
        `<path d="M50 14Q56 30 78 46Q92 66 70 82Q50 92 30 82Q8 66 22 46Q44 30 50 14z" fill="${body}"/>` +
        `<path d="M50 24Q38 56 40 86M50 24Q62 56 60 86" stroke="${p.d}" stroke-width="2" opacity=".35" fill="none"/>` + gloss(36, 56, 6, 14, -12),
    pep: ({ p, body }) =>
        `<path d="M30 34Q50 24 70 34Q88 50 78 74Q70 90 56 80Q50 86 44 80Q30 90 22 74Q12 50 30 34z" fill="${body}"/>` +
        `<path d="M46 32q4-14 10-18" stroke="${p.a}" stroke-width="5" fill="none" stroke-linecap="round"/>` + gloss(34, 46, 6, 12, -15)
};

function defs(id: string, p: Palette): string {
    return (
        `<radialGradient id="b${id}" cx="34%" cy="28%" r="78%"><stop offset="0" stop-color="${p.l}"/><stop offset=".5" stop-color="${p.m}"/><stop offset="1" stop-color="${p.d}"/></radialGradient>` +
        `<linearGradient id="t${id}" x1="0" x2="1"><stop offset="0" stop-color="${p.d}"/><stop offset=".3" stop-color="${p.l}"/><stop offset=".55" stop-color="${p.m}"/><stop offset="1" stop-color="${p.d}"/></linearGradient>` +
        `<radialGradient id="s${id}"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`
    );
}

/** An inline SVG of the food. Illustrations are decorative, so they are hidden from screen readers. */
export function foodSvg(foodKey: string, size = 96): string {
    const art = FOOD_ART[foodKey] ?? (SUPPLEMENTS.has(foodKey) ? { shape: 'pill' as Shape, palette: 'teal' } : { shape: 'bowl' as Shape, palette: 'tan' });
    const p = PALETTES[art.palette] ?? PALETTES['tan'] ?? { l: '#e8cfa5', m: '#c9a063', d: '#8a6532', a: '#5a3f1a' };
    const id = String(counter++);
    const ctx: Ctx = { p, body: `url(#b${id})`, tube: `url(#t${id})` };
    return (
        `<svg class="food-art" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">` +
        `<defs>${defs(id, p)}</defs><ellipse cx="50" cy="92" rx="34" ry="6" fill="url(#s${id})"/>${SHAPES[art.shape](ctx)}</svg>`
    );
}
