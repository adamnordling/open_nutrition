// Fruit, vegetables, mushrooms and herbs: one drawing per kind, tinted by the food's palette.
import { circ, ell, gloss, line, pth, at, type Ctx, type ShapeFn } from './shared.ts';

const leaf = (x: number, y: number, rot: number, fill: string, s = 1): string =>
    pth('M0 0Q10-14 24-6Q12 8 0 0z', fill, `transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"`);

const berryCluster = (c: Ctx, rows: [number, number, number][]): string =>
    rows.map(([x, y, r]) => circ(x, y, r, c.body) + gloss(x - r / 3, y - r / 3, r / 3, r / 5)).join('');

const cabbageHead = (c: Ctx): string =>
    circ(50, 54, 34, c.body) +
    line('M18 58Q30 28 50 32Q72 28 82 58', c.p.l, 2.5, 0.8) +
    line('M24 74Q50 40 76 74', c.p.l, 2.5, 0.7) +
    line('M50 88V34M50 72Q36 58 30 42M50 72Q64 58 70 42M50 60Q40 50 38 40M50 60Q60 50 62 40', c.p.d, 1.6, 0.45) +
    gloss(38, 38, 12, 6);

export const PRODUCE: Record<string, ShapeFn> = {
    apple: c =>
        pth('M50 30C30 20 10 38 14 60C18 80 36 90 50 84C64 90 82 80 86 60C90 38 70 20 50 30z', c.body) +
        line('M50 30Q50 18 56 10', '#5a3a1a', 3) +
        leaf(52, 22, -20, c.p.a) +
        gloss(32, 46, 8, 14, -20),
    orange: c =>
        circ(50, 54, 33, c.body) +
        [
            [34, 44],
            [52, 36],
            [66, 48],
            [40, 62],
            [58, 64],
            [48, 50],
            [70, 66],
            [32, 56]
        ]
            .map(([x, y]) => circ(x ?? 0, y ?? 0, 1.4, c.p.d, 'opacity=".4"'))
            .join('') +
        circ(50, 22, 4, c.p.a) +
        leaf(52, 22, -15, c.p.a) +
        gloss(38, 40, 11, 7),
    tomato: c =>
        ell(50, 56, 36, 31, c.body) +
        pth('M50 28L56 38 68 34 62 44 74 50 60 50 56 60 50 52 44 60 40 50 26 50 38 44 32 34 44 38z', c.p.a) +
        gloss(36, 46, 10, 6),
    peach: c =>
        circ(50, 56, 33, c.body) +
        line('M50 26Q38 56 50 86', c.p.d, 2.5, 0.5) +
        leaf(54, 26, -10, c.p.a) +
        gloss(36, 44, 9, 12, -20),
    plum: c =>
        ell(50, 56, 30, 33, c.body) +
        line('M50 24Q44 56 50 88', c.p.d, 2, 0.5) +
        ell(38, 44, 10, 18, '#fff', -15, 'opacity=".22"') +
        line('M50 24Q52 14 58 10', '#5a3a1a', 3),
    cherry: c =>
        line('M30 60Q38 26 56 8M66 60Q60 26 56 8', c.p.a, 3) +
        circ(30, 68, 18, c.body) +
        circ(66, 68, 18, c.body) +
        gloss(24, 60, 5, 3) +
        gloss(60, 60, 5, 3),
    strawberry: c =>
        pth('M50 90C18 68 10 42 22 32C34 24 44 30 50 34C56 30 66 24 78 32C90 42 82 68 50 90z', c.body) +
        [
            [36, 44],
            [50, 42],
            [64, 44],
            [30, 56],
            [44, 56],
            [58, 56],
            [70, 56],
            [38, 68],
            [52, 68],
            [62, 68],
            [48, 80]
        ]
            .map(([x, y]) => ell(x ?? 0, y ?? 0, 1.6, 2.4, '#ffe9a8'))
            .join('') +
        pth('M50 36L38 26 30 34 40 38 34 46 46 42 50 50 54 42 66 46 60 38 70 34 62 26z', c.p.a) +
        gloss(32, 46, 6, 10, -20),
    watermelon: c =>
        pth('M8 34A42 42 0 0 0 92 34z', '#2f8f3a') +
        pth('M14 34A36 36 0 0 0 86 34z', '#e9f7e4') +
        pth('M19 34A31 31 0 0 0 81 34z', c.body) +
        [
            [36, 48],
            [50, 56],
            [64, 48],
            [44, 42],
            [58, 42]
        ]
            .map(([x, y]) => ell(x ?? 0, y ?? 0, 2, 3.4, '#1a1a1a', 20))
            .join('') +
        pth('M8 34H92', 'none', `stroke="${c.p.d}" stroke-width="1" opacity=".4"`),
    kiwi: c =>
        circ(50, 54, 36, '#8a6a3a') +
        circ(50, 54, 32, c.body) +
        circ(50, 54, 11, '#f4f8e4') +
        Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2;
            return ell(50 + Math.cos(a) * 19, 54 + Math.sin(a) * 19, 1.5, 3, '#1a1a1a', (a * 180) / Math.PI + 90);
        }).join('') +
        gloss(38, 38, 8, 4),
    lemon: c =>
        pth('M6 54Q8 26 50 26Q92 26 94 54Q92 82 50 82Q8 82 6 54z', c.body) +
        circ(6, 54, 5, c.p.m) +
        circ(94, 54, 5, c.p.m) +
        [
            [30, 46],
            [48, 38],
            [66, 46],
            [40, 62],
            [60, 64]
        ]
            .map(([x, y]) => circ(x ?? 0, y ?? 0, 1.3, c.p.d, 'opacity=".35"'))
            .join('') +
        gloss(36, 42, 14, 6, -15),
    citrus: c =>
        circ(50, 54, 38, c.p.d) +
        circ(50, 54, 34, '#fffaf0') +
        circ(50, 54, 31, c.body) +
        Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return line(`M50 54L${50 + Math.cos(a) * 31} ${54 + Math.sin(a) * 31}`, '#fff', 2, 0.8);
        }).join('') +
        circ(50, 54, 4, '#fffaf0'),
    pomegranate: c =>
        circ(50, 56, 33, c.body) +
        pth('M36 26L42 14 50 24 58 14 64 26 58 30 50 26 42 30z', c.p.d) +
        line('M30 50Q50 74 72 48', c.p.d, 1.5, 0.35) +
        gloss(36, 44, 9, 14, -20),
    coconut: c =>
        circ(50, 56, 34, c.body) +
        [
            [40, 44],
            [58, 44],
            [49, 58]
        ]
            .map(([x, y]) => circ(x ?? 0, y ?? 0, 3.5, '#2a1a0c'))
            .join('') +
        [
            [28, 36],
            [70, 40],
            [34, 72],
            [66, 74],
            [24, 56],
            [78, 58]
        ]
            .map(([x, y]) => line(`M${x} ${y}l6 4`, c.p.d, 1.5, 0.6))
            .join('') +
        gloss(36, 38, 9, 5),
    melon: c =>
        circ(50, 54, 34, c.body) +
        [
            'M24 34Q50 56 76 34',
            'M18 54Q50 76 82 54',
            'M24 74Q50 56 76 74',
            'M36 24Q28 54 36 84',
            'M50 20V88',
            'M64 24Q72 54 64 84'
        ]
            .map(d => line(d, c.p.l, 1.6, 0.8))
            .join('') +
        circ(50, 20, 3.5, c.p.a) +
        gloss(38, 38, 10, 6),
    honeydew: c =>
        circ(50, 54, 34, c.body) +
        circ(50, 20, 3.5, c.p.a) +
        ell(40, 40, 14, 9, '#fff', -25, 'opacity=".3"') +
        line('M30 80Q50 90 74 78', c.p.d, 2, 0.3),
    banana: c =>
        pth('M12 34Q18 82 78 76Q92 72 95 58Q80 74 46 62Q22 54 20 30z', c.body) +
        pth('M12 34l8-6 2 8z', c.p.a) +
        circ(93, 60, 3, c.p.a) +
        line('M24 44Q40 66 74 66', '#fff', 3, 0.4),
    pear: c =>
        pth('M50 20Q62 20 62 34Q62 42 72 54Q86 72 68 86Q50 94 32 86Q14 72 28 54Q38 42 38 34Q38 20 50 20z', c.body) +
        line('M50 20Q52 10 58 6', c.p.a, 3) +
        gloss(38, 62, 7, 12, -15),
    mango: c =>
        pth('M20 50C20 22 60 14 80 34C96 52 84 82 52 84C30 84 20 70 20 50z', c.body) +
        ell(66, 44, 16, 22, '#e53935', 30, 'opacity=".35"') +
        circ(34, 30, 3, c.p.a) +
        gloss(38, 54, 6, 14, 20),
    papaya: c =>
        pth('M50 8C78 18 92 52 80 80C70 94 30 94 20 80C8 52 22 18 50 8z', c.p.m) +
        pth('M50 22C68 30 78 54 70 74C62 84 38 84 30 74C22 54 32 30 50 22z', c.body) +
        Array.from({ length: 9 }, (_, i) => circ(42 + (i % 3) * 8, 44 + Math.floor(i / 3) * 9, 2.6, '#1a1a1a')).join(
            ''
        ),
    pineapple: c =>
        ell(50, 62, 26, 32, c.body) +
        [-3, -2, -1, 0, 1, 2]
            .map(
                i =>
                    line(`M${30 + i * 8} 34L${70 + i * 8} 92`, c.p.d, 1.4, 0.45) +
                    line(`M${70 - i * 8} 34L${30 - i * 8} 92`, c.p.d, 1.4, 0.45)
            )
            .join('') +
        '<path d="M50 32L40 8 46 22 50 2 54 22 60 8z" fill="#3c8a2a"/><path d="M50 32L30 14 44 26 26 24 46 34zM50 32L70 14 56 26 74 24 54 34z" fill="#2f7a20"/>',
    fig: c =>
        pth('M50 16Q60 16 60 28Q60 36 72 48Q86 68 66 84Q50 92 34 84Q14 68 28 48Q40 36 40 28Q40 16 50 16z', c.body) +
        line('M44 26L50 12L58 24', c.p.d, 3) +
        ['M36 56Q50 70 64 56', 'M32 70Q50 82 68 70'].map(d => line(d, c.p.l, 1.6, 0.5)).join('') +
        gloss(38, 60, 6, 12),
    grapes: c =>
        line('M50 8V26', '#5a3a1a', 3) +
        leaf(52, 14, -30, c.p.a, 1.3) +
        berryCluster(c, [
            [30, 34, 11],
            [52, 32, 11],
            [72, 36, 11],
            [24, 54, 11],
            [44, 52, 11],
            [64, 54, 11],
            [36, 72, 11],
            [56, 72, 11],
            [48, 88, 10]
        ]),
    blueberry: c =>
        berryCluster(c, [
            [32, 64, 15],
            [62, 62, 15],
            [48, 42, 15]
        ]) +
        [
            [32, 64],
            [62, 62],
            [48, 42]
        ]
            .map(([x, y]) => pth(`M${x} ${(y ?? 0) - 5}l3 4-3 4-3-4z`, c.p.d))
            .join('') +
        ell(36, 56, 9, 4, '#cfd8ff', 0, 'opacity=".25"'),
    bramble: c =>
        berryCluster(c, [
            ...Array.from({ length: 14 }, (_, i): [number, number, number] => [
                30 + (i % 4) * 13 + (Math.floor(i / 4) % 2) * 6,
                38 + Math.floor(i / 4) * 14,
                8
            ])
        ]) + pth('M40 30L50 22 60 30 52 34z', c.p.a),
    currant: c =>
        line('M20 20Q50 8 80 22M50 12V34', c.p.a, 2.5) +
        berryCluster(c, [
            [28, 34, 9],
            [46, 40, 9],
            [64, 38, 9],
            [38, 58, 9],
            [56, 60, 9],
            [46, 78, 9],
            [72, 56, 9]
        ]),
    cranberry: c =>
        berryCluster(c, [
            [26, 66, 13],
            [50, 70, 13],
            [72, 64, 13],
            [38, 48, 13],
            [62, 46, 13],
            [50, 28, 12]
        ]),
    gooseberry: c =>
        [
            [34, 56],
            [66, 56]
        ]
            .map(
                ([x, y]) =>
                    circ(x ?? 0, y ?? 0, 22, c.body) +
                    line(
                        `M${x} ${(y ?? 0) - 20}V${(y ?? 0) + 20}M${(x ?? 0) - 12} ${(y ?? 0) - 14}Q${(x ?? 0) - 16} ${y} ${(x ?? 0) - 12} ${(y ?? 0) + 14}M${(x ?? 0) + 12} ${(y ?? 0) - 14}Q${(x ?? 0) + 16} ${y} ${(x ?? 0) + 12} ${(y ?? 0) + 14}`,
                        c.p.d,
                        1.4,
                        0.5
                    ) +
                    gloss((x ?? 0) - 7, (y ?? 0) - 8, 5, 3)
            )
            .join(''),
    buckthorn: c =>
        line('M10 78Q50 40 92 22', '#6b4a2a', 3) +
        [
            [22, 70],
            [34, 60],
            [46, 52],
            [58, 44],
            [70, 36],
            [82, 30],
            [28, 56],
            [52, 62],
            [66, 52],
            [78, 44]
        ]
            .map(([x, y]) => circ(x ?? 0, y ?? 0, 7, c.body))
            .join(''),
    olive: c =>
        [
            [34, 62, -20],
            [62, 60, 25],
            [48, 34, 70]
        ]
            .map(
                ([x, y, r]) =>
                    ell(x ?? 0, y ?? 0, 15, 22, c.body, r) +
                    ell((x ?? 0) - 4, (y ?? 0) - 6, 4, 8, '#fff', r, 'opacity=".3"')
            )
            .join('') + leaf(70, 80, -30, c.p.a, 1.4),
    caper: c =>
        [
            [30, 64],
            [52, 70],
            [70, 60],
            [40, 44],
            [62, 42]
        ]
            .map(([x, y]) => circ(x ?? 0, y ?? 0, 10, c.body) + circ(x ?? 0, (y ?? 0) - 9, 2.5, c.p.d))
            .join(''),
    dates: c =>
        [
            [38, 58, -30],
            [60, 60, 20],
            [50, 36, 80]
        ]
            .map(
                ([x, y, r]) =>
                    ell(x ?? 0, y ?? 0, 13, 25, c.body, r) +
                    line(`M${(x ?? 0) - 6} ${(y ?? 0) - 10}l4 6M${(x ?? 0) + 4} ${(y ?? 0) - 4}l-4 8`, c.p.d, 1.4, 0.5)
            )
            .join(''),
    prune: c =>
        [
            [36, 56, -15],
            [64, 58, 20],
            [50, 34, 0]
        ]
            .map(
                ([x, y, r]) =>
                    ell(x ?? 0, y ?? 0, 19, 24, c.body, r) +
                    line(
                        `M${(x ?? 0) - 10} ${(y ?? 0) - 6}q6 4 4 12M${x} ${(y ?? 0) - 12}q4 8 0 18M${(x ?? 0) + 10} ${(y ?? 0) - 6}q-6 4-4 12`,
                        c.p.l,
                        1.2,
                        0.5
                    )
            )
            .join(''),
    raisin: c =>
        Array.from(
            { length: 12 },
            (_, i) =>
                ell(
                    24 + (i % 4) * 18 + (Math.floor(i / 4) % 2) * 6,
                    36 + Math.floor(i / 4) * 18,
                    9,
                    6,
                    c.body,
                    ((i * 37) % 80) - 40
                ) + line(`M${20 + (i % 4) * 18} ${36 + Math.floor(i / 4) * 18}l8 2`, c.p.l, 1, 0.5)
        ).join(''),
    driedapricot: c =>
        [
            [34, 40, -10],
            [66, 44, 10],
            [50, 70, 0]
        ]
            .map(
                ([x, y, r]) =>
                    pth(
                        'M-22 0A22 22 0 0 1 22 0 20 14 0 0 1-22 0z',
                        c.body,
                        `transform="translate(${x} ${y}) rotate(${r}) scale(1.2)"`
                    ) + line(`M${(x ?? 0) - 12} ${y}Q${x} ${(y ?? 0) - 8} ${(x ?? 0) + 12} ${y}`, c.p.l, 1.5, 0.5)
            )
            .join(''),
    driedfig: c =>
        [
            [34, 46],
            [66, 50],
            [50, 74]
        ]
            .map(
                ([x, y]) =>
                    ell(x ?? 0, y ?? 0, 22, 14, c.body) +
                    [-8, 0, 8].map(dx => circ((x ?? 0) + dx, (y ?? 0) + dx / 4, 1.3, c.p.l, 'opacity=".7"')).join('')
            )
            .join(''),
    lychee: c =>
        circ(36, 54, 26, c.body) +
        Array.from({ length: 18 }, (_, i) =>
            circ(20 + (i % 6) * 8, 38 + Math.floor(i / 6) * 14, 1.6, c.p.d, 'opacity=".45"')
        ).join('') +
        circ(72, 62, 20, '#fff7ee') +
        ell(72, 62, 6, 9, '#6a3a1a', 20) +
        gloss(28, 40, 8, 4),
    persimmon: c =>
        ell(50, 58, 38, 28, c.body) +
        pth('M50 30L62 38 76 32 68 44 78 52 62 50 50 58 38 50 22 52 32 44 24 32 38 38z', c.p.a) +
        gloss(32, 50, 10, 6),
    passion: c =>
        circ(50, 54, 36, c.p.d) +
        circ(50, 54, 30, '#fff5d6') +
        circ(50, 54, 25, '#f5b82e') +
        Array.from({ length: 10 }, (_, i) =>
            ell(38 + (i % 4) * 8, 44 + Math.floor(i / 4) * 9, 2.4, 3.4, '#2b2b2b', 20)
        ).join(''),
    guava: c =>
        circ(50, 54, 36, c.body) +
        circ(50, 54, 28, '#ffc6d0') +
        circ(50, 54, 14, '#ffe3e8') +
        Array.from({ length: 8 }, (_, i) => circ(50 + Math.cos(i) * 8, 54 + Math.sin(i) * 8, 1.5, '#7a5a3a')).join(''),

    cabbage: cabbageHead,
    sprouts: c => at(30, 66, 0.5, cabbageHead(c)) + at(70, 66, 0.5, cabbageHead(c)) + at(50, 38, 0.55, cabbageHead(c)),
    cauliflower: c =>
        pth('M10 70Q20 50 50 60Q80 50 90 70Q70 90 50 88Q30 90 10 70z', '#5a9a32') +
        [
            [30, 50, 15],
            [50, 38, 18],
            [70, 50, 15],
            [40, 60, 14],
            [62, 60, 14],
            [50, 54, 14]
        ]
            .map(([x, y, r]) => circ(x ?? 0, y ?? 0, r ?? 0, c.body))
            .join('') +
        Array.from({ length: 14 }, (_, i) =>
            circ(26 + (i % 5) * 12, 34 + Math.floor(i / 5) * 12, 3.5, '#fff', 'opacity=".35"')
        ).join(''),
    broccoli: c =>
        pth('M44 90L46 56H54L56 90z', '#7bb34a') +
        line('M50 60Q34 50 28 44M50 60Q66 50 72 44M50 58V40', '#7bb34a', 6) +
        [
            [26, 40, 15],
            [50, 30, 18],
            [74, 40, 15],
            [38, 50, 12],
            [62, 50, 12]
        ]
            .map(([x, y, r]) => circ(x ?? 0, y ?? 0, r ?? 0, c.body))
            .join('') +
        Array.from({ length: 16 }, (_, i) =>
            circ(22 + (i % 6) * 11, 26 + Math.floor(i / 6) * 12, 2.4, c.p.l, 'opacity=".55"')
        ).join(''),
    carrot: c =>
        pth('M34 28Q50 16 66 28L54 90Q50 96 46 90z', c.tube) +
        [40, 54, 68].map((y, i) => line(`M${44 - i} ${y}h${12 - i * 2}`, c.p.d, 2, 0.35)).join('') +
        pth('M50 26Q38 18 34 4Q46 8 50 26zM50 26Q50 10 58 2Q62 14 50 26zM50 26Q62 20 70 22Q64 32 50 26z', c.p.a),
    beet: c =>
        circ(50, 60, 28, c.body) +
        pth('M46 86L50 98 54 86z', c.p.d) +
        pth('M50 32Q40 22 36 6Q50 10 50 32zM50 32Q52 14 60 4Q64 18 50 32z', '#3f8f3a') +
        line('M44 22L40 10M56 20L60 8', '#c2185b', 2) +
        gloss(38, 50, 8, 12, -15),
    radish: c =>
        circ(50, 56, 26, c.body) +
        pth('M46 78L50 96 54 78z', '#f5f0e6') +
        pth('M50 32Q40 22 36 8Q50 12 50 32zM50 32Q52 16 60 6Q64 20 50 32z', '#3f8f3a') +
        gloss(40, 48, 7, 11, -15),
    celery: c =>
        [30, 50, 70]
            .map(
                (x, i) =>
                    pth(
                        `M${x - 8} 90Q${x - 12} 50 ${x - 6 + i * 3} 26L${x + 6 + i * 3} 28Q${x + 8} 56 ${x + 8} 90z`,
                        c.tube
                    ) + line(`M${x - 3} 86V34M${x + 3} 86V36`, c.p.d, 1.2, 0.35)
            )
            .join('') +
        [24, 46, 68]
            .map(
                x =>
                    pth(`M${x} 28Q${x - 14} 16 ${x - 8} 4Q${x + 2} 10 ${x} 28z`, '#6bb43a') +
                    pth(`M${x + 6} 28Q${x + 18} 14 ${x + 12} 2Q${x + 2} 10 ${x + 6} 28z`, '#4f9a2c')
            )
            .join(''),
    cucumber: c =>
        `<g transform="rotate(-25 50 50)"><rect x="6" y="34" width="88" height="32" rx="16" fill="${c.tube}"/>${[18, 34, 50, 66, 80].map(x => circ(x, 42 + (x % 3) * 6, 1.4, c.p.l, 'opacity=".6"')).join('')}<path d="M14 40H86" stroke="${c.p.l}" stroke-width="2" opacity=".35"/></g>`,
    zucchini: c =>
        `<g transform="rotate(-25 50 50)"><path d="M10 38Q50 28 82 40L92 46Q94 54 92 60L82 66Q50 74 10 62Q4 50 10 38z" fill="${c.tube}"/><path d="M14 42H84M14 58H84" stroke="${c.p.l}" stroke-width="2" opacity=".35"/><rect x="82" y="40" width="14" height="22" rx="4" fill="${c.p.a}"/></g>`,
    eggplant: c =>
        pth('M44 22C44 40 20 46 18 66C18 86 40 94 56 90C80 86 88 64 72 52C62 44 60 34 58 22z', c.body) +
        pth('M36 24L50 14 64 24 58 32 50 26 42 32z', '#3f8f3a') +
        gloss(32, 66, 7, 14, 15),
    garlic: c =>
        pth('M50 8Q54 30 76 44Q92 64 70 82Q50 92 30 82Q8 64 24 44Q46 30 50 8z', c.body) +
        ['M50 24Q34 56 38 86', 'M50 24Q50 56 50 88', 'M50 24Q66 56 62 86'].map(d => line(d, c.p.d, 1.8, 0.4)).join('') +
        '<path d="M42 90h16l-3 6h-10z" fill="#cdb98a"/>' +
        gloss(34, 58, 6, 14, -12),
    onion: c =>
        pth('M50 14Q52 30 72 40Q92 58 72 80Q50 94 28 80Q8 58 28 40Q48 30 50 14z', c.body) +
        ['M50 20Q30 56 36 86', 'M50 20Q40 56 42 90', 'M50 20Q60 56 58 90', 'M50 20Q70 56 64 86']
            .map(d => line(d, c.p.l, 1.6, 0.6))
            .join('') +
        line('M42 90l-3 8M50 92v8M58 90l3 8', '#d8c9a0', 2) +
        gloss(32, 56, 6, 14, -12),
    leek: c =>
        pth('M42 94L44 52H56L58 94z', '#f4f8ea') +
        pth('M44 52Q28 40 20 8Q38 22 48 50zM56 52Q72 40 80 8Q62 22 52 50zM50 52Q44 30 50 4Q56 30 50 52z', c.tube) +
        line('M44 70H56M44 82H56', '#cfd8b8', 1.5, 0.7),
    asparagus: c =>
        [24, 40, 56, 72]
            .map(
                (x, i) =>
                    pth(
                        `M${x - 5} 94L${x - 4} ${34 + i * 4}Q${x} ${14 + i * 4} ${x + 4} ${34 + i * 4}L${x + 5} 94z`,
                        c.tube
                    ) + line(`M${x - 4} ${40 + i * 4}l8 4M${x + 4} ${50 + i * 4}l-8 4`, c.p.d, 1.2, 0.5)
            )
            .join(''),
    beans: c =>
        ['M14 70Q40 20 86 34', 'M18 84Q50 44 92 56', 'M12 54Q30 16 70 18']
            .map(d => line(d, c.p.d, 10) + line(d, c.p.m, 7.5) + line(d, c.p.l, 2.5, 0.8))
            .join(''),
    peapod: c =>
        pth('M8 56Q50 16 92 56Q50 86 8 56z', c.p.m) +
        pth('M14 56Q50 28 86 56Q50 76 14 56z', c.p.l, 'opacity=".5"') +
        [24, 38, 52, 66, 78]
            .map((x, i) => circ(x, 56 - Math.sin((i / 4) * Math.PI) * -2 + 0, 7.5, c.body) + gloss(x - 2, 53, 2, 1.5))
            .join('') +
        line('M92 56Q96 46 94 38', c.p.a, 3),
    corn: c =>
        ell(50, 50, 19, 38, c.body) +
        [28, 40, 52, 64, 76].map(y => line(`M33 ${y}H67`, c.p.d, 1.5, 0.4)).join('') +
        [42, 50, 58].map(x => line(`M${x} 16V84`, c.p.d, 1.5, 0.4)).join('') +
        '<path d="M34 94Q18 60 30 28Q38 54 50 90zM66 94Q82 60 70 28Q62 54 50 90z" fill="#5a9a32"/>',
    pumpkin: c =>
        ell(50, 58, 38, 30, c.body) +
        ['M30 28Q20 58 30 86', 'M50 26V88', 'M70 28Q80 58 70 86', 'M40 26Q34 58 40 88', 'M60 26Q66 58 60 88']
            .map(d => line(d, c.p.d, 2.5, 0.3))
            .join('') +
        pth('M44 28Q46 14 54 12Q56 22 56 30z', c.p.a),
    potato: c =>
        pth('M16 56Q14 34 42 30Q74 26 86 46Q94 70 66 80Q34 90 16 56z', c.body) +
        [
            [34, 48],
            [60, 40],
            [66, 64],
            [42, 68]
        ]
            .map(([x, y]) => circ(x ?? 0, y ?? 0, 2, c.p.d, 'opacity=".5"'))
            .join('') +
        gloss(36, 42, 12, 5, -10),
    sweetpotato: c =>
        pth('M8 62Q10 34 42 36Q74 30 92 44Q96 58 80 66Q44 84 8 62z', c.body) +
        line('M20 56Q50 44 84 52', c.p.d, 1.5, 0.4) +
        [
            [30, 60],
            [56, 60],
            [72, 54]
        ]
            .map(([x, y]) => circ(x ?? 0, y ?? 0, 1.8, c.p.d, 'opacity=".5"'))
            .join('') +
        gloss(36, 48, 14, 4, -8),
    pepper: c =>
        pth('M30 34Q50 24 70 34Q88 50 78 74Q70 90 56 80Q50 86 44 80Q30 90 22 74Q12 50 30 34z', c.body) +
        line('M46 32Q50 16 58 12', c.p.a, 5) +
        gloss(34, 46, 6, 12, -15),
    chili: c =>
        `<g transform="rotate(-25 50 50)">${pth('M14 44Q40 34 80 50Q96 58 94 66Q50 60 14 56Q6 50 14 44z', c.tube)}${pth('M10 44Q4 38 8 30Q16 36 18 46z', c.p.a)}</g>`,
    kale: c =>
        pth('M50 94C20 80 6 56 20 38C16 24 30 14 40 20C44 6 60 6 62 20C76 16 90 28 82 40C94 58 78 82 50 94z', c.tube) +
        line('M50 92V22M50 70L28 48M50 70L72 48M50 52L34 34M50 52L66 34', c.p.l, 1.8, 0.55),
    spinach: c =>
        pth('M50 92C14 76 8 42 32 22Q50 8 68 22C92 42 86 76 50 92z', c.tube) +
        line('M50 92V24M50 66L30 46M50 66L70 46M50 46L38 32M50 46L62 32', c.p.l, 1.8, 0.5),
    romaine: c =>
        pth('M50 94C30 70 22 40 34 22Q42 8 50 10Q58 8 66 22C78 40 70 70 50 94z', c.tube) +
        pth('M50 94C40 60 40 36 50 12C60 36 60 60 50 94z', '#e9f4c0', 'opacity=".8"') +
        line('M50 90V16M50 60L36 40M50 60L64 40', c.p.l, 1.5, 0.5),
    chestnut: c =>
        ell(50, 62, 32, 24, c.body) +
        pth('M30 48L36 30 42 46 50 26 58 46 64 30 70 48z', '#7a5a3a') +
        ell(50, 62, 12, 7, '#f4ead2', 0, 'opacity=".6"') +
        gloss(38, 56, 8, 4),
    ginger: c =>
        pth('M10 62Q14 44 32 48Q36 30 52 36Q60 20 76 32Q96 34 90 54Q94 72 74 74Q60 86 44 76Q20 82 10 62z', c.body) +
        [28, 50, 72].map(x => line(`M${x} 44Q${x + 4} 58 ${x} 70`, c.p.d, 1.5, 0.45)).join('') +
        pth('M72 32l10-14 4 8z', '#e8d8a8') +
        gloss(34, 54, 10, 4, -10),

    button: c =>
        pth('M40 56H60L64 88Q50 94 36 88z', '#f6f0e2') +
        pth('M12 58Q10 20 50 18Q90 20 88 58z', c.body) +
        ell(50, 58, 38, 5, c.p.d, 0, 'opacity=".3"') +
        gloss(34, 34, 14, 6, -20),
    shiitake: c =>
        pth('M42 56Q40 76 44 92H56Q56 76 58 56z', '#e6d4b4') +
        pth('M8 56Q6 18 50 16Q94 18 92 56z', c.body) +
        ['M30 30L42 40M52 24L50 40M72 30L60 40', 'M20 44L34 50M80 44L66 50']
            .map(d => line(d, '#f0e2c6', 3, 0.9))
            .join('') +
        gloss(30, 30, 12, 5, -20),
    chanterelle: c =>
        pth('M6 36Q50 14 94 36Q70 44 58 52L56 92H44L42 52Q30 44 6 36z', c.tube) +
        line('M30 36L44 56M50 30V58M70 36L56 56', c.p.d, 2, 0.4) +
        gloss(32, 30, 10, 4, -10),
    oystermush: c =>
        [
            [36, 52, -12, 1],
            [62, 46, 12, 1],
            [50, 72, 0, 0.9]
        ]
            .map(
                ([x, y, r, s]) =>
                    pth(
                        'M-30 8Q-34-24 0-28Q34-24 30 8Q0 0-30 8z',
                        c.body,
                        `transform="translate(${x} ${y}) rotate(${r}) scale(${s})"`
                    ) +
                    line(
                        `M${(x ?? 0) - 16} ${(y ?? 0) - 6}L${(x ?? 0) - 4} ${(y ?? 0) + 4}M${(x ?? 0) + 14} ${(y ?? 0) - 8}L${(x ?? 0) + 4} ${(y ?? 0) + 4}`,
                        c.p.d,
                        1.5,
                        0.4
                    )
            )
            .join(''),
    maitake: c =>
        Array.from(
            { length: 12 },
            (_, i) =>
                ell(
                    24 + (i % 4) * 17,
                    32 + Math.floor(i / 4) * 18,
                    15,
                    8,
                    i % 2 ? c.p.m : c.p.l,
                    ((i * 23) % 40) - 20
                ) +
                ell(24 + (i % 4) * 17, 34 + Math.floor(i / 4) * 18, 14, 5, c.p.d, ((i * 23) % 40) - 20, 'opacity=".25"')
        ).join(''),
    lionsmane: c =>
        circ(50, 54, 34, c.body) +
        Array.from({ length: 28 }, (_, i) =>
            line(`M${20 + (i % 7) * 10} ${30 + Math.floor(i / 7) * 14}v10`, c.p.d, 1.4, 0.3)
        ).join('') +
        gloss(38, 40, 10, 6),

    basil: c =>
        line('M50 92V50', c.p.a, 3) +
        [
            [34, 50, -40],
            [66, 50, 40],
            [38, 30, -20],
            [62, 30, 20],
            [50, 14, 0]
        ]
            .map(
                ([x, y, r]) =>
                    ell(x ?? 0, y ?? 0, 13, 19, c.tube, r) +
                    line(`M${x} ${(y ?? 0) + 14}V${(y ?? 0) - 12}`, c.p.d, 1.2, 0.4)
            )
            .join(''),
    cilantro: c =>
        line('M50 92V54M50 54L30 36M50 54L70 36', c.p.a, 3) +
        [
            [30, 30],
            [70, 30],
            [50, 24]
        ]
            .map(
                ([x, y]) =>
                    circ((x ?? 0) - 7, (y ?? 0) + 2, 8, c.body) +
                    circ((x ?? 0) + 7, (y ?? 0) + 2, 8, c.body) +
                    circ(x ?? 0, (y ?? 0) - 7, 8, c.body)
            )
            .join(''),
    dill: c =>
        line('M50 94V16', c.p.a, 2.5) +
        [24, 36, 48, 60]
            .map((y, i) =>
                line(
                    `M50 ${y}L${24 - i * 2} ${y - 12}M50 ${y}L${76 + i * 2} ${y - 12}M50 ${y + 4}L${30 - i} ${y - 4}M50 ${y + 4}L${70 + i} ${y - 4}`,
                    c.p.m,
                    1.8
                )
            )
            .join(''),
    mint: c =>
        line('M50 92V22', c.p.a, 3) +
        [
            [34, 70, -50],
            [66, 70, 50],
            [36, 48, -45],
            [64, 48, 45],
            [50, 20, 0]
        ]
            .map(
                ([x, y, r]) =>
                    ell(x ?? 0, y ?? 0, 12, 17, c.tube, r) +
                    line(`M${x} ${(y ?? 0) + 12}V${(y ?? 0) - 10}`, c.p.d, 1.2, 0.4)
            )
            .join(''),
    parsley: c =>
        line('M50 94V50M50 56L28 34M50 56L72 34', c.p.a, 2.5) +
        [
            [28, 28],
            [72, 28],
            [50, 28]
        ]
            .map(([x, y]) =>
                [
                    [-8, 4],
                    [8, 4],
                    [0, -8]
                ]
                    .map(([dx, dy]) => circ((x ?? 0) + (dx ?? 0), (y ?? 0) + (dy ?? 0), 9, c.body))
                    .join('')
            )
            .join(''),
    rosemary: c =>
        line('M50 96V8', '#7a5a3a', 3) +
        Array.from({ length: 12 }, (_, i) =>
            line(`M50 ${88 - i * 7}l-${14 - (i % 2) * 3} -6M50 ${88 - i * 7}l${14 - (i % 2) * 3} -6`, c.p.m, 2.2)
        ).join(''),
    thyme: c =>
        line('M50 96Q46 50 56 8', '#7a5a3a', 2.5) +
        Array.from({ length: 14 }, (_, i) => ell(44 + (i % 2) * 14, 84 - i * 5.5, 5, 3, c.body, i % 2 ? 30 : -30)).join(
            ''
        ),
    chives: c =>
        [28, 38, 48, 58, 68]
            .map((x, i) => line(`M${x} 94Q${x + (i - 2) * 4} 50 ${x + (i - 2) * 8} ${12 + (i % 2) * 8}`, c.p.m, 5))
            .join('') + pth('M24 90H76V98H24z', '#cdb98a', 'opacity=".8"')
};
