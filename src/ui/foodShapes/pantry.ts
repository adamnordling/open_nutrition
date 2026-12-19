// Grains, legumes, nuts, seeds, bread, dairy, oils, sauces, drinks, spices and supplements.
import { circ, ell, gloss, heapBowl, line, pile, pth, type Ctx, type ShapeFn } from './shared.ts';

const rot = (i: number, spread = 70): number => ((i * 53) % spread) - spread / 2;

const bean = (x: number, y: number, i: number, c: Ctx): string =>
    pth(
        'M-8 -3Q-6-9 2-9Q10-9 8-1Q6 5 2 7Q-3 10-7 6Q-11 1-8-3z',
        c.body,
        `transform="translate(${x} ${y}) rotate(${rot(i, 120)})"`
    ) + ell(x - 2, y - 3, 2, 1, '#fff', 0, 'opacity=".4"');

const cheeseWheel = (c: Ctx, holes: boolean, rind: string): string =>
    pth('M10 56L50 36 90 56 50 76z', c.p.l) +
    pth('M10 56V74L50 94V76z', c.p.m) +
    pth('M90 56V74L50 94V76z', c.p.d) +
    ell(50, 56, 40, 20, 'none', 0, `stroke="${rind}" stroke-width="2"`) +
    pth('M50 56L90 56 50 76z', c.p.m, 'opacity=".0"') +
    (holes
        ? [
              [36, 56],
              [60, 52],
              [52, 64],
              [70, 60],
              [44, 80],
              [66, 82]
          ]
              .map(([x, y]) => circ(x ?? 0, y ?? 0, 3.4, c.p.d, 'opacity=".5"'))
              .join('')
        : '');

const bottle = (c: Ctx, capColor: string, labelColor = '#fffaf0'): string =>
    pth('M42 10h16v14q12 6 12 20v38q0 8-8 8H38q-8 0-8-8V44q0-14 12-20z', c.tube) +
    `<rect x="40" y="6" width="20" height="9" rx="3" fill="${capColor}"/>` +
    `<rect x="32" y="50" width="36" height="24" rx="3" fill="${labelColor}" opacity=".92"/>` +
    line('M36 28v50', '#fff', 3, 0.35);

const supplementBottle = (c: Ctx, pills: string): string =>
    `<rect x="26" y="34" width="48" height="54" rx="9" fill="${c.tube}"/><rect x="24" y="22" width="52" height="14" rx="4" fill="#f4f6f8"/>` +
    `<rect x="32" y="48" width="36" height="28" rx="3" fill="#fff" opacity=".92"/>${pills}` +
    line('M32 40v44', '#fff', 3, 0.4);

export const PANTRY: Record<string, ShapeFn> = {
    avocado: c =>
        pth('M50 12Q64 14 66 40Q82 52 80 68Q76 90 50 90Q24 90 20 68Q18 52 34 40Q36 14 50 12z', c.p.d) +
        pth('M50 18Q60 20 61 42Q76 54 74 68Q70 84 50 84Q30 84 26 68Q24 54 39 42Q40 20 50 18z', c.body) +
        circ(50, 66, 11, '#8a5a2a') +
        gloss(40, 36, 4, 9, -10),
    // Heaps in a bowl
    rice: heapBowl((x, y, i, c) => ell(x, y, 6.5, 2.4, c.body, rot(i))),
    grain: heapBowl((x, y, i, c) => ell(x, y, 5, 3, c.body, rot(i)) + line(`M${x - 3} ${y}h6`, c.p.d, 0.8, 0.5)),
    round: heapBowl((x, y, _i, c) => circ(x, y, 3.2, c.body)),
    flakes: heapBowl((x, y, i, c) =>
        ell(x, y, 8, 4.5, c.body, rot(i, 90), `stroke="${c.p.d}" stroke-width=".6" opacity=".95"`)
    ),
    lentil: heapBowl(
        (x, y, i, c) => ell(x, y, 6, 4.4, c.body, rot(i)) + ell(x - 1, y - 1, 2, 1, '#fff', 0, 'opacity=".4"')
    ),
    chickpea: heapBowl(
        (x, y, i, c) =>
            circ(x, y, 6, c.body) +
            pth(`M${x - 2} ${y - 6}l2-3 2 3z`, c.p.d, `transform="rotate(${rot(i, 90)} ${x} ${y})"`) +
            ell(x - 2, y - 2, 2, 1.2, '#fff', 0, 'opacity=".4"')
    ),
    beanbowl: heapBowl(bean),
    pea: heapBowl((x, y, _i, c) => circ(x, y, 5, c.body) + ell(x - 1.5, y - 1.5, 1.6, 1, '#fff', 0, 'opacity=".5"')),
    quinoa: heapBowl((x, y, _i, c) => circ(x, y, 3.6, c.body) + circ(x, y, 1.4, c.p.d, 'opacity=".4"')),
    buckwheat: heapBowl((x, y, i, c) =>
        pth(
            `M${x} ${y - 6}L${x + 5} ${y + 4}L${x - 5} ${y + 4}z`,
            c.body,
            `transform="rotate(${rot(i, 120)} ${x} ${y})"`
        )
    ),
    almond: heapBowl(
        (x, y, i, c) =>
            pth(
                `M${x} ${y - 8}Q${x + 6} ${y} ${x} ${y + 7}Q${x - 6} ${y} ${x} ${y - 8}z`,
                c.body,
                `transform="rotate(${rot(i, 120)} ${x} ${y})"`
            ) + line(`M${x - 1} ${y - 4}v8`, c.p.d, 0.8, 0.4)
    ),
    walnut: heapBowl(
        (x, y, _i, c) =>
            circ(x, y, 7, c.body) +
            line(`M${x - 5} ${y}Q${x} ${y - 5} ${x + 5} ${y}M${x} ${y - 6}V${y + 6}`, c.p.d, 1, 0.55)
    ),
    cashew: heapBowl((x, y, i, c) =>
        pth(
            `M${x - 7} ${y - 2}Q${x} ${y - 9} ${x + 7} ${y - 2}Q${x + 7} ${y + 6} ${x + 2} ${y + 7}Q${x} ${y + 2} ${x - 5} ${y + 3}z`,
            c.body,
            `transform="rotate(${rot(i, 90)} ${x} ${y})"`
        )
    ),
    hazelnut: heapBowl(
        (x, y, _i, c) =>
            circ(x, y, 6, c.body) +
            pth(
                `M${x - 4} ${y - 5}Q${x} ${y - 8} ${x + 4} ${y - 5}Q${x} ${y - 3} ${x - 4} ${y - 5}z`,
                c.p.d,
                'opacity=".6"'
            )
    ),
    pecan: heapBowl((x, y, i, c) => ell(x, y, 8, 5, c.body, rot(i, 90)) + line(`M${x - 5} ${y}h10`, c.p.d, 0.8, 0.4)),
    pistachio: heapBowl(
        (x, y, i, c) => ell(x, y, 7, 5, '#e8dcc0', rot(i, 90)) + ell(x + 1, y, 3.5, 3, c.body, rot(i, 90))
    ),
    brazil: heapBowl((x, y, i, c) =>
        pth(
            `M${x - 8} ${y + 4}Q${x - 6} ${y - 8} ${x + 4} ${y - 7}Q${x + 8} ${y} ${x + 3} ${y + 6}z`,
            c.body,
            `transform="rotate(${rot(i, 90)} ${x} ${y})"`
        )
    ),
    macadamia: heapBowl(
        (x, y, _i, c) => circ(x, y, 6.4, c.body) + ell(x - 2, y - 2, 2, 1.2, '#fff', 0, 'opacity=".45"')
    ),
    peanut: heapBowl((x, y, i, c) => ell(x - 3, y, 4, 5, c.body, rot(i, 80)) + ell(x + 3, y, 4, 5, c.body, rot(i, 80))),
    sunflowerseed: heapBowl(
        (x, y, i, c) =>
            pth(
                `M${x} ${y - 7}Q${x + 5} ${y + 1} ${x} ${y + 7}Q${x - 5} ${y + 1} ${x} ${y - 7}z`,
                c.body,
                `transform="rotate(${rot(i, 120)} ${x} ${y})"`
            ) + line(`M${x} ${y - 5}v10`, c.p.d, 0.7, 0.5)
    ),
    pumpkinseed: heapBowl(
        (x, y, i, c) => ell(x, y, 7, 4.5, c.body, rot(i, 90)) + ell(x, y, 5, 2.8, c.p.l, rot(i, 90), 'opacity=".5"')
    ),
    seedtiny: heapBowl((x, y, i, c) => ell(x, y, 3, 1.8, c.body, rot(i, 160))),
    pasta: c =>
        ell(50, 74, 38, 10, '#eef2f5') +
        [30, 40, 50, 60, 70]
            .map(
                x =>
                    line(`M${x} 74Q${x - 14} 40 50 30`, c.p.m, 3.6) +
                    line(`M${x} 74Q${x - 14} 40 50 30`, c.p.l, 1.2, 0.8)
            )
            .join('') +
        ell(50, 74, 38, 10, 'none', 0, 'stroke="#fff" stroke-width="2"'),
    edamame: c =>
        [
            [30, 50, -20],
            [62, 44, 20]
        ]
            .map(
                ([x, y, r]) =>
                    `<g transform="rotate(${r} ${x} ${y})">${pth(`M${(x ?? 0) - 26} ${y}Q${x} ${(y ?? 0) - 20} ${(x ?? 0) + 26} ${y}Q${x} ${(y ?? 0) + 20} ${(x ?? 0) - 26} ${y}z`, c.p.m)}${[-12, 0, 12].map(dx => circ((x ?? 0) + dx, y ?? 0, 6, c.body)).join('')}</g>`
            )
            .join(''),
    natto: c =>
        pth('M12 50H88Q86 82 50 84Q14 82 12 50z', '#eef2f5') +
        Array.from({ length: 14 }, (_, i) =>
            circ(22 + (i % 5) * 14, 46 + Math.floor(i / 5) * 4 - (i % 2) * 3, 6, c.body)
        ).join('') +
        line('M30 44Q50 20 70 44M40 44Q54 28 64 44', '#fff', 1.5, 0.7) +
        pth('M10 54H90Q88 84 50 86Q12 84 10 54z', '#eef2f5'),
    tofu: c =>
        pth('M18 52L50 38 84 52 50 66z', c.p.l) +
        pth('M18 52V70L50 84V66z', c.p.m) +
        pth('M84 52V70L50 84V66z', c.p.d) +
        circ(56, 52, 1.2, c.p.d, 'opacity=".4"') +
        circ(40, 56, 1, c.p.d, 'opacity=".4"'),
    tempeh: c =>
        pth('M16 50L52 36 86 50 50 66z', c.p.l) +
        pth('M16 50V70L50 86V66z', c.p.m) +
        pth('M86 50V70L50 86V66z', c.p.d) +
        Array.from({ length: 9 }, (_, i) =>
            circ(34 + (i % 3) * 12, 50 + Math.floor(i / 3) * 4, 2.2, '#fff', 'opacity=".7"')
        ).join(''),

    // Breads
    whiteloaf: c =>
        pth('M12 42Q12 24 34 24Q42 14 50 24Q58 14 66 24Q88 24 88 42V82Q88 86 84 86H16Q12 86 12 82z', c.p.d) +
        pth('M18 44Q18 30 36 30Q44 22 50 30Q56 22 64 30Q82 30 82 44V80H18z', '#fff4dc') +
        line('M22 44Q50 36 78 44', '#e8d0a4', 2, 0.5),
    ryeloaf: c =>
        pth('M8 62Q8 28 50 28Q92 28 92 62V80Q92 86 86 86H14Q8 86 8 80z', c.body) +
        line('M26 40l10 16M46 34l10 18M66 40l10 16', c.p.l, 4, 0.6) +
        [
            [30, 70],
            [50, 72],
            [70, 70],
            [40, 78],
            [62, 78]
        ]
            .map(([x, y]) => circ(x ?? 0, y ?? 0, 1.4, '#f1e3b8'))
            .join('') +
        gloss(32, 40, 14, 5, -15),
    wheatloaf: c =>
        pth('M10 64Q10 30 50 30Q90 30 90 64V82Q90 86 84 86H16Q10 86 10 82z', c.body) +
        line('M30 42l8 14M50 38l8 16M70 42l8 14', c.p.l, 4, 0.7) +
        '<path d="M24 36q2-4 4-2M60 34q3-3 5-1M74 52q2-4 5-2" stroke="#f6e7c1" stroke-width="2.5" fill="none"/>' +
        gloss(34, 42, 14, 5, -15),

    // Dairy
    carton: c =>
        pth('M26 30L50 20 74 30V88H26z', c.p.l) +
        pth('M26 30L50 20 74 30 50 40z', '#fff') +
        pth('M50 40L74 30V88H50z', c.p.d, 'opacity=".25"') +
        '<rect x="34" y="52" width="32" height="22" rx="3" fill="#fff" opacity=".9"/>' +
        circ(50, 63, 5, c.p.m, 'opacity=".7"'),
    tub: c =>
        pth('M18 40H82L76 86Q76 90 70 90H30Q24 90 24 86z', c.tube) +
        `<rect x="14" y="30" width="72" height="12" rx="5" fill="${c.p.a}"/>` +
        '<rect x="30" y="54" width="40" height="22" rx="3" fill="#fff" opacity=".9"/>' +
        line('M26 46L30 82', '#fff', 3, 0.4),
    yoghurtcup: c =>
        pth('M22 34H78L70 88Q70 92 64 92H36Q30 92 30 88z', '#f4f6f8') +
        pth('M22 34H78L76 44H24z', c.p.m) +
        ell(50, 34, 28, 5, c.body) +
        '<rect x="32" y="54" width="36" height="20" rx="3" fill="' +
        c.p.m +
        '" opacity=".5"/>' +
        line('M70 30L84 6', '#c9d1d8', 4),
    cheddar: c => cheeseWheel(c, false, c.p.d) + pth('M50 56L90 56 70 62z', 'none'),
    swiss: c => cheeseWheel(c, true, c.p.d),
    brie: c =>
        pth('M12 58L50 40 88 58 50 76z', '#fffaf0') +
        pth('M12 58V70L50 88V76z', '#efe6d0') +
        pth('M88 58V70L50 88V76z', '#d8cdb0') +
        pth('M50 58L88 58 50 76z', c.p.m, 'opacity=".9"') +
        pth('M50 58L12 58 50 76z', c.p.l, 'opacity=".9"'),
    blue: c =>
        pth('M18 52L56 34 86 48 48 66z', c.p.l) +
        pth('M18 52L48 66V86L18 72z', c.p.m) +
        pth('M48 66L86 48V68L48 86z', c.p.d) +
        [
            [38, 54],
            [56, 48],
            [70, 52],
            [44, 62]
        ]
            .map(([x, y]) => line(`M${x} ${y}l6 4`, '#5a7ab0', 2.4, 0.8))
            .join('') +
        [
            [32, 74],
            [40, 80]
        ]
            .map(([x, y]) => circ(x ?? 0, y ?? 0, 2.2, '#5a7ab0', 'opacity=".7"'))
            .join(''),
    fetacubes: c =>
        [
            [30, 56, 22],
            [56, 52, 22],
            [44, 74, 22]
        ]
            .map(
                ([x, y, s]) =>
                    pth(
                        `M${(x ?? 0) - 12} ${y}L${x} ${(y ?? 0) - 7}L${(x ?? 0) + 12} ${y}L${x} ${(y ?? 0) + 7}z`,
                        c.p.l
                    ) +
                    pth(`M${(x ?? 0) - 12} ${y}V${(y ?? 0) + 12}L${x} ${(y ?? 0) + 19}V${(y ?? 0) + 7}z`, c.p.m) +
                    pth(
                        `M${(x ?? 0) + 12} ${y}V${(y ?? 0) + 12}L${x} ${(y ?? 0) + 19}V${(y ?? 0) + 7}z`,
                        c.p.d,
                        `opacity="${(s ?? 0) / 22}"`
                    )
            )
            .join(''),
    halloumi: c =>
        [
            [22, 30],
            [28, 46],
            [34, 62]
        ]
            .map(
                ([x, y]) =>
                    pth(`M${x} ${y}h52l8 10h-52z`, c.p.l) +
                    pth(`M${(x ?? 0) + 8} ${(y ?? 0) + 10}h52v8h-52z`, c.p.m) +
                    line(
                        `M${(x ?? 0) + 14} ${(y ?? 0) + 3}l6 5M${(x ?? 0) + 28} ${(y ?? 0) + 3}l6 5M${(x ?? 0) + 42} ${(y ?? 0) + 3}l6 5`,
                        '#8a5a2a',
                        2,
                        0.7
                    )
            )
            .join(''),
    mozzarella: c =>
        circ(50, 56, 30, c.body) +
        ell(42, 44, 12, 7, '#fff', -25, 'opacity=".5"') +
        pth('M16 74Q50 100 84 74Q50 86 16 74z', '#cfe8f6', 'opacity=".7"'),
    edamball: c =>
        circ(50, 56, 32, '#d93a2f') +
        pth('M20 48Q50 34 80 48Q50 60 20 48z', c.p.l) +
        circ(50, 24, 2, '#8a1b17', 'opacity=".0"') +
        gloss(38, 44, 10, 5),
    cheeselog: c =>
        `<g transform="rotate(-20 50 50)"><rect x="8" y="34" width="84" height="32" rx="16" fill="${c.tube}"/><ellipse cx="86" cy="50" rx="6" ry="14" fill="${c.p.l}"/></g>`,
    parmesan: c =>
        pth('M12 62L50 28 88 62z', c.p.l) +
        pth('M12 62H88V80Q50 90 12 80z', c.p.m) +
        pth('M12 62H88V68H12z', '#c9a24a', 'opacity=".8"') +
        Array.from({ length: 6 }, (_, i) => circ(34 + i * 8, 52 + (i % 2) * 4, 1.4, c.p.d, 'opacity=".5"')).join(''),
    buttern: c =>
        pth('M12 56L50 40 88 56 50 72z', c.p.l) +
        pth('M12 56V74L50 90V72z', c.p.m) +
        pth('M88 56V74L50 90V72z', c.p.d) +
        pth('M54 46L78 56 70 62 50 54z', '#fff', 'opacity=".25"') +
        '<path d="M12 56L50 40" stroke="#fff" stroke-width="2" opacity=".5"/>',
    cream: c =>
        pth('M30 24H70L74 42V88Q74 92 70 92H30Q26 92 26 88V42z', '#f4f6f8') +
        pth('M30 24H70L74 42H26z', c.p.m) +
        '<rect x="34" y="52" width="32" height="26" rx="3" fill="#fff" opacity=".95"/>' +
        circ(50, 65, 7, c.p.l) +
        pth('M44 66Q50 56 56 66', 'none', `stroke="${c.p.d}" stroke-width="1.5"`),
    kefirbottle: c => bottle(c, '#2f6fb0', '#e8f1fb'),

    // Bottles, jars and tubes
    oilbottle: c => bottle(c, '#1f6a2a'),
    cruet: c =>
        pth('M44 8h12v18q22 6 22 34v14q0 14-16 14H38q-16 0-16-14V60q0-28 22-34z', c.tube) +
        '<rect x="42" y="4" width="16" height="9" rx="3" fill="#7a5a2a"/><ellipse cx="50" cy="58" rx="16" ry="12" fill="#fffaf0" opacity=".85"/>' +
        line('M32 44q-4 14 0 30', '#fff', 3, 0.4),
    squeeze: c =>
        pth('M36 36Q36 24 44 18L50 6 56 18Q64 24 64 36V86Q64 92 58 92H42Q36 92 36 86z', c.body) +
        '<rect x="40" y="42" width="20" height="26" rx="3" fill="#fffaf0" opacity=".92"/>' +
        line('M40 30V84', '#fff', 3, 0.35),
    hotbottle: c =>
        pth('M42 24h16v10q10 4 10 16v36q0 6-6 6H38q-6 0-6-6V50q0-12 10-16z', c.tube) +
        '<rect x="40" y="10" width="20" height="16" rx="3" fill="#222"/><rect x="34" y="52" width="32" height="26" rx="3" fill="#fffaf0" opacity=".92"/>' +
        pth('M50 56q6 6 0 12q-6-6 0-12z', '#e53935'),
    ketchupbottle: c =>
        `<g transform="rotate(180 50 50)">${pth('M34 30Q34 20 42 16L50 6 58 16Q66 20 66 30V86Q66 92 60 92H40Q34 92 34 86z', c.body)}</g>` +
        '<rect x="40" y="6" width="20" height="14" rx="3" fill="#fff" opacity=".9"/><rect x="36" y="38" width="28" height="30" rx="3" fill="#fffaf0" opacity=".92"/>' +
        circ(50, 53, 7, c.p.m),
    soybottle: c => bottle(c, '#c62828', '#f6e7c1'),
    jar: c =>
        `<rect x="22" y="26" width="56" height="62" rx="12" fill="${c.tube}"/><rect x="26" y="10" width="48" height="18" rx="5" fill="${c.p.a}"/>` +
        '<rect x="30" y="46" width="40" height="26" rx="4" fill="#fffaf0" opacity=".9"/>' +
        line('M30 34v46', '#fff', 3.5, 0.4),
    tube: c =>
        pth('M18 40L82 28 86 48 22 62z', c.tube) +
        pth('M82 26L92 24 94 44 86 48z', '#222') +
        '<rect x="30" y="40" width="34" height="14" rx="3" fill="#fffaf0" opacity=".9" transform="rotate(-10 47 47)"/>' +
        line('M24 46L80 34', '#fff', 2.5, 0.4),
    can: c =>
        pth('M22 22H78V82Q78 90 70 90H30Q22 90 22 82z', c.tube) +
        ell(50, 22, 28, 6, '#dfe5ea') +
        ell(50, 90, 28, 6, c.p.d, 0, 'opacity=".3"') +
        '<rect x="26" y="40" width="48" height="26" rx="3" fill="#fff" opacity=".9"/>' +
        circ(50, 53, 7, c.p.m) +
        line('M28 28V84', '#fff', 3, 0.4),
    beerbottle: c =>
        pth('M44 6h12v34q14 10 14 28v18q0 6-6 6H36q-6 0-6-6V68q0-18 14-28z', c.tube) +
        '<rect x="42" y="4" width="16" height="6" rx="2" fill="#c9a24a"/><rect x="34" y="56" width="32" height="22" rx="3" fill="#fffaf0" opacity=".92"/>' +
        line('M38 50V84', '#fff', 3, 0.35),
    waterbottle: c =>
        pth('M42 6h16v10q8 4 8 12v54q0 8-8 8H42q-8 0-8-8V28q0-8 8-12z', c.tube) +
        '<rect x="40" y="2" width="20" height="8" rx="3" fill="#2f6fb0"/><rect x="36" y="44" width="28" height="20" rx="3" fill="#fff" opacity=".85"/>' +
        Array.from({ length: 4 }, (_, i) => line(`M40 ${28 + i * 6}H60`, '#fff', 1.4, 0.4)).join(''),

    // Drinks
    glass: c =>
        pth('M24 18H76L70 86Q70 92 62 92H38Q30 92 30 86z', '#dcebf5', 'opacity=".55"') +
        pth('M27 38H73L70 86Q70 92 62 92H38Q30 92 30 86z', c.tube) +
        ell(50, 38, 23, 4, c.p.l) +
        line('M32 24L36 84', '#fff', 3.5, 0.5),
    beerglass: c =>
        pth('M20 20H72L68 86Q68 92 60 92H32Q24 92 24 86z', '#dcebf5', 'opacity=".5"') +
        pth('M22 34H70L67 86Q67 92 60 92H32Q25 92 25 86z', c.tube) +
        pth('M20 20Q22 8 40 12Q50 4 62 12Q74 12 72 20z', '#fff') +
        `<path d="M72 30h8q8 0 8 16t-8 16h-10" stroke="#dcebf5" stroke-width="5" fill="none"/>` +
        line('M30 40V84', '#fff', 3, 0.4),
    wineglass: c =>
        pth(
            'M28 10H72Q76 40 62 52Q56 56 54 62V82H68Q74 84 74 90H26Q26 84 32 82H46V62Q44 56 38 52Q24 40 28 10z',
            '#dcebf5',
            'opacity=".55"'
        ) +
        pth('M30 26H70Q72 42 60 50Q54 54 50 54Q46 54 40 50Q28 42 30 26z', c.body) +
        line('M36 16Q36 30 42 42', '#fff', 2.5, 0.5),
    mug: c =>
        pth('M20 34H66V68Q66 88 50 88H36Q20 88 20 68z', '#f4f6f8') +
        ell(43, 34, 23, 5, c.tube) +
        `<path d="M66 42h6q12 0 12 14t-14 14" stroke="#f4f6f8" stroke-width="5" fill="none"/>` +
        line('M32 26q-6-8 0-14M44 26q-6-8 0-14M56 26q-6-8 0-14', '#b0bec5', 2.5),
    teacup: c =>
        pth('M18 46H78Q78 76 56 80H40Q18 76 18 46z', '#f7f9fb') +
        ell(48, 46, 30, 5, c.tube) +
        `<path d="M78 52h4q10 0 10 10t-10 10h-6" stroke="#f7f9fb" stroke-width="4" fill="none"/>` +
        ell(48, 86, 34, 5, '#eef2f5') +
        line('M38 36q-5-7 0-12M50 36q-5-7 0-12', '#b0bec5', 2.2),

    // Spices and powders
    powder: pile((x, y, i, c) => circ(x, y, 2.6 + (i % 3) * 0.5, c.body)),
    cinnamon: c =>
        [
            [20, 62, -10],
            [30, 50, 5],
            [42, 66, 0]
        ]
            .map(
                ([x, y, r]) =>
                    `<g transform="rotate(${r} ${x} ${y})"><rect x="${(x ?? 0) - 6}" y="${(y ?? 0) - 28}" width="12" height="56" rx="6" fill="${c.tube}"/><circle cx="${x}" cy="${(y ?? 0) - 28}" r="4" fill="${c.p.d}" opacity=".7"/></g>`
            )
            .join('') + ell(72, 78, 18, 5, c.body, 0, 'opacity=".6"'),
    cloves: pile((x, y, i, c) => line(`M${x} ${y}l${(i % 2) * 6 - 3} 7`, c.p.m, 2.2) + circ(x, y, 2.6, c.p.d)),
    cardamom: pile((x, y, i, c) => ell(x, y, 7, 3.6, c.body, rot(i, 120)) + line(`M${x - 5} ${y}h10`, c.p.d, 0.8, 0.5)),
    peppercorn: pile((x, y, _i, c) => circ(x, y, 3.4, c.body) + circ(x - 1, y - 1, 1, '#fff', 'opacity=".4"')),
    nutmeg: c =>
        pth('M20 60Q20 36 40 34Q58 34 58 60Q58 84 40 84Q20 84 20 60z', c.body) +
        line('M26 50Q40 44 52 52M26 62Q40 56 52 64', c.p.d, 1.5, 0.45) +
        ell(70, 62, 16, 22, c.p.l, 0) +
        line('M64 48Q70 62 64 76', c.p.d, 1.5, 0.5) +
        gloss(32, 46, 5, 8),
    saffron: c =>
        pth('M30 40H70L64 82Q64 88 58 88H42Q36 88 36 82z', '#eef2f5') +
        Array.from({ length: 12 }, (_, i) =>
            line(`M${40 + (i % 6) * 4} ${48 + (i % 3) * 4}q${i % 2 ? 6 : -6} 12 ${i % 2 ? 4 : -3} 24`, c.p.m, 1.6)
        ).join('') +
        ell(50, 40, 20, 4, '#e3e8ec'),
    seedgrain: pile((x, y, i, c) => ell(x, y, 5, 2.4, c.body, rot(i, 160)) + line(`M${x - 3} ${y}h6`, c.p.d, 0.7, 0.5)),
    turmeric: c =>
        pile((x, y, _i, cc) => circ(x, y, 2.6, cc.body))(c) +
        pth('M62 40L84 30 90 40 70 50z', c.p.m) +
        pth('M62 40L70 50 66 58 58 48z', c.p.d),
    spicejar: c =>
        `<rect x="30" y="30" width="40" height="56" rx="8" fill="#e9eef2" opacity=".85"/><rect x="28" y="16" width="44" height="16" rx="5" fill="${c.p.d}"/>` +
        Array.from({ length: 14 }, (_, i) =>
            ell(36 + (i % 4) * 8, 50 + Math.floor(i / 4) * 8, 3.4, 2, c.body, rot(i, 160))
        ).join('') +
        '<rect x="34" y="44" width="32" height="20" rx="3" fill="#fff" opacity=".6"/>',
    chocbar: c =>
        [0, 1, 2]
            .map(i =>
                [0, 1]
                    .map(
                        j =>
                            `<rect x="${14 + i * 24}" y="${28 + j * 26}" width="22" height="24" rx="4" fill="${c.p.m}"/><rect x="${14 + i * 24}" y="${28 + j * 26}" width="22" height="7" rx="3" fill="${c.p.l}" opacity=".7"/>`
                    )
                    .join('')
            )
            .join(''),
    bar: c =>
        pth('M12 40L50 28 88 40 50 52z', c.p.l) +
        pth('M12 40V62L50 74V52z', c.p.m) +
        pth('M88 40V62L50 74V52z', c.p.d) +
        line('M50 28V52', '#fff', 1, 0.3),

    // Supplements
    softgel: c =>
        ell(50, 54, 24, 32, c.body, -20) +
        ell(42, 40, 6, 12, '#fff', -20, 'opacity=".5"') +
        ell(74, 78, 9, 12, c.body, 20) +
        ell(71, 74, 2.5, 4, '#fff', 20, 'opacity=".5"'),
    capsule: c =>
        `<g transform="rotate(-35 50 50)"><rect x="12" y="36" width="76" height="28" rx="14" fill="${c.p.m}"/><rect x="50" y="36" width="38" height="28" rx="14" fill="#fffdf6"/><rect x="50" y="36" width="12" height="28" fill="#fffdf6"/><rect x="12" y="36" width="42" height="28" rx="14" fill="${c.p.m}"/><rect x="44" y="36" width="12" height="28" fill="${c.p.m}"/><rect x="18" y="40" width="64" height="8" rx="4" fill="#fff" opacity=".4"/></g>`,
    tablet: c =>
        ell(38, 56, 24, 12, c.p.d, 0) +
        ell(38, 52, 24, 12, c.body) +
        line('M16 52H60', c.p.d, 1.5, 0.4) +
        ell(70, 70, 16, 8, c.p.d) +
        ell(70, 66, 16, 8, c.body) +
        gloss(30, 48, 7, 2, -5),
    pillbottle: c => supplementBottle(c, circ(50, 62, 5, c.p.m) + circ(44, 56, 2, c.p.d, 'opacity=".0"')),
    powderjar: c =>
        `<rect x="22" y="34" width="56" height="54" rx="9" fill="${c.tube}"/><rect x="20" y="22" width="60" height="14" rx="4" fill="#f4f6f8"/>` +
        '<rect x="30" y="48" width="40" height="26" rx="3" fill="#fff" opacity=".92"/>' +
        '<path d="M64 10q10 0 12 8l-14 6z" fill="#cfd8dc"/>' +
        line('M28 40v44', '#fff', 3, 0.4),
    dropper: c =>
        pth('M30 40H70V84Q70 90 64 90H36Q30 90 30 84z', c.tube) +
        `<rect x="30" y="34" width="40" height="8" rx="3" fill="#222"/>` +
        pth('M42 34Q42 16 50 16Q58 16 58 34z', '#e53935') +
        '<rect x="36" y="54" width="28" height="22" rx="3" fill="#fff" opacity=".9"/>'
};
