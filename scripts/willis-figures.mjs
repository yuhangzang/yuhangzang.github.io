// Draws every figure in the translation of Willis's "Attempt to Analyse the Automaton Chess Player" (1821).
// Figures 1-11 are schematic redrawings on one set of measurements (inches), taken from the text and the plates' scale of feet.
// The knight's tours are plotted from the move lists in willis-tours.json, each of which is checked here.
// Run `node scripts/willis-figures.mjs` after a change; the SVG files are committed.
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const OUT = new URL('../static/imgs/translation/willis/', import.meta.url);
const INK = '#3b3226', GOLD = '#8a6d3b', RED = '#c23b22', BLUE = '#1b7c9e', PAPER = '#fbf8f1', FAINT = '#b9ab8f', TINT = '#f3e6c4', WOOD = '#e4cfa0', DARK = '#6d5b42', ROBE = '#d5dfe0';
const f = n => String(Math.round(n * 100) / 100);
const files = {};
function save(name, w, h, label, body, css = '') {
    files[name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" font-family="'Times New Roman','Songti SC','Noto Serif CJK SC',serif" font-size="15" fill="none" stroke-linecap="round" stroke-linejoin="round">`
        + (css ? `<style>${css}</style>` : '') + `<rect width="${w}" height="${h}" rx="10" fill="${PAPER}"/>${body}</svg>\n`;
}
const line = (pts, o = {}) => `<path d="M${pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L')}${o.close ? 'Z' : ''}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.5}"${o.fill ? ` fill="${o.fill}"` : ''}${o.op ? ` stroke-opacity="${o.op}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.x || ''}/>`;
const circle = (x, y, r, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.5}"${o.fill ? ` fill="${o.fill}"` : ''}/>`;
const rect = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r ?? 1.5}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.4}"${o.fill ? ` fill="${o.fill}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const text = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}"${o.s ? ` font-size="${o.s}"` : ''}${o.b ? ' font-weight="700"' : ''}>${s}</text>`;
const tag = (x, y, s, o = {}) => circle(x, y, 10, { fill: '#fff', c: o.c || GOLD, w: 1.2 }) + text(x, y + 5, s, { s: 14, c: o.c || INK, b: 1 });
const MOTION = '@media (prefers-reduced-motion:no-preference)';
// Frame-by-frame animation in CSS. With reduced motion, only the frame `still` is shown.
function frames(list, seconds, still = 0) {
    const n = list.length;
    const css = `.k{visibility:hidden}.k${still}{visibility:visible}${MOTION}{.k{visibility:hidden;animation:k ${seconds}s step-end infinite}${list.map((_, i) => `.k${i}{animation-delay:${(i * seconds / n - seconds).toFixed(6)}s}`).join('')}}@keyframes k{0%{visibility:visible}${Math.floor(1e6 / n) / 1e4}%{visibility:hidden}}`;
    return { css, body: list.map((s, i) => `<g class="k k${i}">${s}</g>`).join('') };
}

/* ---------- The chest, in inches: width 48, depth 29, table top at 35 ---------- */
const W = 48, DEPTH = 29, FLOOR = 10, ROOF = 32, TOP = 35, WALL = [14, 15.5], DRAWER = 14.5;
assert.ok(Math.abs(DEPTH - DRAWER - 14) <= 1 && FLOOR - 2 === 8);   // The space behind the drawer: 1 ft 2 in by 8 in.
const view = (ox, oy, s, mirror) => ({ s, X: x => ox + (mirror ? W - x : x) * s, Y: h => oy - h * s, P: pts => pts.map(([x, h]) => [ox + (mirror ? W - x : x) * s, oy - h * s]) });
const box = (v, x0, h0, x1, h1, o) => rect(Math.min(v.X(x0), v.X(x1)), v.Y(h1), Math.abs(v.X(x1) - v.X(x0)), (h1 - h0) * v.s, o);
const limb = (v, pts, w, c = RED) => line(v.P(pts), { c, w: w * v.s, op: .62 });
const label = (v, x, h, s, o) => tag(v.X(x), v.Y(h), s, o);
const casters = (v, a, b) => [a + 1.5, b - 1.5].map(x => circle(v.X(x), v.Y(1), v.s, { fill: DARK, w: 1 })).join('');
const person = (v, { legs, torso, arm, head }) => `<g opacity=".95">${legs ? limb(v, legs, 3.6) : ''}${limb(v, torso, 7)}${arm ? limb(v, arm, 2.6) : ''}${circle(v.X(head[0]), v.Y(head[1]), 4 * v.s, { c: RED, w: 1.6, fill: '#e8a596' })}</g>`;
// The hidden player, as seen from the front (x, height).
const FRONT = {
    1: { legs: [[10, 6], [28, 7.5], [43, 5]], torso: [[10, 8], [13, 17], [23, 21]], head: [31.5, 21] },
    2: { legs: [[7, 7], [25, 8], [43, 5]], torso: [[7, 9], [7.5, 20]], head: [7.5, 27] },
    3: { legs: [[17, 19], [9, 20], [8.5, 5]], torso: [[17, 20], [16, 36]], arm: [[18, 37], [27, 40.5], [34, 37.5]], head: [15.5, 43.5] }
};
function gears(v) {
    const g = (x, h, r) => circle(v.X(x), v.Y(h), r * v.s, { c: GOLD, w: 2 }) + [0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180) * r, s = Math.sin(a * Math.PI / 180) * r; return line(v.P([[x - c, h - s], [x + c, h + s]]), { c: GOLD, w: 1 }); }).join('');
    return g(5.5, 27, 3.2) + g(10.3, 24.2, 2.3) + g(5.8, 20.2, 2.2) + line(v.P([[3, 17.5], [13, 17.5]]), { c: GOLD, w: 2 }) + Array.from({ length: 9 }, (_, i) => line(v.P([[3.4 + i * 1.15, 17.5], [3.4 + i * 1.15, 16]]), { c: GOLD, w: 1.4 })).join('') + box(v, 2.8, 11.5, 13.2, 15.5, { fill: '#d9b45b', c: GOLD, w: 1 });
}
// A wound turban on a red cap.
const turban = (v, x) => { const c = v.X(x), y = h => v.Y(h), q = v.s; return `<path d="M${f(c - 2.6 * q)} ${f(y(60))}Q${f(c - 2.4 * q)} ${f(y(63.6))} ${f(c)} ${f(y(63.6))}T${f(c + 2.6 * q)} ${f(y(60))}Z" fill="#b5533f" stroke="${INK}" stroke-width="1.4"/><path d="M${f(c - 4.6 * q)} ${f(y(55.6))}C${f(c - 7 * q)} ${f(y(58))} ${f(c - 5 * q)} ${f(y(61.6))} ${f(c)} ${f(y(61.6))}S${f(c + 7 * q)} ${f(y(58))} ${f(c + 4.6 * q)} ${f(y(55.6))}Q${f(c)} ${f(y(57.2))} ${f(c - 4.6 * q)} ${f(y(55.6))}Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/><path d="M${f(c - 5.2 * q)} ${f(y(57.6))}Q${f(c - q)} ${f(y(58.4))} ${f(c + 3 * q)} ${f(y(61))}M${f(c - 4.4 * q)} ${f(y(59.8))}Q${f(c - 2 * q)} ${f(y(60))} ${f(c)} ${f(y(61.4))}M${f(c - q)} ${f(y(56.6))}Q${f(c + 3 * q)} ${f(y(57.6))} ${f(c + 5.2 * q)} ${f(y(59.2))}" stroke="${FAINT}" stroke-width="1.3"/>`; };
function turk(v, { pipe, back, arm = [[22, 45], [29, 41], [34, 37]] } = {}) {
    const skin = '#ecd3b4';
    return line(v.P([[9, 35], [8.5, 44], [12, 49], [20, 49], [23.5, 44], [23, 35]]), { close: 1, fill: ROBE, w: 1.6 }) + line(v.P([[10, 46], [4, 41], [5, 36.5], [11, 36.5]]), { w: 5 * v.s, c: INK }) + line(v.P([[10, 46], [4, 41], [5, 36.5], [11, 36.5]]), { w: 5 * v.s - 3, c: ROBE })
        + line(v.P(arm), { w: 4.6 * v.s, c: INK }) + line(v.P(arm), { w: 4.6 * v.s - 3, c: ROBE }) + circle(v.X(arm.at(-1)[0] + 1), v.Y(arm.at(-1)[1]), 1.9 * v.s, { fill: skin, w: 1.3 })
        + rect(v.X(16) - 3.2 * v.s, v.Y(57), 6.4 * v.s, 8 * v.s, { r: 12, fill: back ? ROBE : skin }) + turban(v, 16)
        + (back ? '' : [-1.3, 1.3].map(d => circle(v.X(16 + d), v.Y(54), 1, { fill: INK })).join('') + line(v.P([[13.8, 49.9], [16, 51], [18.2, 49.9]]), { w: 3 }))
        + (pipe ? line(v.P([[18, 43.5], [55, 37]]), { w: 3, c: DARK }) + line(v.P([[55, 36.6], [55, 39.4]]), { w: 8, c: DARK }) : '');
}
// Front elevation. `a`, `c`: doors open. `drawer`: pulled out. `player`: position 1-3.
function front(v, { a, c, drawer, player, pipe, light, letters = true, arm, screen } = {}) {
    const inner = a ? '#3f372c' : WOOD;
    return turk(v, { pipe, arm }) + casters(v, 0, W) + box(v, 0, 2, W, ROOF, { fill: WOOD, w: 2 }) + box(v, -1.5, ROOF, W + 1.5, TOP, { fill: '#d3b67c', w: 2 })
        + box(v, 2, 11, 14, 31, { fill: inner }) + (a ? gears(v) : '') + box(v, 16, 11, 46.5, 31, { fill: c ? '#574c3d' : WOOD })
        + (c ? line(v.P([[17, 19.5], [45, 19.5]]), { c: GOLD, w: 3 }) + circle(v.X(24), v.Y(21), 1.7 * v.s, { c: GOLD, w: 2 }) + line(v.P([[36, 20.5], [41, 23]]), { c: GOLD, w: 3 }) + box(v, 16.5, 11, 21.5, 16, { fill: DARK, w: 1 }) + box(v, 43, 11, 46, 14, { fill: DARK, w: 1 }) : line(v.P([[31.2, 11], [31.2, 31]])) + box(v, 18.5, 13.5, 29, 28.5, { w: 1 }) + box(v, 33.5, 13.5, 44, 28.5, { w: 1 }))
        + (a ? '' : box(v, 4, 13.5, 12, 28.5, { w: 1 })) + (light === 'B' ? glow(v, 8.5, 23.5) : light === 'D' ? glow(v, 41, 26) : '')
        + (player ? person(v, FRONT[player]) : '')
        + box(v, drawer ? 0 : 1.5, drawer ? 1 : 3, drawer ? W : W - 1.5, drawer ? 8 : 9.2, { fill: drawer ? '#efdfb8' : WOOD, w: drawer ? 2.2 : 1.4 }) + [13, 35].map(x => line(v.P([[x - 2, drawer ? 5 : 6.5], [x - 1.2, drawer ? 4 : 5.5], [x + 1.2, drawer ? 4 : 5.5], [x + 2, drawer ? 5 : 6.5]]), { w: 2, c: DARK })).join('')
        + (player && !drawer ? `<g opacity=".7">${limb(v, FRONT[player].legs, 3.2)}</g>` : '')
        + (a ? box(v, -12.5, 11, 0, 31, { fill: '#cdb27d' }) : '') + (c ? box(v, W, 11, W + 13, 31, { fill: '#cdb27d' }) : '')
        + (letters ? (a ? label(v, -6, c ? 24 : 21, 'A') + (c ? label(v, -6, 17, 'C') : '') : label(v, 8, 21, 'A')) + (c ? label(v, W + 6.5, 21, 'C') : label(v, 24, 25.5, 'C') + label(v, 38.7, 25.5, 'C')) + label(v, 24, drawer ? 4.5 : 6.2, 'G') : '');
}
const glow = (v, x, h) => circle(v.X(x), v.Y(h), 4.2 * v.s, { c: 'none', w: 0, fill: 'rgba(255,214,102,.45)' }) + circle(v.X(x), v.Y(h), 2 * v.s, { c: 'none', w: 0, fill: 'rgba(255,240,180,.95)' });
// Back elevation, mirrored. Doors B and D are hung from the top and stay shut.
function back(v, { open = true, player } = {}) {
    const stool = [6, 25];
    return casters(v, 0, W) + box(v, 0, 2, W, ROOF, { fill: WOOD, w: 2 }) + box(v, -1.5, ROOF, W + 1.5, TOP, { fill: '#d3b67c', w: 2 }) + box(v, 2, 13, 10, 31, {}) + box(v, 38, 13, 46, 31, {})
        + (player ? person(v, FRONT[player]) : '') + turk(v, { back: 1, pipe: 1 })
        + box(v, 8, 19, 24, 42, { fill: open ? '#574c3d' : ROBE, w: 1.8 }) + (open ? box(v, 14, 21, 23, 41, { fill: '#a88f63', w: 1.2 }) + line(v.P([[14, 33], [18, 38], [23, 41]]), { w: 1.6 }) : '')
        + line(v.P([[22, 24], [32, 24], [35, 10]]), { w: 6 * v.s, c: INK }) + line(v.P([[22, 24], [32, 24], [35, 10]]), { w: 6 * v.s - 3, c: ROBE }) + (open ? box(v, 25, 22.2, 31, 25.8, { fill: '#574c3d', w: 1.2 }) : '')
        + box(v, stool[0], 16, stool[1], 19, { fill: '#d3b67c', w: 1.8 }) + [8, 23].map(x => line(v.P([[x, 16], [x, 1]]), { w: 9, c: INK }) + line(v.P([[x, 16], [x, 1]]), { w: 6, c: '#d3b67c' })).join('');
}
// Side elevation: depth 0 is the front of the chest; the figure sits at the right.
function sideTurk(v, { ghost, playing } = {}) {
    const o = ghost ? .35 : 1, hand = playing ? [[34, 45], [21, 47], [18, 39]] : [[34, 45], [24, 38], [17, 38]];
    return `<g opacity="${o}">` + line(v.P([[29.5, 19], [29.5, 40], [32, 49], [37, 49], [40, 42], [39, 19]]), { close: 1, fill: ROBE, w: 1.6 }) + line(v.P(hand), { w: 4.4 * v.s, c: INK }) + line(v.P(hand), { w: 4.4 * v.s - 3, c: ROBE })
        + rect(v.X(31), v.Y(57), 6.6 * v.s, 8 * v.s, { r: 12, fill: '#ecd3b4' }) + turban(v, 34.6) + '</g>';
}
const stoolSide = v => box(v, 29.5, 16, 43, 19, { fill: '#d3b67c', w: 1.8 }) + line(v.P([[40, 16], [40, 1]]), { w: 9 }) + line(v.P([[40, 16], [40, 1]]), { w: 6, c: '#d3b67c' });
const sideChest = (v, fill = WOOD) => casters(v, 0, DEPTH) + box(v, 0, 2, DEPTH, ROOF, { fill, w: 2 }) + box(v, -1.5, ROOF, DEPTH + 1.5, TOP, { fill: '#d3b67c', w: 2 });

{ const v = view(130, 372, 5.2); save('fig-01', 520, 392, '图 1：自动下棋机正面，门全部打开', front(v, { a: 1, c: 1, drawer: 1 })); }
{
    const v = view(130, 372, 5.2, true);
    save('fig-02', 520, 392, '图 2：自动下棋机背面', back(v) + label(v, 6, 27, 'B') + label(v, 42, 22, 'D') + label(v, 11, 30, 'E') + label(v, 28, 28.5, 'F') + label(v, 18.5, 27, 'N'));
}
{
    const v = view(78, 330, 4.6), s = view(478, 330, 4.6);
    save('fig-03-04', 740, 366, '图 3、图 4：第一个位置', front(v, { a: 1, player: 1, pipe: 1 }) + box(s, -9, 3, 0, 9, { fill: '#efdfb8' }) + label(s, -4.5, 6, 'G') + sideTurk(s) + sideChest(s) + stoolSide(s)
        + person(s, { legs: [[21.5, 6], [21.5, 7]], torso: [[22, 7], [22.5, 17]], head: [20, 23] }) + text(188, 354, '图 3　正面', { c: GOLD }) + text(560, 354, '图 4　侧面', { c: GOLD }));
}
{ const v = view(130, 332, 5.2); save('fig-05', 520, 346, '图 5：第二个位置', front(v, { a: 1, c: 1, player: 2, pipe: 1 }) + line([[24, v.Y(20)], [54, v.Y(20)]], { dash: '4 4', c: BLUE }) + line([[466, v.Y(20)], [500, v.Y(20)]], { dash: '4 4', c: BLUE }) + text(18, v.Y(20) + 5, 'W', { c: BLUE }) + text(508, v.Y(20) + 5, 'W', { c: BLUE })); }
{
    // Plan: x across, depth measured from the front (bottom of the drawing).
    const v = view(120, 330, 6.6);
    const quad = (x, d) => { const r = 11; return `<path d="M${f(v.X(x))} ${f(v.Y(26.5))}L${f(v.X(x + d * r))} ${f(v.Y(26.5))}A${f(r * v.s)} ${f(r * v.s)} 0 0 ${d > 0 ? 1 : 0} ${f(v.X(x))} ${f(v.Y(26.5 - r))}Z" stroke="${GOLD}" stroke-width="4"/>` + line(v.P([[x + d * .5, 26], [x + d * 10, 16]]), { c: GOLD, w: 5 }); };
    save('fig-06', 560, 400, '图 6：柜子的水平剖面', box(v, 9, DEPTH, 32, DEPTH + 14, { fill: '#cbb891', w: 2 }) + line(v.P([[10.5, 38], [23, 38], [24.5, 30]]), { w: 3 }) + line(v.P([[10.5, 35], [16, 35], [17, 33], [23, 30]]), { w: 3 })
        + box(v, 0, 0, W, DEPTH, { fill: '#fff', w: 5 }) + box(v, 1, 9.5, 14, 28, { fill: '#574c3d', w: 0, c: 'none' }) + box(v, 1, 1, 14, 8.5, { fill: TINT, w: 1 }) + [3.2, 6.4, 9.6].map(x => circle(v.X(x + .8), v.Y(5.8), 9, { c: GOLD, w: 2 })).join('') + box(v, 1.8, 1.4, 13.2, 3, { fill: '#d9b45b', c: GOLD, w: 1 }) + box(v, WALL[0], 0, WALL[1], DEPTH, { fill: INK, w: 0 })
        + line(v.P([[2, 9.5], [6, 19]]), { c: '#d3b67c', w: 5 }) + box(v, 16, 18.5, 21, 27, { fill: '#d9c9a4' }) + box(v, 43, 19, 46.8, 27, { fill: '#d9c9a4' }) + quad(16.4, 1) + quad(46.6, -1)
        + [[1, -4, -9], [16, 12, -9], [47, 51.5, -9]].map(([x, x2, d]) => line(v.P([[x, 0], [x2, d]]), { w: 5, c: DARK })).join('') + box(v, 2, DEPTH - .6, 9, DEPTH + .8, { fill: '#d3b67c' }) + box(v, 37, DEPTH - .6, 46, DEPTH + .8, { fill: '#d3b67c' }) + line(v.P([[-.2, 12], [-.2, 26]]), { c: BLUE, w: 5 })
        + label(v, -5.5, -6, 'A') + label(v, 10.5, -6, 'C') + label(v, 53, -6, 'C') + label(v, 5.5, DEPTH + 3.2, 'B') + label(v, 41.5, DEPTH + 3.2, 'D') + label(v, 28.5, DEPTH + 11, 'E') + label(v, 13.5, 32.5, 'N') + label(v, 10.8, 5.8, 'H') + label(v, 7.6, 16, 'I') + label(v, 9.5, 24, 'K') + label(v, 18.5, 21, 'L') + label(v, 44.9, 21, 'M') + label(v, -3.5, 19, 'U', { c: BLUE })
        + text(v.X(31), v.Y(6), '大柜') + text(v.X(7), v.Y(11) + 1, '小柜', { c: '#fff', s: 13 }) + text(v.X(31), v.Y(-7), '柜子正面', { c: GOLD }) + text(v.X(38), v.Y(38), '木像的躯干', { a: 'start', c: GOLD, s: 14 }));
}
{
    const v = view(40, 330, 4.6), s = view(440, 330, 4.6), arm = [[22, 45], [29, 42], [34, 38]];
    save('fig-07-08', 700, 392, '图 7、图 8：第三个位置', front(v, { player: 3, letters: 0, arm }) + sideTurk(s, { playing: 1 }) + sideChest(s) + stoolSide(s)
        + person(s, { legs: [[26, 20], [11, 20.5], [15, 5]], torso: [[26, 20], [32.5, 35]], arm: [[32, 37], [22, 42], [17, 39]], head: [33, 42.5] })
        + line([[v.X(31), 30], [v.X(31), v.Y(36)]], { dash: '4 4', c: BLUE }) + text(v.X(31), 24, 'Y', { c: BLUE }) + line([[s.X(4), 130], [s.X(4), s.Y(36)]], { dash: '4 4', c: BLUE }) + text(s.X(4), 124, 'X', { c: BLUE }) + [[v.X(31), 'Y'], [s.X(4), 'X']].map(([x, n]) => line([[x, v.Y(0) - 6], [x, 344]], { dash: '4 4', c: BLUE }) + text(x, 358, n, { c: BLUE })).join('') + text(150, 380, '图 7　正面', { c: GOLD }) + text(520, 380, '图 8　侧面', { c: GOLD }));
}
const wall = (v, pts, o = {}) => line(v.P(pts), { w: 5, ...o });
{
    const v = view(90, 270, 6);
    save('fig-09', 470, 292, '图 9：柜子的纵剖面', casters(v, 0, W) + box(v, 0, 2, W, ROOF, { fill: '#cbb891', w: 4 }) + box(v, -1.5, ROOF, W + 1.5, TOP, { fill: '#d3b67c', w: 2 }) + box(v, 2, 17, 9, 29, { fill: '#fff' }) + box(v, 39, 17, 46, 29, { fill: '#fff' })
        + wall(v, [[15, ROOF], [15, FLOOR], [W, FLOOR]]) + line(v.P([[15.6, 18.5], [26, 18.5]]), { c: GOLD, w: 5 }) + line(v.P([[36, 18.5], [47.4, 18.5]]), { c: GOLD, w: 5 }) + `<path d="M${f(v.X(24))} ${f(v.Y(18))}Q${f(v.X(31))} ${f(v.Y(11))} ${f(v.X(38))} ${f(v.Y(18))}" stroke="${GOLD}" stroke-width="1.6"/>`
        + box(v, 16, 10.4, 21, 16, { fill: '#a88f63' }) + box(v, 43, 10.4, 47, 14, { fill: '#a88f63' }) + box(v, 15.8, 19.5, 27, 31, { dash: '5 4', c: BLUE }) + line(v.P([[0, 9], [0, 29]]), { c: BLUE, w: 6 })
        + label(v, 5.5, 23, 'B') + label(v, 42.5, 23, 'D') + label(v, 7.5, 12.5, 'K') + label(v, 18.5, 13.2, 'L') + label(v, 45, 12.2, 'M') + label(v, 30, 6, 'O') + label(v, 21.4, 25, 'T', { c: BLUE }) + label(v, -4.5, 19, 'U', { c: BLUE }));
}
{
    const cut = (oy, up) => {
        const v = view(150, oy, 5.4), pivot = [DEPTH - .5, 31.5], shelf = up ? [[15, 20], [9, 29]] : [[28, 18.5], [17, 18.5]];
        return casters(v, 0, DEPTH) + box(v, 0, 2, DEPTH, ROOF, { fill: '#cbb891', w: 4 }) + box(v, DEPTH, 19, 39, 47, { fill: '#cbb891', w: 0, c: 'none' }) + box(v, DEPTH + .4, 22, DEPTH + 8, 47, { fill: '#e8dcbf', w: 0, c: 'none' }) + wall(v, [[39, 47], [39, 38], [34.5, 32], [34.5, 26], [32, 22], [32, 19]], { w: 3 }) + wall(v, [[39, 38], [39, 19]], { w: 2 }) + stoolSide(v)
            + box(v, -1.5, ROOF, DEPTH, TOP, { fill: '#d3b67c', w: 2 }) + wall(v, [[DEPTH, ROOF], [DEPTH, 47]]) + wall(v, [[0, FLOOR], [DEPTH, FLOOR]]) + wall(v, [[DEPTH, 20], [DEPTH, 34.5]], { c: '#e8dcbf', w: 5 })
            + (up ? line(v.P([pivot, [15, 20], [14.5, 14.5], [DEPTH - 1, 14.5]]), { close: 1, fill: '#fff', w: 0, c: 'none' }) : line(v.P([pivot, [22.5, 31.5], [22.5, 19], [DEPTH - .5, 19]]), { close: 1, fill: '#a88f63', w: 1, dash: '4 3' }))
            + line(v.P([pivot, up ? [15, 20] : [DEPTH - 1, 18.5]]), { w: 5, c: BLUE }) + line(v.P(shelf), { w: 5, c: GOLD }) + (up ? `<path d="M${f(v.X(23.5))} ${f(v.Y(31.5))}A40 40 0 0 0 ${f(v.X(12.5))} ${f(v.Y(24.5))}" stroke="${BLUE}" stroke-dasharray="4 4"/>` : '')
            + box(v, up ? 13 : 16, 10.4, up ? 18 : 28, up ? 14.4 : 16, { fill: '#a88f63' }) + (up ? box(v, .5, 3, DRAWER, 9, { fill: '#efdfb8' }) + label(v, 7.5, 6, 'G') : box(v, -11, 3, 4, 9, { fill: '#efdfb8' }) + label(v, -4, 6, 'G') + box(v, -12.5, 11, 0, 31, { fill: '#cdb27d' }) + label(v, -6.3, 21, 'C'))
            + label(v, 21.5, 6, 'O') + label(v, up ? 15.5 : 22, up ? 12.4 : 13.2, 'L') + (up ? label(v, 22, 19, 'S', { c: RED }) : label(v, 25.2, 26, 'R')) + label(v, 41.5, 28, 'E') + label(v, 34, 43, 'N') + label(v, DEPTH - 2.2, 33.6, 'Q', { c: BLUE }) + label(v, up ? 13 : 17.5, up ? 17.6 : 20.8, 'P', { c: BLUE });
    };
    save('fig-10-11', 520, 610, '图 10、图 11：假后壁放下与抬起', cut(282, false) + cut(576, true) + line([[20, 302], [500, 302]], { c: FAINT, w: 1 }) + text(440, 40, '图 10　假后壁放下', { c: GOLD }) + text(440, 330, '图 11　假后壁抬起', { c: GOLD }));
}
/* ---------- 12. Moves made on one winding ---------- */
{
    const X = 150, u = 7, rows = [63, 7, 3, 0];
    save('fig-winding', 660, 236, '图 12：每上一次发条走的步数', rows.map((n, i) => { const y = 46 + i * 42; return text(X - 14, y + 14, i ? '又一次' : '有一次', { a: 'end', s: 14 }) + Array.from({ length: n }, (_, k) => rect(X + k * u, y, u - 1.6, 20, { fill: i ? BLUE : GOLD, w: 0, r: 1 })).join('') + (n ? '' : line([[X, y - 2], [X, y + 22]], { c: RED, w: 3 })) + text(X + n * u + 10, y + 16, `${n} 步`, { a: 'start', b: 1, c: n ? INK : RED }); }).join('') + text(X, 26, '同样多的圈数，走的步数却是：', { a: 'start', s: 14, c: GOLD }));
}
/* ---------- 13. The whole routine ---------- */
{
    const v = view(120, 412, 5.2), b = view(120, 412, 5.2, true);
    const cap = (i, t, u) => text(245, 34, `${'一二三四五六七'[i]}　${t}`, { b: 1, s: 19 }) + text(245, 58, u, { s: 15, c: RED });
    const step = [
        cap(0, '开场以前，门都关着', '人已进柜，上身弯进大柜') + front(v, { pipe: 1, player: 1 }),
        cap(1, '打开 A 门，烛光从 B 门照进来', '小柜上半部没有东西挡光') + front(v, { a: 1, light: 'B', pipe: 1, player: 1 }),
        cap(2, '拿开蜡烛，锁上 B 门', '隔板 I 同时关上') + front(v, { a: 1, pipe: 1, player: 1 }),
        cap(3, '慢慢拉开抽屉，取出棋子', '人缩回小柜，坐到齿轮后面') + front(v, { a: 1, drawer: 1, pipe: 1, player: 2 }),
        cap(4, '打开大柜的 C 门和 D 门，再照蜡烛', '大柜果然是空的') + front(v, { a: 1, c: 1, light: 'D', drawer: 1, pipe: 1, player: 2 }),
        cap(5, '转过柜子，打开 E 门和 F 门', '人仍在小柜里，B 门已经锁好') + back(b, { player: 2 }) + label(b, 6, 27, 'B') + label(b, 42, 22, 'D') + label(b, 11, 30, 'E') + label(b, 28, 28.5, 'F'),
        cap(6, '关好门，上紧发条，开始下棋', '人移到大柜，头和左臂伸进木像') + front(v, { player: 3, arm: [[22, 45], [29, 42], [34, 38]] })
    ];
    assert.equal(step.length, 7);
    const k = frames(step, 24.5, 4);
    save('fig-sequence', 500, 432, '图 13：开门的七步与藏着的人的位置', k.body, k.css);
}

/* ---------- 14-19. The knight's tours ---------- */
const tours = JSON.parse(await readFile(new URL('./willis-tours.json', import.meta.url))).map(t => ({ ...t, path: t.path.split(' ').map(Number) }));
const hop = (c, a, b) => { const d = [Math.abs(a % c - b % c), Math.abs(Math.floor(a / c) - Math.floor(b / c))].sort(); return d[0] === 1 && d[1] === 2; };
for (const { n, cols, rows, path, closed } of tours) {
    assert.equal(path.length, cols * rows, `No. ${n}: length`); assert.equal(new Set(path).size, cols * rows, `No. ${n}: repeated square`);
    assert.ok(path.every((s, i) => s < cols * rows && (!i || hop(cols, path[i - 1], s))), `No. ${n}: not a knight's move`);
    assert.equal(hop(cols, path[0], path.at(-1)), closed, `No. ${n}: closed`);
}
assert.equal(tours.length, 38);
const board = (x, y, q, { cols, rows }) => rect(x, y, cols * q, rows * q, { fill: '#fff', w: 0, r: 0 }) + Array.from({ length: cols * rows }, (_, s) => (s % cols + Math.floor(s / cols)) % 2 ? `<rect x="${f(x + s % cols * q)}" y="${f(y + Math.floor(s / cols) * q)}" width="${f(q)}" height="${f(q)}" fill="${TINT}"/>` : '').join('') + rect(x, y, cols * q, rows * q, { w: 1.8, r: 0 });
const at = (x, y, q, cols) => s => [x + (s % cols + .5) * q, y + (Math.floor(s / cols) + .5) * q];
function tour(x, y, q, n) {
    const t = tours.find(t => t.n === n), p = t.path.map(at(x, y, q, t.cols));
    return board(x, y, q, t) + line(p, { close: t.closed, c: t.closed ? BLUE : INK, w: 1.7 }) + (t.closed ? '' : [p[0], p.at(-1)].map(([a, b]) => circle(a, b, q * .2, { fill: RED, c: RED, w: 0 })).join('')) + text(x + t.cols * q / 2, y - 8, `${n} 号${t.by ? `　${t.by}` : ''}`, { s: 14, c: GOLD });
}
{
    const q = 22, row = (y, list) => { const w = list.map(n => tours.find(t => t.n === n).cols * q), gap = (640 - w.reduce((a, b) => a + b)) / (list.length + 1); let x = gap; return list.map((n, i) => { const s = tour(x, y, q, n); x += w[i] + gap; return s; }).join(''); };
    save('plate-06', 640, 706, '骑士路线第 1 至 12 号', row(34, [1, 2, 3]) + row(182, [4, 5]) + row(286, [6, 7, 8]) + row(456, [9, 10]) + row(582, [11, 12]));
    save('plate-07', 640, 816, '骑士路线第 13 至 18、20、21 号', row(38, [13, 14]) + row(214, [15, 16]) + row(416, [17, 18]) + row(616, [20, 21]));
    const six = (name, list) => save(name, 640, 860, `骑士路线第 ${list[0]} 至 ${list.at(-1)} 号`, list.map((n, i) => tour(58 + i % 2 * 286, 40 + Math.floor(i / 2) * 276, 29.5, n)).join(''));
    six('plate-08', [22, 23, 24, 25, 26, 27]); six('plate-09', [28, 29, 30, 31, 32, 33]); six('plate-10', [34, 35, 36, 37, 38, 39]);
}
{
    const t = tours.find(t => t.n === 32), q = 46, x = 26, y = 26, go = at(x, y, q, 8), p = t.path.map(go), N = 64;
    const list = p.map(([a, b], i) => line(p.slice(0, i + 1), { c: BLUE, w: 2.4 }) + (i === N - 1 ? line([p[i], p[0]], { c: RED, w: 2.4, dash: '5 6' }) : '') + circle(a, b, 14, { fill: INK, c: '#fff', w: 2 }) + `<text x="${f(a)}" y="${f(b + 8)}" fill="#fff" text-anchor="middle" font-size="23">♞</text>` + text(488, 206, String(i + 1), { s: 54, b: 1, c: i === N - 1 ? RED : BLUE }) + (i === N - 1 ? text(488, 262, '再一步回到起点', { s: 14, c: RED }) : ''));
    const k = frames(list, 32, N - 1);
    save('fig-tour', 560, 420, '图 19：骑士走完 64 格并回到起点', board(x, y, q, t) + circle(...p[0], 6, { fill: RED, c: RED }) + text(488, 150, '已走过的格数', { s: 14, c: GOLD }) + text(488, 234, '共 64 格', { s: 14, c: GOLD }) + k.body, k.css);
}

/* ---------- Cover: the chess player over a knight's tour ---------- */
{
    const BG = '#1f2a30', CREAM = '#e9d8b4', C1 = '#69b7cf', C2 = '#e2705c', L = { c: CREAM, w: 2.8 };
    const grid = Array.from({ length: 17 }, (_, i) => `<path d="M0 ${40 * (i + 1)}H1280" stroke="${CREAM}" stroke-opacity=".05"/>`).join('');
    const X = 790, Y = 380, Wd = 370, H = 200, box = (x, y, w, h, o = {}) => rect(x, y, w, h, { c: CREAM, w: 2.8, fill: BG, r: 2, ...o });
    const figure = line([[868, Y - 18], [866, 296], [894, 270], [956, 270], [984, 296], [982, Y - 18]], { ...L, fill: BG }) + circle(925, 226, 27, { c: CREAM, w: 2.8, fill: BG }) + `<path d="M905 180Q907 152 925 152T945 180Z" fill="${C2}" stroke="${CREAM}" stroke-width="2.8"/><path d="M891 212C873 194 888 168 925 168S977 194 959 212Q925 200 891 212Z" fill="${BG}" stroke="${CREAM}" stroke-width="2.8"/><path d="M886 197Q918 191 948 171M918 204Q946 197 964 185" stroke="${CREAM}" stroke-width="1.8"/>` + line([[976, 300], [1040, 330], [1078, 348]], { c: CREAM, w: 18 }) + line([[976, 300], [1040, 330], [1078, 348]], { c: BG, w: 12.5 }) + line([[872, 304], [838, 344], [880, 352]], { c: CREAM, w: 18 }) + line([[872, 304], [838, 344], [880, 352]], { c: BG, w: 12.5 });
    const chest = box(X - 14, Y - 20, Wd + 28, 22) + box(X, Y, Wd, H) + box(X + 14, Y + 14, 94, 126) + box(X + 122, Y + 14, Wd - 136, 126) + box(X + 14, Y + 152, Wd - 28, 36) + [[X + 44, Y + 48, 21], [X + 80, Y + 72, 14], [X + 46, Y + 98, 13]].map(([a, b, r]) => circle(a, b, r, { c: C1, w: 2.6 }) + circle(a, b, 3, { c: C1, fill: C1 })).join('') + line([[X + 24, Y + 126], [X + 98, Y + 126]], { c: C1, w: 5 });
    const hidden = line([[X + 72, Y + 170], [X + 118, Y + 110], [X + 178, Y + 72]], { c: C2, w: 26, op: .9 }) + line([[X + 76, Y + 170], [X + 200, Y + 166], [X + 320, Y + 172]], { c: C2, w: 14, op: .9 }) + circle(X + 222, Y + 62, 22, { c: C2, fill: C2 });
    const chess = `<text x="1098" y="350" fill="${CREAM}" font-size="46" text-anchor="middle">♞</text>`;
    const t = (y, s, size, extra = '') => `<text x="90" y="${y}" fill="${CREAM}" font-family="${/^[A-Za-z]/.test(s) ? 'Georgia,serif' : 'Songti SC,Noto Serif CJK SC,Source Han Serif SC,serif'}" font-size="${size}"${extra}>${s}</text>`;
    save('cover', 1280, 720, '《自动下棋机解析》封面，右侧为坐在柜子后面的下棋木像，柜子里藏着一个人', `<rect width="1280" height="720" fill="${BG}"/>` + grid + figure + chest + hidden + chess
        + t(314, '自动下棋机解析', 66, ' font-weight="700"') + `<rect x="92" y="355" width="80" height="4" fill="${CREAM}"/>` + t(404, 'An Attempt to Analyse', 25, ' font-style="italic"') + t(436, 'the Automaton Chess Player', 25, ' font-style="italic"') + t(500, '罗伯特·威利斯 著', 26) + t(540, '臧宇航 译', 26) + t(590, '1821 年原著', 22, ' opacity=".72"'));
}

await mkdir(OUT, { recursive: true });
await Promise.all(Object.entries(files).map(([name, svg]) => writeFile(new URL(`${name}.svg`, OUT), svg)));
console.log(`${Object.keys(files).length} figures, ${tours.length} tours checked`);
