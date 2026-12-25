// Draws every figure in the translation of Babbage's "On a Method of Expressing by Signs the Action of Machinery" (1826).
// The eight-day clock's notation is plotted from mechanical-notation.json, measured from Plate IX of the original.
// Run `node scripts/mechanical-notation-figures.mjs` after a change; the SVG files are committed.
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const OUT = new URL('../static/imgs/translation/mechanical-notation/', import.meta.url);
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

const { parts, arrows, marks } = JSON.parse(await readFile(new URL('./mechanical-notation.json', import.meta.url)));
const P = i => parts[i], LIGHT = '#d8ccb2';

/* ---------- Checks: the wheel train must agree with the velocities printed on the plate ---------- */
const num = s => { const m = /^(\d+)(?:\/(\d+))?(½|¾)?$/.exec(s); return +m[1] / (+m[2] || 1) + (m[3] === '½' ? .5 : m[3] === '¾' ? .75 : 0); };
let meshes = 0;
for (const [a, b, kind] of arrows) {
    if (a >= 40 || b >= 40 || !P(a).angular || !P(b).angular) continue;
    const ratio = kind === 'D' && P(a).teeth && P(b).teeth ? P(a).teeth / P(b).teeth : 1;
    assert.ok(Math.abs(num(P(a).angular) * ratio - num(P(b).angular)) < 1e-9, `${P(a).en} -> ${P(b).en}`);
    meshes++;
}

/* ---------- Signs ---------- */
// An arrow of one of the kinds P, D, F, I, R (Babbage's five) or X (dotted throughout, used on the plates but not explained).
function arrow(x0, y0, x1, y1, kind, o = {}) {
    const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, at = (d, e = 0) => [x0 + ux * d - uy * e, y0 + uy * d + ux * e], w = o.w || 1.5, h = o.h || 7, c = o.c || INK;
    const dots = `${w * .01} ${w * 2.6}`, S = (a, b, dash) => line([at(a), at(b)], { w: dash === dots ? w * 1.35 : w, c, dash });
    let s = line([at(L - h, h * .55), at(L), at(L - h, -h * .55)], { w, c });
    if (kind === 'P') s += S(0, L) + line([at(Math.min(6, L * .2), h * .6), at(Math.min(6, L * .2), -h * .6)], { w, c });
    if (kind === 'D') s += S(0, L);
    if (kind === 'F') s += S(0, L, `${w * 5} ${w * 2.6} ${w * .01} ${w * 2.6}`);
    if (kind === 'I') s += S(0, L / 2) + S(L / 2 + w * 2, L, dots);
    if (kind === 'X') s += S(0, L, dots);
    if (kind === 'R') s += S(0, L, dots) + line([at(h * .4), at(h * .4, h * .9), at(h * 1.6)], { w, c });
    return s;
}
const vtext = (x, bottom, s, o = {}) => { const g = o.g || 14, cs = [...s]; return cs.map((ch, i) => /[（）]/.test(ch) ? `<text transform="translate(${f(x - (o.s || 13) * .1)} ${f(bottom - (cs.length - i) * g + 3)}) rotate(90)" fill="${o.c || INK}" font-size="${o.s || 13}">${ch}</text>` : text(x, bottom - (cs.length - 1 - i) * g, ch, { s: o.s || 13, c: o.c, b: o.b })).join(''); };

/* ---------- Figure 1: indicating lines ---------- */
{
    const ids = [5, 6, 7, 8, 9], X = i => 210 + i * 84, top = 176, R = [210, 244, 278];
    let s = text(66, 96, '零件名称', { s: 14, c: GOLD }) + [['图纸字母', 'sign'], ['齿数', 'teeth'], ['角速度', 'angular']].map(([n, k], r) => text(66, R[r] - 11, n, { s: 14, c: GOLD }) + ids.map((id, i) => P(id)[k] ? rect(X(i) - 20, R[r] - 28, 40, 24, { c: PAPER, fill: PAPER }) + text(X(i), R[r] - 11, P(id)[k], { s: 16 }) : '').join('')).join('');
    const lines = ids.map((_, i) => line([[X(i), top], [X(i), 400]], { c: FAINT, w: 1.2 })).join('');
    const rows = [top, ...R].map(y => line([[20, y], [600, y]], { c: GOLD, w: 1 })).join('');
    const names = ids.map((id, i) => vtext(X(i), top - 10, id === 9 ? '中心轮' : P(id).zh.replace(/（.*/, ''), { s: 15, g: 18 })).join('');
    const ar = arrows.filter(([a, b]) => ids.includes(a) && ids.includes(b)).map(([a, b, k], i) => arrow(X(a - 5), 298 + (3 - i) * 26, X(b - 5), 298 + (3 - i) * 26, k)).join('');
    save('fig-lines', 620, 440, '图 1：五条指示线', lines + rows + names + s + ar + text(66, 344, '运动的来源', { s: 14, c: GOLD }) + text(378, 424, '每条竖线是一个零件的指示线', { s: 14, c: RED }));
}

/* ---------- Figure 2: the five arrows ---------- */
save('fig-arrows', 560, 270, '图 2：五种箭头', ['P', 'D', 'F', 'I', 'R'].map((k, i) => arrow(60, 40 + i * 48, 250, 40 + i * 48, k, { w: 2.2, h: 12 }) + text(300, 45 + i * 48, ['固定相连', '始终带动', '紧摩擦', '时动时停', '棘轮相连'][i], { a: 'start', s: 17 })).join(''));

/* ---------- Figure 3: adjustments ---------- */
{
    const v = (x, y0 = 46, y1 = 190) => line([[x, y0], [x, y1]], { w: 1.6 });
    let s = [50, 76, 102].map(x => v(x)).join('') + line([[36, 120], [64, 120]], { w: 2, c: RED });
    s += [180, 210, 240, 270].map(x => v(x)).join('') + text(180, 38, 'A') + text(270, 38, 'D') + line([[172, 150], [270, 150]], { w: 2, c: RED });
    s += [360, 392, 424, 456, 488, 520].map((x, i) => v(x) + text(x, 38, 'ABCDEF'[i])).join('');
    s += circle(360, 100, 14, { c: RED, fill: PAPER, w: 2 }) + line([[360, 86], [360, 100], [374, 100]], { w: 2, c: RED }) + line([[374, 100], [456, 100]], { w: 2, c: RED }) + circle(520, 154, 16, { c: RED, fill: PAPER, w: 2 }) + text(520, 159, '60', { s: 14 }) + line([[504, 154], [424, 154]], { w: 2, c: RED });
    s += text(76, 222, '零件自身', { s: 14, c: GOLD }) + text(225, 222, '两零件的距离', { s: 14, c: GOLD }) + text(440, 222, '两零件的角度', { s: 14, c: GOLD });
    save('fig-adjust', 560, 244, '图 3：三种调整的符号', s);
}

/* ---------- Figure 4: the ten rules ---------- */
{
    const cw = 124, ch = 196, cell = (n, title, draw) => { const x = 10 + (n % 5) * cw, y = 10 + Math.floor(n / 5) * ch; return rect(x + 3, y + 3, cw - 6, ch - 6, { c: LIGHT, w: 1, fill: '#fff' }) + text(x + 12, y + 22, String(n + 1), { a: 'start', b: 1, c: RED }) + text(x + cw / 2 + 4, y + ch - 14, title, { s: 13.5, c: GOLD }) + draw(x + cw / 2, y + 34); };
    const ind = (x, y) => line([[x, y], [x, y + 124]], { c: FAINT, w: 1.2 }), m = (x, a, b, dot) => line([[x, a], [x, b]], { w: dot ? 2.6 : 2, dash: dot ? '.01 6' : undefined });
    const cells = [
        ['运动', (x, y) => ind(x, y) + m(x + 7, y + 20, y + 104)],
        ['从右向左', (x, y) => ind(x, y) + m(x + 7, y + 20, y + 84) + arrow(x + 24, y + 112, x - 24, y + 112, 'D', { c: BLUE })],
        ['从左向右', (x, y) => ind(x, y) + m(x - 7, y + 20, y + 84) + arrow(x - 24, y + 112, x + 24, y + 112, 'D', { c: BLUE })],
        ['方向相反', (x, y) => ind(x, y) + m(x - 7, y + 14, y + 54) + m(x + 7, y + 66, y + 110)],
        ['匀速', (x, y) => ind(x, y) + m(x - 7, y + 20, y + 104)],
        ['变速', (x, y) => ind(x, y) + `<path d="M${x + 2} ${y + 8}Q${x + 26} ${y + 32} ${x + 2} ${y + 56}M${x - 2} ${y + 66}Q${x - 26} ${y + 90} ${x - 2} ${y + 114}" stroke="${INK}" stroke-width="2"/>`],
        ['起止不定', (x, y) => [-34, 0, 34].map((d, i) => ind(x + d, y) + m(x + d + 7, y + 20, y + 84) + line([[x + d, y + [20, 84, 52][i]], [x + d + 7, y + [20, 84, 52][i]]], { w: 2 }) + text(x + d + 3, y + 112, ['终不定', '始不定', '皆不定'][i], { s: 10.5, c: BLUE })).join('')],
        ['静止', (x, y) => ind(x, y) + m(x - 7, y + 12, y + 54, 1) + m(x + 7, y + 66, y + 112, 1)],
        ['开与闭', (x, y) => ind(x, y) + m(x + 7, y + 12, y + 50, 1) + m(x - 7, y + 68, y + 110, 1) + text(x + 24, y + 36, '开', { s: 12, c: BLUE }) + text(x - 24, y + 94, '闭', { s: 12, c: BLUE })],
        ['三个位置', (x, y) => ind(x, y) + [-6, 6].map(d => m(x + d, y + 2, y + 12) + m(x + d, y + 18, y + 34, 1) + m(x + d, y + 66, y + 76) + m(x + d, y + 82, y + 96, 1)).join('') + m(x + 14, y + 36, y + 44) + m(x + 14, y + 50, y + 64, 1) + m(x - 14, y + 98, y + 106) + m(x - 14, y + 112, y + 124, 1) + text(x + 30, y + 26, '中', { s: 12, c: BLUE }) + text(x + 34, y + 56, '右', { s: 12, c: BLUE }) + text(x - 34, y + 114, '左', { s: 12, c: BLUE })]
    ];
    save('fig-rules', 640, 412, '图 4：十条规则的画法', cells.map(([t, d], i) => cell(i, t, d)).join(''));
}

/* ---------- Plates VII and VIII ---------- */
function gear(x, y, n, m, o = {}) {
    const r = n * m / 2, pts = [], a0 = o.a || 0, A = i => a0 + i * 2 * Math.PI / n;
    for (let i = 0; i < n; i++) for (const [d, q] of [[-.3, -.55], [-.14, .5], [.14, .5], [.3, -.55]]) pts.push([x + (r + q * m * 1.5) * Math.cos(A(i + d)), y + (r + q * m * 1.5) * Math.sin(A(i + d))]);
    const spokes = o.solid ? '' : [0, 1, 2, 3].map(i => { const t = a0 + .4 + i * Math.PI / 2; return line([[x + Math.cos(t) * r * .16, y + Math.sin(t) * r * .16], [x + Math.cos(t) * r * .84, y + Math.sin(t) * r * .84]], { c: o.c || GOLD, w: 2.5 }); }).join('') + circle(x, y, r * .84, { c: o.c || GOLD, w: 1 }) + circle(x, y, r * .16, { c: o.c || GOLD, w: 1 });
    return line(pts, { close: 1, w: 1, c: o.stroke || INK, fill: o.fill || WOOD, x: ` fill-opacity="${o.op ?? .55}"` }) + spokes;
}
{
    const m = 2.5, place = (x, y, list) => { const out = [[x, y]]; for (const [n, a] of list) { const d = (n + 8) * m / 2, t = a * Math.PI / 180, [px, py] = out.at(-1); out.push([px + d * Math.cos(t), py + d * Math.sin(t)]); } return out; };
    const T = place(650, 400, [[96, -128], [64, -42], [60, -118]]), S = place(215, 416, [[84, -100], [64, -40], [48, -112], [48, -30]]);
    const train = (pos, n, sg, pin) => pos.map(([x, y], i) => gear(x, y, n[i], m, { fill: i % 2 ? ROBE : WOOD })).join('') + pos.map(([x, y], i) => i ? gear(x, y, 8, m, { fill: '#c99a4b', solid: 1, op: 1 }) : '').join('');
    const cone = ([x, y]) => [34, 26, 18, 10].map(r => circle(x, y, r, { fill: '#e8d6b0', w: 1.1 })).join('');
    const drum = (x, y) => circle(x, y, 74, { fill: '#efe2c4', w: 1.6 }) + `<path d="M${Array.from({ length: 200 }, (_, i) => { const a = i * .19, r = 12 + i * .27; return `${f(x + r * Math.cos(a))} ${f(y + r * Math.sin(a))}`; }).join('L')}" stroke="${GOLD}" stroke-width="1.4"/>`;
    let s = drum(215, 640) + drum(650, 640) + line([[181, 416], [141, 640]], { c: DARK, w: 3 }) + line([[616, 400], [576, 640]], { c: DARK, w: 3 });
    s += train(T, [96, 64, 60, 60]) + train(S.slice(0, 4), [84, 64, 48, 48]) + cone(T[0]) + cone(S[0]);
    const pins = Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + .2, r = 64 * m / 2 * .92; return circle(S[1][0] + r * Math.cos(a), S[1][1] + r * Math.sin(a), 3.6, { fill: RED, c: RED }); }).join('');
    const [fx, fy] = S[4];
    s += pins + rect(fx - 40, fy - 13, 80, 26, { fill: ROBE, r: 3 }) + gear(fx, fy, 8, m, { fill: '#c99a4b', solid: 1, op: 1 });
    const lab = (x, y, a, t, tx, ty) => tag(x, y, a) + text(tx, ty, t, { s: 13, a: 'start' });
    s += lab(650, 400, 'E', '大轮 96', 726, 516) + lab(...T[1], 'G', '中心轮 64', T[1][0] - 152, T[1][1] + 5) + lab(...T[2], 'H', '第二轮 60', T[2][0] + 78, T[2][1] + 4) + lab(...T[3], 'I', '擒纵轮 60', T[3][0] + 78, T[3][1] + 4);
    s += lab(...S[0], 'F', '报时圆锥轮的齿轮 84', 20, 534) + lab(...S[1], 'P', '销轮 64', S[1][0] - 146, S[1][1] + 5) + lab(...S[2], 'Q', '翻转轮 48', S[2][0] + 66, S[2][1] + 4) + lab(...S[3], 'R', '横轮 48', S[3][0] - 122, S[3][1] + 4) + lab(fx, fy, 'S', '风叶', fx + 46, fy + 5);
    s += tag(215, 640, 'D') + tag(650, 640, 'C') + text(215, 742, '报时发条盒', { c: GOLD }) + text(650, 742, '走时发条盒', { c: GOLD }) + text(432, 742, '数字为齿数；重叠处的小齿轮都是 8 齿', { s: 13 });
    save('plate-07', 860, 760, '图 5：八日钟的走时轮系和报时轮系', s);
}
{
    const C = [370, 330], G = [424, 276], rk = [236, 420], m = 1.944, steel = '#cfd6d6';
    const bar = (pts, w = 12, c = steel) => line(pts, { w: w + 3, c: INK }) + line(pts, { w, c });
    const polar = (o, r, a) => [o[0] + r * Math.cos(a), o[1] + r * Math.sin(a)];
    // The snail: twelve steps, one for each hour.
    const snail = []; for (let i = 0; i < 12; i++) for (const d of [0, 1]) snail.push(polar(C, 22 + i * 3, (i + d) * Math.PI / 6 - Math.PI * .5));
    let s = gear(...G, 40, m, { fill: ROBE, op: 1 }) + gear(...C, 72, m, { fill: WOOD, op: 1, solid: 1 }) + line(snail, { close: 1, fill: '#e2b27e', w: 1.4 }) + circle(...C, 9, { fill: '#fff' });
    // The rack: twelve teeth on an arc about its pivot.
    const R0 = 190, a = i => (-118 + i * 3.4) * Math.PI / 180, arc = [];
    for (let i = 0; i < 12; i++) arc.push(polar(rk, R0, a(i)), polar(rk, R0 + 11, a(i) + .002)); arc.push(polar(rk, R0, a(12)));
    const inner = [polar(rk, R0 - 16, a(12.4)), ...Array.from({ length: 13 }, (_, i) => polar(rk, R0 - 16, a(12 - i))), polar(rk, R0 - 16, a(-1.4)), polar(rk, R0, a(-1.4))];
    s += `<path d="M150 392Q160 490 200 470T${rk[0]} ${rk[1]}" stroke="${INK}" stroke-width="2.5"/>` + bar([rk, [186, 330], polar(rk, R0 - 10, a(1))], 11) + line([...arc, ...inner], { close: 1, fill: steel, w: 1.5 }) + bar([rk, [342, 394]], 10) + circle(...rk, 9, { fill: '#fff' });
    // Hawk's bill, gathering pallet, warning piece.
    const tip = polar(rk, R0 + 3, a(5.5));
    s += bar([[78, 176], [180, 172], [330, 142]], 11) + line([[tip[0] - 14, 176], [tip[0] - 2, tip[1]], [tip[0] + 10, 172]], { close: 1, fill: steel }) + circle(78, 176, 8, { fill: '#fff' });
    const gp = [272, 196]; s += bar([gp, polar(rk, R0 + 7, a(9.4))], 7, '#e2b27e') + circle(...gp, 7, { fill: '#fff' });
    s += bar([[318, 192], [318, 166], [510, 150]], 9, '#c7d6da') + bar([[510, 150], [470, 246]], 10, '#c7d6da') + circle(510, 150, 9, { fill: '#fff' });
    const pin = polar(G, 32, -.35); s += circle(...pin, 5, { fill: RED, c: RED });
    const L = (x, y, t, n, tx, ty, an = 'start') => tag(x, y, t) + text(tx, ty, n, { s: 14, a: an });
    s += L(402, 392, 'i', '时轮 72', 420, 412) + L(...C, 'l', '蜗形轮', 450, 340) + L(...G, 'g', '过轮 40', 470, 296) + L(124, 252, 'm', '齿条，12 齿', 28, 282) + L(290, 408, 'n', '齿尾', 300, 436) + L(152, 440, 'o', '弹簧', 100, 446) + L(116, 156, 'q', '鹰嘴', 100, 134) + L(258, 218, 's', '拨齿爪', 284, 212) + L(340, 184, 'w', '预报杆', 380, 142) + tag(510, 128, 'u') + tag(506, 206, 'V') + text(464, 270, '← 过轮上的销钉', { s: 13, a: 'start', c: RED });
    save('plate-08', 600, 500, '图 6：八日钟的报时机构', s);
}

/* ---------- Plate IX and an excerpt: the eight-day clock ---------- */
const half = (x, y0, y1, side, r) => `<path d="M${f(x)} ${f(y0)}C${f(x + side * r)} ${f(y0 + (y1 - y0) * .18)} ${f(x + side * r)} ${f(y1 - (y1 - y0) * .18)} ${f(x)} ${f(y1)}" stroke="${INK}" stroke-width="1.5"/>`;
// Motion of part `i` between seconds t0 and t1 after four o'clock; X its line, Y the time scale, d the distance of the marks.
function motion(i, x, Y, t0, t1, d, w) {
    let s = ''; const seg = (side, a, b, dot) => { const p = Math.max(a, t0), q = Math.min(b, t1); if (q > p) s += line([[x + side * d, Y(p)], [x + side * d, Y(q)]], { w: dot ? w * 1.4 : w, dash: dot ? `.01 ${f(w * 2.6)}` : undefined }); };
    for (let k = t0 - 1; k <= t1; k++) {
        if (i === 1 || i === 2) { if (k >= t0 && k < t1) s += half(x, Y(k), Y(k + .5), 1, d * 2.6) + half(x, Y(k + .5), Y(k + 1), -1, d * 2.6); }
        else if (i === 3) seg(1, k - .13, k + .12);
        else if (i === 4) seg(-1, k + .29, k + .86);
        else if ((i >= 5 && i <= 24) && P(i)) seg(-1, k + .1, k + .31);
    }
    for (const m of marks) if (m.part === i) for (const [a, b] of m.runs) seg(m.side === 'L' ? -1 : 1, a, b, m.dotted);
    return s;
}
{
    const X = i => 150 + i * 24, right = X(50), top = 46, names = 214, secs = 20;
    const rows = [['字母', 26], ['齿数', 26], ['直线速度', 26], ['角速度', 40], ['相对角速度', 40], ['运动的来源', 330], ['调整', 64]];
    let y = names, s = '', at = {}; for (const [n, h] of rows) { at[n] = [y, y + h]; y += h; }
    const T0 = y, Y = t => T0 + (t + 12) * secs, end = Y(38);
    const live = parts.map((p, i) => i).filter(i => P(i));
    s += live.map(i => line([[X(i), names], [X(i), end]], { c: LIGHT, w: 1 })).join('');
    for (let t = -11; t < 38; t++) s += line([[126, Y(t)], [right, Y(t)]], { c: LIGHT, w: .7 });
    s += [names, ...Object.values(at).map(v => v[1]), end].map(v => line([[14, v], [right, v]], { c: DARK, w: 1.2 })).join('') + line([[126, names], [126, end]], { c: DARK, w: 1 }) + line([[14, names], [14, end]], { c: DARK, w: 1 }) + line([[right, names], [right, end]], { c: DARK, w: 1 });
    for (const [n] of rows) s += text(70, (at[n][0] + at[n][1]) / 2 + 5, n, { s: 14, c: GOLD });
    for (const i of live) {
        if (i !== 48 && i !== 49 && i !== 47) s += vtext(X(i), names - 8, P(i).zh, { s: 12.5, g: 13 });
        for (const [k, n] of [['sign', '字母'], ['teeth', '齿数'], ['angular', '角速度'], ['comparative', '相对角速度']]) if (P(i)[k]) {
            const yy = (at[n][0] + at[n][1]) / 2, [a, b] = P(i)[k].split('/');
            s += rect(X(i) - 11, yy - (b ? 17 : 9), 22, b ? 34 : 18, { c: PAPER, fill: PAPER }) + (b ? text(X(i), yy - 3, a, { s: 12 }) + line([[X(i) - 8, yy + 1], [X(i) + 8, yy + 1]], { w: .8 }) + text(X(i), yy + 13, b, { s: 12 }) : text(X(i), yy + 4.5, a, { s: a.length > 3 ? 10 : 13 }));
        }
        (P(i).adjust ? P(i).adjust.split(' ') : []).forEach((a, k) => { const yy = at['调整'][0] + 18 + (a[0] === 'P' ? 28 : a === '4' ? 28 : k * 28); s += (a[0] === 'P' ? rect(X(i) - 10, yy - 9, 20, 18, { c: PAPER, fill: PAPER }) : circle(X(i), yy, 10, { fill: PAPER, w: 1.2 })) + text(X(i), yy + 4.5, a, { s: 13 }); });
        s += motion(i, X(i), Y, -12, 38, 4, 1.6);
    }
    s += vtext(X(48), names - 8, '预报杆', { s: 12.5, g: 13 });
    const O = at['运动的来源'][0]; for (const [a, b, k, lane] of arrows) { const yy = O + 14 + (9330 - lane) / 3.1; s += arrow(X(a), yy, X(b), yy, k, { w: 1.4, h: 6 }); }
    for (const [a, b, n] of [[0, 20, '走时部分'], [22, 24, '读数部分'], [26, 49, '报时与打簧部分']]) s += line([[X(a) - 6, 34], [X(a) - 6, 28], [X(b) + 6, 28], [X(b) + 6, 34]], { c: GOLD, w: 1.4 }) + text((X(a) + X(b)) / 2, 20, n, { s: 15, c: GOLD });
    for (let t = -12; t <= 38; t++) s += text(120, Y(t) + (t === -12 ? 13 : t === 38 ? -2 : 5), t === 0 ? '4 时 0 分 0 秒' : t === -12 ? '3 时 59 分 48 秒' : `${t < 0 ? 60 + t : t} 秒`, { a: 'end', s: 12, c: t === 0 ? RED : INK, b: t === 0 });
    save('plate-09', right + 16, end + 16, '图 7：八日钟的机械记号', s);
}
{
    const ids = [1, 5, 28, 34, 40, 41, 45, 46], X = i => 130 + i * 62, top = 118, Y = t => top + (t - 5) * 74, end = Y(10);
    let s = ids.map((id, i) => line([[X(i), top], [X(i), end]], { c: FAINT, w: 1.1 }) + vtext(X(i), top - 10, { 5: '擒纵轮', 28: '风叶齿轮', 40: '钟锤轴' }[id] || P(id).zh, { s: 14.5, g: 17 })).join('');
    for (let t = 5; t <= 10; t++) s += line([[84, Y(t)], [X(7) + 26, Y(t)]], { c: t === 7 ? RED : LIGHT, w: t === 7 ? 1.8 : 1 }) + text(74, Y(t) + 5, `${t} 秒`, { a: 'end', s: 14, c: t === 7 ? RED : INK, b: t === 7 });
    s += ids.map((id, i) => motion(id, X(i), Y, 5, 10, 8, 2.4)).join('') + text(X(4.5), Y(7.5) - 2, '敲钟', { s: 14, c: RED, b: 1 });
    save('fig-seven', 610, end + 22, '图 8：四点零七秒前后的记号', s);
}

/* ---------- Plate X: the hydraulic ram ---------- */
const WATER = '#bcd9e4', IRON = '#8d8069';
// State: great valve open?, injection valve open?, air valve open?, flow of the water.
function ram(o, k = '', letters = true) {
    const pipe = 'M60 40V300Q60 420 180 420H560Q600 420 600 385T560 350H540V322H484V350H350V322H270V350H190Q130 350 130 290V40', level = o.level ?? 176;
    let s = `<path d="${pipe}" stroke="${IRON}" stroke-width="12" fill="${WATER}"/><path d="M60 40H130" stroke="${PAPER}" stroke-width="14"/><path d="M60 52q9 -7 17.500 0t17.500 0t17.500 0t17.500 0" stroke="${BLUE}" stroke-width="2"/>`;
    s += `<rect x="276" y="312" width="68" height="16" fill="${WATER}"/><rect x="490" y="296" width="44" height="34" fill="${WATER}"/>`;
    s += circle(512, 190, 112, { c: IRON, w: 11, fill: '#fff' }) + `<path d="M${f(512 - Math.sqrt(106 ** 2 - (level - 190) ** 2))} ${level}A106 106 0 0 0 494 294.500H530A106 106 0 0 0 ${f(512 + Math.sqrt(106 ** 2 - (level - 190) ** 2))} ${level}Z" fill="${WATER}"/>` + line([[406 + 6, level], [618 - 6, level]].map(([x, y]) => [Math.max(512 - Math.sqrt(106 ** 2 - (level - 190) ** 2), Math.min(x, 512 + Math.sqrt(106 ** 2 - (level - 190) ** 2))), y]), { c: BLUE, w: 1.6 });
    s += `<rect x="494" y="282" width="36" height="46" fill="${WATER}"/>` + line([[490, 296], [490, 328]], { c: IRON, w: 8 }) + line([[534, 296], [534, 328]], { c: IRON, w: 8 });
    s += rect(502, 14, 20, 230, { fill: WATER, c: IRON, w: 3 });
    // Great valve: a plug that drops into the pipe when open.
    const gy = o.great ? 30 : 0; s += line([[262, 318], [276, 230], [344, 230], [358, 318]], { c: IRON, w: 5 }) + line([[310, 222 + gy], [310, 330 + gy]], { c: INK, w: 3 }) + line([[288, 316 + gy], [332, 316 + gy], [340, 344 + gy], [280, 344 + gy]], { close: 1, fill: DARK, w: 1.4 });
    if (o.great) s += [[266, 322, 240, 282], [274, 312, 254, 262], [354, 322, 380, 282], [346, 312, 366, 262]].map(([a, b, c, d]) => `<path d="M${a} ${b}Q${(a + c) / 2} ${d - 8} ${c} ${d + 14}" stroke="${BLUE}" stroke-width="3"/>`).join('');
    const cy = o.inject ? -20 : 0; s += line([[498, 334 + cy], [526, 334 + cy], [520, 352 + cy], [504, 352 + cy]], { close: 1, fill: DARK, w: 1.4 }) + line([[512, 334 + cy], [512, 304 + cy]], { w: 3 });
    s += line([[594, 385], [612, 385]], { c: PAPER, w: 7 }) + line(o.air ? [[588, 376], [574, 394]] : [[590, 374], [590, 396]], { c: o.air ? RED : DARK, w: 5 });
    const F = (x0, y0, x1, y1, w = 4) => arrow(x0, y0, x1, y1, 'D', { c: BLUE, w, h: 13 });
    if (o.flow === 'out') s += F(95, 130, 95, 230) + F(170, 386, 262, 386);
    if (o.flow === 'in') s += F(95, 130, 95, 230) + F(340, 392, 470, 392) + F(480, 372, 498, 318, 3);
    if (o.flow === 'back') s += F(440, 386, 340, 386) + F(95, 230, 95, 150) + arrow(650, 385, 616, 385, 'D', { c: RED, w: 3, h: 10 }) + [[560, 372], [552, 392], [540, 378]].map(([x, y]) => circle(x, y, 3.5, { c: RED, fill: '#fff', w: 1.4 })).join('');
    s += arrow(512, 90, 512, 30, 'D', { c: BLUE, w: 2.5, h: 9 });
    if (letters) s += [[95, 90, 'A'], [310, 206, 'B'], [560, 320, 'C'], [450, 140, 'D'], [544, 40, 'E'], [622, 412, 'F']].map(([x, y, l]) => circle(x, y, 13, { fill: '#fff', c: GOLD, w: 1.4 }) + text(x, y + 6, l, { s: 17, b: 1 })).join('');
    return s;
}
const RAM = [...'AAABCDEF'];
// Marks from the lower half of Plate X; time runs from 0 to 1 in one cycle. [column, side, from, to, dotted]
const RM = [[3, 1, 0, .1], [3, 1, .12, .7, 1], [3, -1, .71, .765], [3, -1, .78, 1, 1], [3, 1, 1.01, 1.05], [3, 1, 1.07, 1.25, 1], [4, -1, .01, .69, 1], [4, 1, .69, .9], [4, -1, .905, .94], [4, -1, .96, 1.25, 1], [5, 1, 0, 1.25], [5, -1, .69, .945], [6, 1, 0, 1.25], [7, -1, .01, .94, 1], [7, 1, .945, 1], [7, -1, 1.02, 1.25, 1]];
function ramMarks(X, Y, d, w) {
    const curve = pts => `<path d="M${pts}" stroke="${INK}" stroke-width="${w}"/>`, p = (x, y) => `${f(x)} ${f(y)}`;
    return RM.map(([c, side, a, b, dot]) => line([[X(c) + side * d, Y(a)], [X(c) + side * d, Y(b)]], { w: dot ? w * 1.4 : w, dash: dot ? `.01 ${f(w * 2.7)}` : undefined })).join('')
        + curve(`${p(X(2), Y(0))}C${p(X(2) + d * 2, Y(.25))} ${p(X(2) + d * 3.8, Y(.45))} ${p(X(2) + d * 3.8, Y(.62))}C${p(X(2) + d * 3.8, Y(.7))} ${p(X(2) + d * 2.4, Y(.755))} ${p(X(2), Y(.75))}`) + curve(`${p(X(2) - d * 1.4, Y(.92))}Q${p(X(2) - d, Y(.97))} ${p(X(2), Y(1))}`) + line([[X(2), Y(1)], [X(2) + d * 1.9, Y(1.24)]], { w }) + curve(`${p(X(0) + 1, Y(.75))}Q${p(X(0) + d * .6, Y(.88))} ${p(X(0) + (X(1) - X(0)) * .84, Y(.93))}`);
}
save('plate-10', 680, 446, '图 9：水锤泵的剖面', ram({ great: false }));
{
    const xs = [118, 158, 232, 302, 372, 442, 512, 582, 652, 722], X = i => xs[i], top = 150, O = 184, Y0 = 344, Y = t => Y0 + t * 230, end = Y(1.28);
    let s = xs.map((x, i) => line([[x, top], [x, end]], { c: FAINT, w: 1.1 })).join('') + [[top, 1.2], [O, 1.2], [Y0, 2.6], [Y(1), 2.6]].map(([y, w]) => line([[84, y], [750, y]], { c: DARK, w })).join('');
    s += [['大阀门', 3], ['注入阀', 4], ['空气弹簧', 5], ['上升的水', 6], ['进气阀', 7], ['重力', 8], ['大气压力', 9]].map(([n, i]) => vtext(X(i), top - 12, n, { s: 15, g: 18 })).join('') + text(175, 118, '供水管里的水') + line([[110, 140], [110, 132], [240, 132], [240, 140]], { c: GOLD });
    s += RAM.map((l, i) => rect(X(i) - 11, top + 6, 22, 22, { c: PAPER, fill: PAPER }) + text(X(i), top + 23, l, { s: 17 })).join('');
    s += [[8, 2, 'X', 0], [2, 3, 'X', 1], [8, 3, 'X', 1], [1, 4, 'X', 2], [5, 4, 'X', 2], [8, 4, 'X', 3], [1, 5, 'X', 4], [5, 6, 'P', 5], [9, 7, 'X', 5]].map(([a, b, k, r]) => arrow(X(a), O + 16 + r * 25, X(b) + (X(a) > X(b) ? 1 : -1), O + 16 + r * 25, k, { w: 1.6, h: 8 })).join('');
    s += ramMarks(X, Y, 9, 2) + [['闭', 3, -1], ['开', 3, 1], ['闭', 4, -1], ['开', 4, 1]].map(([n, i, d]) => text(X(i) + d * 13, end + 20, n, { s: 14, c: BLUE })).join('') + vtext(X(5) - 13, end + 48, '上紧', { s: 14, g: 16, c: BLUE }) + vtext(X(5) + 13, end + 48, '作用', { s: 14, g: 16, c: BLUE });
    s += text(56, O + 82, '来源', { s: 14, c: GOLD }) + text(56, Y(.5), '一个', { s: 14, c: GOLD }) + text(56, Y(.5) + 18, '循环', { s: 14, c: GOLD });
    save('plate-10-notation', 770, end + 64, '图 10：水锤泵的机械记号', s);
}
{
    const steps = [['一　水从大阀门流出，越流越快', { great: 1, flow: 'out' }, 0, .7], ['二　大阀门关上，水冲开阀门 C', { inject: 1, flow: 'in', level: 170 }, .7, .9], ['三　空气的弹力把阀门 C 压回去', { level: 164 }, .9, .94], ['四　水往回一退，空气从 F 进来', { air: 1, flow: 'back', level: 168 }, .94, 1], ['五　大阀门落下，从头再来', { great: 1, level: 176 }, 1, 1.1]];
    const xs = [660, 676, 706, 744, 782, 820, 858, 896], X = i => xs[i], Y = t => 118 + t * 270;
    const base = xs.map((x, i) => line([[x, 112], [x, Y(1.27)]], { c: FAINT, w: 1 }) + text(x, 104, RAM[i], { s: 14 })).join('') + [0, 1].map(t => line([[646, Y(t)], [912, Y(t)]], { c: DARK, w: 1.8 })).join('') + ramMarks(X, Y, 5.5, 1.7);
    const k = frames(steps.map(([t, o, a, b]) => text(24, 40, t, { a: 'start', s: 21, b: 1 }) + `<g transform="translate(-10 62) scale(.93)">${ram(o)}</g>` + `<rect x="646" y="${f(Y(a))}" width="266" height="${f(Math.max(Y(b) - Y(a), 6))}" fill="${RED}" fill-opacity=".16"/>` + line([[646, Y(b)], [912, Y(b)]], { c: RED, w: 2 })), 15, 0);
    save('fig-ram', 930, 488, '图 11：水锤泵一个循环中的五步', base + k.body, k.css);
}

/* ---------- Cover: a few seconds of the clock's notation ---------- */
{
    const BG = '#1f2a30', CREAM = '#e9d8b4', C1 = '#69b7cf', C2 = '#e2705c';
    const grid = Array.from({ length: 17 }, (_, i) => `<path d="M0 ${40 * (i + 1)}H1280" stroke="${CREAM}" stroke-opacity=".05"/>`).join('');
    const X = i => 770 + i * 62, Y = t => 240 + t * 62, seg = (i, d, a, b, c, dot) => line([[X(i) + d, Y(a)], [X(i) + d, Y(b)]], { c, w: dot ? 5 : 4, dash: dot ? '.01 12' : undefined });
    let s = Array.from({ length: 7 }, (_, i) => line([[X(i), 120], [X(i), Y(6)]], { c: CREAM, w: 1.6, op: .55 })).join('') + line([[740, 210], [1172, 210]], { c: CREAM, w: 2 });
    s += [[1, 0, 'D', 150], [2, 1, 'P', 180], [2, 4, 'F', 134], [6, 5, 'I', 176]].map(([a, b, k, y]) => arrow(X(a), y, X(b), y, k, { c: CREAM, w: 2.4, h: 11 })).join('');
    for (let t = 0; t < 6; t++) s += half(X(0), Y(t), Y(t + .5), 1, 26).replace(INK, C1).replace('width="1.5"', 'width="4"') + half(X(0), Y(t + .5), Y(t + 1), -1, 26).replace(INK, C1).replace('width="1.5"', 'width="4"') + seg(1, -9, t + .1, t + .4, CREAM);
    s += seg(2, 9, 0, 6, CREAM) + seg(3, -9, 0, 6, CREAM) + seg(4, 9, 0, 2.7, CREAM) + seg(4, -9, 3, 3.75, C2) + seg(4, 9, 4, 6, CREAM) + seg(5, -9, 0, 2.1, C1, 1) + seg(5, 9, 2.1, 2.8, C2) + seg(5, -9, 3, 6, C1, 1) + seg(6, 9, 4.2, 5.75, CREAM) + line([[740, Y(3)], [1172, Y(3)]], { c: C2, w: 2 });
    const t = (y, s, size, extra = '') => `<text x="90" y="${y}" fill="${CREAM}" font-family="${/^[A-Za-z]/.test(s) ? 'Georgia,serif' : 'Songti SC,Noto Serif CJK SC,Source Han Serif SC,serif'}" font-size="${size}"${extra}>${s}</text>`;
    save('cover', 1280, 720, '《用符号表示机器动作的方法》封面，右侧是几秒钟的机械记号', `<rect width="1280" height="720" fill="${BG}"/>` + grid + s
        + t(240, '用符号表示', 66, ' font-weight="700"') + t(322, '机器动作的方法', 66, ' font-weight="700"') + `<rect x="92" y="361" width="80" height="4" fill="${CREAM}"/>` + t(410, 'On a Method of Expressing by Signs', 25, ' font-style="italic"') + t(442, 'the Action of Machinery', 25, ' font-style="italic"') + t(506, '查尔斯·巴贝奇 著', 26) + t(546, '臧宇航 译', 26) + t(596, '1826 年原著', 22, ' opacity=".72"'));
}

await mkdir(OUT, { recursive: true });
await Promise.all(Object.entries(files).map(([name, svg]) => writeFile(new URL(`${name}.svg`, OUT), svg)));
console.log(`${Object.keys(files).length} figures, ${meshes} velocities checked`);
