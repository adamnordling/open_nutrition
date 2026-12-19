// Meat, offal, fish, shellfish and eggs.
import { circ, ell, gloss, line, pth, type Ctx, type ShapeFn } from './shared.ts';

const eye = (x: number, y: number): string => circ(x, y, 3.2, '#fff') + circ(x, y, 1.7, '#111');

const smallFish = (c: Ctx, x: number, y: number, s: number, rot: number): string =>
    `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">` +
    pth('M26 0L44-14V14z', c.p.d) +
    pth('M-30 0Q-12-20 18-10Q30-4 30 0Q30 4 18 10Q-12 20-30 0z', c.body) +
    line('M-20 2Q0 8 24 2', '#fff', 2, 0.5) +
    eye(-20, -3) +
    '</g>';

export const ANIMAL: Record<string, ShapeFn> = {
    steak: c =>
        pth('M10 54Q14 26 48 24Q84 22 92 50Q90 80 52 82Q16 84 10 54z', c.body) +
        pth('M20 54Q26 36 48 34Q72 32 80 50Q78 70 52 72Q26 74 20 54z', c.p.d, 'opacity=".25"') +
        line('M28 52Q44 44 66 52M30 62Q50 56 72 62', c.p.a, 2.5, 0.6) +
        ell(72, 38, 8, 5, c.p.a, -20, 'opacity=".7"') +
        gloss(34, 36, 14, 4, -10),
    chop: c =>
        pth('M14 62Q10 30 40 26Q66 22 80 38Q92 52 84 70Q70 86 44 82Q20 80 14 62z', c.body) +
        pth('M16 62Q12 40 30 34', 'none', `stroke="${c.p.a}" stroke-width="7" stroke-linecap="round" opacity=".85"`) +
        circ(70, 46, 8, '#f4e6cc') +
        gloss(40, 38, 14, 4, -10),
    drumstick: c =>
        pth('M20 40Q18 14 46 14Q76 14 74 40Q72 62 52 66L50 70Q40 66 28 62Q20 56 20 40z', c.body) +
        '<path d="M50 66L68 88" stroke="#f4e6cc" stroke-width="7" stroke-linecap="round"/><circle cx="72" cy="90" r="5" fill="#f4e6cc"/><circle cx="66" cy="92" r="4.5" fill="#f4e6cc"/>' +
        line('M30 30Q44 22 62 28', c.p.d, 1.5, 0.4) +
        gloss(36, 28, 10, 5),
    lambrib: c =>
        [28, 50, 72]
            .map(
                x =>
                    pth(`M${x - 9} 90V46Q${x - 9} 20 ${x} 20Q${x + 9} 20 ${x + 9} 46V90z`, '#f4e6cc') +
                    pth(`M${x - 9} 52V46Q${x - 9} 22 ${x} 22Q${x + 9} 22 ${x + 9} 46V52z`, c.body)
            )
            .join('') + gloss(24, 32, 4, 8, 0),
    salami: c =>
        [
            [36, 36],
            [66, 44],
            [46, 68]
        ]
            .map(
                ([x, y]) =>
                    circ(x ?? 0, y ?? 0, 22, c.p.m) +
                    circ(x ?? 0, y ?? 0, 18, c.body) +
                    [
                        [-7, -5],
                        [6, -8],
                        [8, 6],
                        [-6, 8],
                        [0, 0]
                    ]
                        .map(([dx, dy]) =>
                            circ((x ?? 0) + (dx ?? 0), (y ?? 0) + (dy ?? 0), 3.4, '#f6e7c1', 'opacity=".9"')
                        )
                        .join('')
            )
            .join(''),
    liver: c =>
        pth('M10 52Q12 26 44 26Q60 26 84 30Q94 50 80 72Q60 90 34 82Q12 76 10 52z', c.body) +
        line('M44 28Q48 56 40 80M62 30Q66 54 60 78', c.p.d, 2.5, 0.5) +
        gloss(30, 44, 12, 5, -15),
    heart: c =>
        pth('M50 90C14 62 8 32 28 22C40 16 48 24 50 30C52 24 60 16 72 22C92 32 86 62 50 90z', c.body) +
        line('M42 24Q38 12 30 8M58 24Q62 10 72 8', c.p.a, 5) +
        gloss(32, 40, 6, 12, -20),
    kidney: c =>
        pth('M20 40Q26 12 56 14Q86 18 86 44Q84 64 62 62Q48 62 52 72Q54 86 38 86Q14 80 20 40z', c.body) +
        gloss(40, 28, 12, 5, -15),
    tongue: c =>
        pth('M30 90Q16 54 28 22Q50 4 72 22Q84 54 70 90Q50 98 30 90z', c.body) +
        [32, 44, 56, 68].map(y => circ(50, y, 1.6, c.p.d, 'opacity=".45"')).join('') +
        line('M50 24V86', c.p.d, 1.5, 0.35) +
        gloss(38, 36, 6, 14, -10),
    brain: c =>
        circ(36, 50, 24, c.body) +
        circ(64, 50, 24, c.body) +
        line('M50 28V74M26 40Q40 34 44 44M26 60Q38 64 46 56M74 40Q60 34 56 44M74 60Q62 64 54 56', c.p.d, 2, 0.5) +
        gloss(32, 38, 8, 4),
    thymus: c =>
        [
            [34, 44, 17],
            [62, 46, 19],
            [48, 70, 17],
            [24, 66, 12]
        ]
            .map(
                ([x, y, r]) =>
                    circ(x ?? 0, y ?? 0, r ?? 0, c.body) + gloss((x ?? 0) - 5, (y ?? 0) - 6, (r ?? 0) / 3, (r ?? 0) / 5)
            )
            .join(''),
    pate: c =>
        pth('M14 46H86V82Q86 88 78 88H22Q14 88 14 82z', '#c9d1d8') +
        ell(50, 46, 36, 10, '#dde3e8') +
        ell(50, 46, 31, 7, c.body) +
        '<rect x="14" y="58" width="72" height="16" fill="#fffaf0" opacity=".9"/>' +
        line('M30 46Q50 52 70 46', '#fff', 2, 0.5),
    egg: c =>
        pth('M14 58Q10 34 36 30Q60 22 82 36Q92 52 80 70Q62 86 32 78Q16 72 14 58z', '#fff') +
        pth('M14 58Q10 34 36 30Q60 22 82 36Q92 52 80 70Q62 86 32 78Q16 72 14 58z', c.p.d, 'opacity=".12"') +
        circ(50, 54, 16, '#fbc02d') +
        gloss(44, 47, 6, 4),

    salmon: c =>
        pth('M8 56Q22 26 56 28Q90 30 94 54Q80 80 46 78Q18 76 8 56z', c.body) +
        [30, 44, 58, 72].map(x => line(`M${x} 38Q${x + 6} 54 ${x - 2} 70`, '#fff0e8', 3, 0.85)).join('') +
        gloss(36, 38, 16, 4, -10),
    codfillet: () =>
        pth('M8 54Q22 28 54 30Q88 32 94 52Q80 78 46 76Q18 74 8 54z', '#f6f4ee') +
        [26, 42, 58, 74].map(x => line(`M${x} 40Q${x + 4} 54 ${x - 2} 66`, '#e2ded0', 2.5, 0.9)).join('') +
        gloss(36, 40, 14, 4, -10),
    tunasteak: c =>
        pth('M12 52Q18 26 50 26Q82 26 88 52Q82 80 50 80Q18 80 12 52z', c.body) +
        circ(50, 53, 15, c.p.d, 'opacity=".35"') +
        circ(50, 53, 6, '#fff0f0', 'opacity=".45"') +
        gloss(36, 38, 12, 4, -10),
    swordsteak: c =>
        pth('M12 52Q18 26 50 26Q82 26 88 52Q82 80 50 80Q18 80 12 52z', c.body) +
        pth('M50 26L50 80', 'none', `stroke="${c.p.d}" stroke-width="2" opacity=".5"`) +
        circ(30, 54, 6, '#e7a3a3', 'opacity=".8"') +
        circ(70, 54, 6, '#e7a3a3', 'opacity=".8"') +
        gloss(36, 38, 12, 4, -10),
    fish: c =>
        pth('M78 50L96 32V68z', c.p.d) +
        pth('M10 50Q30 22 62 34Q80 42 80 50Q80 58 62 66Q30 78 10 50z', c.body) +
        line('M20 52Q44 60 74 52', '#fff', 3, 0.5) +
        eye(26, 46) +
        pth('M44 36L52 24 60 36z', c.p.d, 'opacity=".8"'),
    mackerel: c =>
        pth('M80 50L98 34V66z', c.p.d) +
        pth('M6 50Q24 28 60 34Q82 40 82 50Q82 60 60 66Q24 72 6 50z', c.body) +
        [28, 38, 48, 58, 68].map(x => line(`M${x} 38Q${x + 4} 44 ${x} 50`, '#1b3a4a', 3, 0.85)).join('') +
        line('M18 56Q44 66 74 56', '#fff', 3, 0.6) +
        eye(18, 46),
    sardines: c => smallFish(c, 38, 36, 0.9, -8) + smallFish(c, 60, 66, 0.9, 6),
    anchovy: c => smallFish(c, 40, 30, 0.7, -6) + smallFish(c, 56, 52, 0.7, 4) + smallFish(c, 42, 74, 0.7, -3),
    trout: c =>
        pth('M80 50L98 34V66z', c.p.d) +
        pth('M6 50Q24 26 60 32Q82 40 82 50Q82 60 60 68Q24 74 6 50z', c.body) +
        [
            [30, 42],
            [42, 38],
            [54, 40],
            [36, 54],
            [48, 56],
            [62, 52]
        ]
            .map(([x, y]) => circ(x ?? 0, y ?? 0, 2, '#4a2a2a', 'opacity=".7"'))
            .join('') +
        line('M18 54Q44 64 74 54', '#fff', 3, 0.5) +
        eye(18, 45),
    pike: c =>
        pth('M82 50L98 38V62z', c.p.d) +
        pth('M2 50Q8 42 22 40Q60 30 84 46Q84 54 60 62Q20 66 2 50z', c.body) +
        [26, 38, 50, 62].map(x => line(`M${x} 38V46`, c.p.d, 2.5, 0.5)).join('') +
        eye(14, 46) +
        line('M6 52Q18 58 28 54', '#fff', 2, 0.5),
    shrimp: c =>
        pth('M24 28Q70 12 82 46Q86 74 58 82Q44 84 38 72Q56 74 62 62Q66 42 44 38Q30 36 24 28z', c.body) +
        line('M52 40l8 14M60 52l4 14M44 38l6 10', c.p.d, 2.5, 0.5) +
        circ(28, 32, 2.5, '#111') +
        line('M22 28Q10 20 6 8M24 32Q8 30 2 22', c.p.d, 1.5),
    crab: c =>
        ell(50, 60, 32, 22, c.body) +
        circ(18, 38, 10, c.p.m) +
        circ(82, 38, 10, c.p.m) +
        line('M24 50L18 40M76 50L82 40', c.p.m, 5) +
        [
            [22, 62],
            [30, 74],
            [78, 62],
            [70, 74]
        ]
            .map(([x, y]) => line(`M${x} ${y}l${(x ?? 0) < 50 ? -10 : 10} 8`, c.p.d, 3))
            .join('') +
        circ(40, 44, 2.5, '#111') +
        circ(60, 44, 2.5, '#111') +
        gloss(38, 54, 12, 4, -10),
    squid: c =>
        pth('M50 6Q70 20 66 50Q60 62 50 62Q40 62 34 50Q30 20 50 6z', c.body) +
        pth(
            'M40 62L36 94M46 62L44 96M54 62L56 96M60 62L64 94',
            'none',
            `stroke="${c.p.d}" stroke-width="3.5" stroke-linecap="round"`
        ) +
        pth('M30 30L16 40 36 44zM70 30L84 40 64 44z', c.p.d) +
        circ(42, 48, 2.5, '#111') +
        circ(58, 48, 2.5, '#111'),
    mussel: c =>
        pth('M14 50Q30 20 66 28Q92 40 82 74Q60 90 30 80Q10 70 14 50z', c.body) +
        ['M30 68Q46 54 64 34', 'M24 60Q42 46 58 30', 'M38 74Q54 60 72 44']
            .map(d => line(d, c.p.l, 1.6, 0.55))
            .join('') +
        gloss(30, 44, 8, 4, -30),
    clam: c =>
        pth('M10 62Q10 26 50 22Q90 26 90 62Q50 82 10 62z', c.body) +
        [20, 32, 44, 56]
            .map(r =>
                line(`M${50 - r} ${64 - r * 0.15}Q50 ${46 - r * 0.5} ${50 + r} ${64 - r * 0.15}`, c.p.d, 1.5, 0.4)
            )
            .join('') +
        gloss(34, 38, 12, 4, -15),
    oystershell: c =>
        pth('M18 60Q6 30 34 16Q64 6 84 30Q96 56 70 78Q40 92 18 60z', c.body) +
        line('M26 56Q36 34 56 24M34 66Q50 42 74 38M44 76Q62 56 80 52', c.p.d, 1.8, 0.45) +
        gloss(34, 34, 12, 4, -30),
    scallop: c =>
        pth('M50 88L14 50Q8 18 50 12Q92 18 86 50z', c.body) +
        Array.from({ length: 6 }, (_, i) => line(`M50 88L${14 + i * 14.5} ${i % 2 ? 22 : 18}`, c.p.d, 1.8, 0.4)).join(
            ''
        ) +
        pth('M36 86H64L60 96H40z', c.p.d),
    roe: c =>
        pth('M12 52H88Q86 78 50 80Q14 78 12 52z', '#eef2f5') +
        Array.from({ length: 30 }, (_, i) =>
            circ(18 + (i % 8) * 9 + (Math.floor(i / 8) % 2) * 4, 36 + Math.floor(i / 8) * 7 + (i % 2), 5, c.body)
        ).join('') +
        pth('M10 54H90Q88 82 50 84Q12 82 10 54z', '#eef2f5') +
        gloss(36, 38, 6, 3),
    tin: c =>
        pth('M16 40H84V82Q84 90 76 90H24Q16 90 16 82z', '#c9d1d8') +
        ell(50, 40, 34, 9, '#e3e8ec') +
        ell(50, 40, 28, 6, c.body) +
        '<rect x="16" y="52" width="68" height="22" fill="#fff" opacity=".85"/>' +
        circ(50, 63, 6, c.p.m) +
        line('M24 46V84', '#fff', 3, 0.4)
};
