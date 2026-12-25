// Draws every figure in the Wheatstone translation from geometry, not from the engraved plates.
// Run `node scripts/wheatstone-figures.mjs` after a change; the SVG files are committed.
import { mkdir, writeFile } from 'node:fs/promises';

const OUT = new URL('../static/imgs/translation/wheatstone/', import.meta.url);
const INK = '#3b3226', GOLD = '#8a6d3b', RED = '#c23b22', BLUE = '#1b7c9e', PAPER = '#fbf8f1', FAINT = '#b9ab8f';
const EYE = 1.25; // Half the distance between the eyes, in inches (Wheatstone: "about 2½ inches").
const f = n => String(Math.round(n * 100) / 100);
const rad = d => d * Math.PI / 180;

const files = {};
function save(name, w, h, label, body, css = '') {
    files[name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" font-family="Georgia,'Songti SC','Noto Serif CJK SC',serif" font-size="14" fill="none" stroke-linecap="round" stroke-linejoin="round">`
        + (css ? `<style>${css}</style>` : '')
        + `<rect width="${w}" height="${h}" rx="10" fill="${PAPER}"/>${body}</svg>\n`;
}
const line = (pts, o = {}) => `<path d="M${pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L')}${o.close ? 'Z' : ''}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.fill ? ` fill="${o.fill}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}${o.cls ? ` class="${o.cls}"` : ''}/>`;
// A light path is a solid line; the class `flow` adds beads that move along it.
const path = (pts, o = {}) => o.cls === 'flow'
    ? line(pts, { ...o, cls: '' }) + line(pts, { c: o.c, w: (o.w || 1.5) * 2.6, cls: 'flow' })
    : line(pts, o);
const circle = (x, y, r, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.5}"${o.fill ? ` fill="${o.fill}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const text = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}"${o.i ? ' font-style="italic"' : ''}${o.s ? ` font-size="${o.s}"` : ''}${o.b ? ' font-weight="700"' : ''}>${s}</text>`;
// An eye at (x, y) looking towards (tx, ty).
function eye(x, y, tx, ty, r = 10) {
    const a = Math.atan2(ty - y, tx - x);
    return circle(x, y, r, { fill: '#fff' }) + circle(x + r * .62 * Math.cos(a), y + r * .62 * Math.sin(a), r * .34, { fill: INK, w: 0 });
}
const lerp = (a, b, t) => a + (b - a) * t;
const between = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];

const MOTION = '@media (prefers-reduced-motion:no-preference)';
const FLOW = `.flow{visibility:hidden}${MOTION}{.flow{visibility:visible;stroke-dasharray:.01 27.99;animation:flow 1.6s linear infinite}}@keyframes flow{to{stroke-dashoffset:-56}}`;
// Frame-by-frame animation in CSS. With reduced motion, only the frame `still` is shown.
function frames(list, seconds, still = 0) {
    const n = list.length;
    const css = `.k{visibility:hidden}.k${still}{visibility:visible}${MOTION}{.k{visibility:hidden;animation:k ${seconds}s step-end infinite}${list.map((_, i) => `.k${i}{animation-delay:${(i * seconds / n - seconds).toFixed(5)}s}`).join('')}}@keyframes k{0%{visibility:visible}${(100 / n).toFixed(4)}%{visibility:hidden}}`;
    return { css, body: list.map((s, i) => `<g class="k k${i}">${s}</g>`).join('') };
}
const pingpong = n => Array.from({ length: n }, (_, i) => (1 - Math.cos(2 * Math.PI * i / n)) / 2);

/* ---------- Stereo pairs ---------- */
const D = 12, S = 96; // Viewing distance in inches; pixels per inch.
const project = (p, ex, h = 0) => [(ex + (p[0] - ex) * D / p[2]) * S, -(h + (p[1] - h) * D / p[2]) * S];
const shift = (p, cx, cy) => [p[0] + cx, p[1] + cy];

// draw(eyeX, colour) returns one eye's picture, centred on the origin.
function stereo(name, label, draw) {
    const at = (x, y, s) => `<g transform="translate(${x} ${y})">${s}</g>`;
    const L = c => draw(-EYE, c), R = c => draw(EYE, c);
    save(name, 460, 510, label,
        at(118, 128, L(INK)) + at(342, 128, R(INK))
        + text(118, 22, 'a', { i: 1 }) + text(342, 22, 'b', { i: 1 })
        + text(118, 250, '左眼', { s: 12, c: GOLD }) + text(342, 250, '右眼', { s: 12, c: GOLD })
        + path([[20, 266], [440, 266]], { c: FAINT, w: 1 })
        + at(118, 378, `<g class="wl">${L(INK)}</g><g class="wr">${R(INK)}</g>`)
        + at(342, 378, `<g style="mix-blend-mode:multiply">${L('#00d5e6')}</g><g style="mix-blend-mode:multiply">${R('#ff4a3d')}</g>`)
        + text(118, 497, '左右交替', { s: 12, c: GOLD }) + text(342, 497, '红青眼镜（红片在左）', { s: 12, c: GOLD }),
        `.wr{visibility:hidden}${MOTION}{.wl{animation:wl 1s step-end infinite}.wr{animation:wr 1s step-end infinite}}@keyframes wl{50%{visibility:hidden}}@keyframes wr{0%{visibility:hidden}50%{visibility:visible}}`);
}
const wire = (lines, h = 0, w = 1.7) => (ex, c) => lines.map(l => path(l.map(p => project(p, ex, h)), { c, w })).join('');
const ring = (r, z, n = 72) => Array.from({ length: n + 1 }, (_, i) => [r * Math.cos(2 * Math.PI * i / n), r * Math.sin(2 * Math.PI * i / n), z]);
const square = (r, z) => [[-r, -r, z], [r, -r, z], [r, r, z], [-r, r, z], [-r, -r, z]];
const join = (a, b) => a.map((p, i) => [p, b[i]]);

const near = D - .85, far = D + .85;
stereo('fig-1-10', '图 1-10：两条斜线，合成一条下端靠近观察者的直线', wire([ring(.95, D), [[0, .8, far], [0, -.8, near]]], 0, 2));
stereo('fig-1-11', '图 1-11：两排点，合成一排越向右越近的点', (ex, c) => [0, 1, 2, 3, 4].map(i => {
    const p = project([-.8 + .4 * i, 0, far - (far - near) * i / 4], ex); return circle(p[0], p[1], 3.6, { fill: c, c, w: 0 });
}).join(''));
stereo('fig-1-12', '图 1-12：两条弧线，合成一条中段凸向观察者的曲线', wire([Array.from({ length: 41 }, (_, i) => { const y = -.95 + 1.9 * i / 40; return [0, y, D + .6 - 1.4 * (1 - (y / .95) ** 2)]; })], 0, 2.2));
{
    const r = .72, a = square(r, D - r), b = square(r, D + r);
    stereo('fig-1-13', '图 1-13：立方体在左右眼中的两个投影', wire([a, b, ...join(a, b).slice(0, 4)], 1.6));
}
stereo('fig-1-14', '图 1-14：圆锥，顶点朝向观察者', wire([ring(.95, D), ...Array.from({ length: 12 }, (_, i) => [[0, 0, D - 1.1], [.95 * Math.cos(rad(30 * i + 7)), .95 * Math.sin(rad(30 * i + 7)), D]])]));
{
    const a = square(.95, D), b = square(.47, D - 1);
    stereo('fig-1-15', '图 1-15：四棱台，底面离眼最远', wire([a, b, ...join(a, b).slice(0, 4)]));
}
stereo('fig-1-16', '图 1-16：远近不同的两个圆，构成圆台的轮廓', wire([ring(.95, D), ring(.47, D - 1)]));
stereo('fig-1-17', '图 1-17：六个平面从一条纵深方向的轴线向外辐射', wire(Array.from({ length: 6 }, (_, i) => {
    const x = .75 * Math.cos(rad(60 * i + 20)), y = .75 * Math.sin(rad(60 * i + 20));
    return [[0, 0, near], [x, y, near], [x, y, far], [0, 0, far], [0, 0, near]];
}), 2.4, 1.5));
{
    const prof = [[-.9, -.8], [-.9, .75], [-.3, .75], [-.3, .25], [.3, .25], [.3, -.25], [.9, -.25], [.9, -.8]];
    const face = z => [...prof, prof[0]].map(p => [...p, z]);
    const a = face(D - .7), b = face(D + .7);
    stereo('fig-1-18', '图 1-18：三级台阶', wire([a, b, ...join(a, b).slice(0, 8)], 1.8));
}
{
    const xs = [-.9, -.45, 0, .45, .9], z = i => (i % 2 ? D + .8 : D - .8);
    const rail = y => xs.map((x, i) => [x, y, z(i)]);
    stereo('fig-1-19', '图 1-19：曲折的屏风', wire([rail(.7), rail(-.7), ...xs.map((x, i) => [[x, -.7, z(i)], [x, .7, z(i)]])], .5));
}
{
    const box = (x0, x1, y0, y1, z) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [x0, y0, z]];
    const zf = D - .7, zb = D + .5, arch = z => [[-.22, -.8, z], ...Array.from({ length: 19 }, (_, i) => [-.22 * Math.cos(Math.PI * i / 18), -.35 + .22 * Math.sin(Math.PI * i / 18), z]), [.22, -.8, z]];
    const clock = ring(.15, zb, 36).map(p => [p[0], p[1] + .5, zb]);
    stereo('fig-1-20', '图 1-20：带钟的门楼与两侧矮墙', wire([
        box(-.42, .42, -.8, .85, zb), box(-.5, .5, .85, .95, zb - .1), arch(zb), clock, [[0, .5, zb], [0, .61, zb]], [[0, .5, zb], [.08, .47, zb]],
        box(-.95, -.42, -.8, -.15, zf), box(.42, .95, -.8, -.15, zf),
        ...[-.95, -.42, .42, .95].map(x => [[x, -.15, zf], [x, -.15, zb]]), [[-.95, -.15, zb], [-.42, -.15, zb]], [[.42, -.15, zb], [.95, -.15, zb]]
    ], .5, 1.4));
}
stereo('fig-1-23', '图 1-23：左眼看斜线和一条淡竖线，右眼只看竖线', (ex, c) => {
    const frame = path([[-92, -92], [92, -92], [92, 92], [-92, 92]], { c, w: 1.2, close: 1 });
    return ex < 0 ? frame + path([[-15, -62], [15, 62]], { c, w: 2.6 }) + path([[0, -62], [0, 62]], { c, w: 1, op: .55 }) : frame + path([[0, -62], [0, 62]], { c, w: 2.6 });
});

/* ---------- Part one: diagrams ---------- */
{   // 1-A: a cube approaches the eyes and its two perspectives grow apart.
    const list = pingpong(32).map(t => {
        const dist = 1 / lerp(1 / 20, 1 / 6.5, t), X = 135, Y = 262, k = 11;
        const er = .8, plan = [[-er, dist - er], [er, dist - er], [er, dist + er], [-er, dist + er]].map(p => [X + p[0] * k, Y - p[1] * k]);
        const o = [X, Y - dist * k];
        let s = path(plan, { close: 1, fill: '#efe5cf' });
        for (const [e, c] of [[-1, BLUE], [1, RED]]) s += path([[X + e * EYE * k, Y], o], { c, w: 1.3 }) + eye(X + e * EYE * k, Y, ...o, 8);
        const a = square(er, dist - er), b = square(er, dist + er), all = [a, b, ...join(a, b).slice(0, 4)];
        for (const [e, cx, c] of [[-1, 315, BLUE], [1, 455, RED]]) {
            const m = 58 / er * dist, pr = p => { const ax = e * EYE, hh = 1.5; return [cx + ((p[0] - ax) / p[2] + ax / dist) * m * .82, 140 - ((p[1] - hh) / p[2] + hh / dist) * m * .82]; };
            s += all.map(l => path(l.map(pr), { c, w: 1.6 })).join('');
        }
        const conv = 2 * Math.atan(EYE / dist) * 180 / Math.PI;
        return s + text(385, 252, `距离约 ${dist.toFixed(0)} 英寸，会聚角约 ${conv.toFixed(0)}°`, { s: 13 });
    });
    const k = frames(list, 8, 16);
    save('fig-1-A', 540, 290, '动画：立方体靠近双眼时，左右眼看到的两个透视图差别越来越大', text(135, 20, '俯视', { s: 12, c: GOLD }) + text(315, 45, '左眼所见', { s: 12, c: BLUE }) + text(455, 45, '右眼所见', { s: 12, c: RED }) + k.body, k.css);
}
{   // 1-1: Leonardo's sphere.
    const A = [30, 70], B = [30, 180], C = [235, 125], r = 20;
    const tangents = P => { const d = Math.hypot(C[0] - P[0], C[1] - P[1]), a = Math.atan2(C[1] - P[1], C[0] - P[0]), t = Math.asin(r / d); return [a - t, a + t]; };
    const ext = (P, a, x) => [x, P[1] + Math.tan(a) * (x - P[0])];
    const [a1, a2] = tangents(A), [b1, b2] = tangents(B);
    const x = (B[1] - A[1] + Math.tan(a1) * A[0] - Math.tan(b2) * B[0]) / (Math.tan(a1) - Math.tan(b2)), Dp = ext(A, a1, x);
    const X = 480;
    const shade = (P, u, v, c) => `<path d="M${f(C[0])} ${f(ext(P, u, C[0])[1])}L${ext(P, u, X).map(f).join(' ')}L${ext(P, v, X).map(f).join(' ')}L${f(C[0])} ${f(ext(P, v, C[0])[1])}Z" fill="${c}" fill-opacity=".16"/>`;
    save('fig-1-1', 520, 250, '图 1-1：达·芬奇的例子。A、B 两眼看球 C，球后 C 到 D 之间的区域两眼都看不见',
        shade(A, a1, a2, BLUE) + shade(B, b1, b2, RED)
        + [[A, a1, BLUE], [A, a2, BLUE], [B, b1, RED], [B, b2, RED]].map(([P, a, c]) => path([P, ext(P, a, X)], { c, w: 1.2 })).join('')
        + `<path d="M${C[0]} ${C[1] - r}L${Dp.map(f).join(' ')}L${C[0]} ${C[1] + r}Z" fill="${INK}" fill-opacity=".35"/>`
        + circle(...C, r, { fill: '#e9dcc0' }) + eye(...A, ...C) + eye(...B, ...C)
        + text(12, 75, 'A') + text(12, 185, 'B') + text(235, 130, 'C') + text(Dp[0] + 12, Dp[1] + 5, 'D')
        + text(495, ext(A, a1, X)[1] + 5, 'E') + text(495, ext(A, a2, X)[1] + 8, 'F') + text(495, ext(B, b2, X)[1] + 5, 'G') + text(495, ext(B, b1, X)[1] + 2, 'H'));
}
{   // 1-2, 1-3, 1-4
    const one = (cx, kind) => {
        const L = [cx - 50, 225], R = [cx + 50, 225], O = [cx, kind === 4 ? 110 : 45];
        const t = kind === 2 ? 1 : kind === 3 ? .6 : 1.6;
        const pl = between(L, O, t), pr = between(R, O, t);
        return path([L, pl], { c: BLUE }) + path([R, pr], { c: RED })
            + (kind === 3 ? path([pl, O], { c: BLUE, dash: '3 5', w: 1.2 }) + path([pr, O], { c: RED, dash: '3 5', w: 1.2 }) : '')
            + (kind === 2 ? '' : circle(...O, 8, { c: GOLD, dash: '3 3' }))
            + circle(...pl, 5, { fill: '#e9dcc0' }) + (kind === 2 ? '' : circle(...pr, 5, { fill: '#e9dcc0' })) + eye(...L, ...O) + eye(...R, ...O);
    };
    save('fig-1-2', 540, 285, '图 1-2 至 1-4：物体在视轴交点上、交点之前和交点之后', [[95, 2, '图 2：在交点上'], [270, 3, '图 3：在交点之前'], [445, 4, '图 4：在交点之后']].map(([x, k, s]) => one(x, k) + text(x, 265, s, { s: 13 })).join(''));
}
{   // 1-5: the two tubes
    const O = [150, 35], L = [80, 270], R = [220, 270];
    const tube = (E, c) => { const p = between(E, O, .1), q = between(E, O, .48), a = Math.atan2(O[1] - E[1], O[0] - E[0]), n = [Math.sin(a) * 11, -Math.cos(a) * 11]; return path([E, between(E, O, .66)], { c, w: 1.4 }) + path([between(E, O, .66), O], { c, w: 1.2, dash: '3 5' }) + path([[p[0] + n[0], p[1] + n[1]], [q[0] + n[0], q[1] + n[1]], [q[0] - n[0], q[1] - n[1]], [p[0] - n[0], p[1] - n[1]]], { close: 1, fill: '#e9dcc0', w: 1.3 }) + path([p, q], { c, dash: '4 4', w: 1.2 }); };
    const o1 = between(L, O, .66), o2 = between(R, O, .66);
    save('fig-1-5', 300, 310, '图 1-5：两根可以调节夹角的管子', path([[62, 222], [238, 222], [238, 234], [62, 234]], { close: 1, w: 1.2 }) + tube(L, BLUE) + tube(R, RED) + [o1, o2].map(p => path([[p[0] - 9, p[1]], [p[0] + 9, p[1]]], { w: 4 })).join('') + path([[O[0] - 9, O[1]], [O[0] + 9, O[1]]], { w: 4, c: GOLD }) + eye(...L, ...O) + eye(...R, ...O) + text(150, 22, '合成的像', { s: 12, c: GOLD }));
}
{   // 1-6: the box, seen from above with the eyes at the bottom
    const L = [125, 285], R = [185, 285], c = [155, 190], k = (285 - 45) / (285 - 190), al = [R[0] + (c[0] - R[0]) * k, 45], ar = [L[0] + (c[0] - L[0]) * k, 45];
    save('fig-1-6', 310, 315, '图 1-6：视轴在物体之前相交的观察箱', path([[118, 253], [100, 253], [25, 33], [285, 33], [210, 253], [192, 253]], { w: 3.5 }) + path([[155, 253], [155, 35]], { dash: '4 4', c: FAINT })
        + path([L, ar], { c: BLUE }) + path([R, al], { c: RED }) + [al, ar].map(p => path([[p[0] - 20, 43], [p[0] + 20, 43]], { w: 4 })).join('') + eye(...L, ...c) + eye(...R, ...c) + circle(...c, 3, { fill: GOLD, w: 0 })
        + text(al[0] - 6, 64, 'a', { i: 1, a: 'end' }) + text(ar[0] + 8, 64, 'a′', { i: 1, a: 'start' }) + text(170, 195, 'c', { i: 1 }) + text(112, 272, 'b', { i: 1 }) + text(200, 272, 'b′', { i: 1 }));
}
{   // 1-7
    const L = [60, 270], R = [240, 270], a1 = [130, 50], a = [165, 25], y = 115;
    const hit = (E, p) => between(E, p, (E[1] - y) / (E[1] - p[1]));
    const pts = [[L, a1, BLUE], [L, a, BLUE], [R, a1, RED], [R, a, RED]];
    save('fig-1-7', 300, 300, '图 1-7：远近不同的两条竖线，投影到同一平面上，左右眼所见间距不同', path([[40, y], [262, y]], { w: 2 }) + pts.map(([E, p, c]) => path([E, p], { c, w: 1.3 }) + circle(...hit(E, p), 3.2, { fill: c, w: 0 })).join('') + eye(...L, 140, 40, 13) + eye(...R, 150, 40, 13) + circle(...a1, 3.5, { fill: INK, w: 0 }) + circle(...a, 3.5, { fill: INK, w: 0 }) + text(118, 48, 'a′', { i: 1 }) + text(178, 24, 'a', { i: 1 }) + text(30, y + 5, 'b′', { i: 1 }) + text(274, y + 5, 'b', { i: 1 }));
}
{   // 1-8: front view
    const card = (s, m) => { // m mirrors the drawing about the middle
        const x = v => 260 + m * v;
        return path([[x(110), 45], [x(225), 28], [x(225), 238], [x(110), 208]], { close: 1, fill: '#f3ead6' }) + path([[x(150), 98], [x(186), 94], [x(186), 164], [x(150), 158]], { close: 1, w: 1.2 }) + path([[x(160), 112], [x(175), 110], [x(175), 148], [x(160), 145]], { close: 1, w: 1.2 })
            + [[150, 98, 160, 112], [186, 94, 175, 110], [186, 164, 175, 148], [150, 158, 160, 145]].map(q => path([[x(q[0]), q[1]], [x(q[2]), q[3]]], { w: 1.2 })).join('')
            + path([[x(110), 30], [x(178), 20], [x(178), 40], [x(110), 50]], { close: 1, fill: '#e2d2ae' }) + path([[x(110), 200], [x(178), 212], [x(178), 234], [x(110), 220]], { close: 1, fill: '#e2d2ae' });
    };
    let screw = '';
    for (let v = 40; v < 210; v += 7) for (const m of [1, -1]) screw += path([[260 + m * v, 244], [260 + m * (v + 4), 254]], { w: 1.2, c: GOLD });
    save('fig-1-8', 520, 310, '图 1-8：反射式立体镜正面图', path([[80, 265], [440, 265], [440, 283], [80, 283]], { close: 1, fill: '#e9dcc0' }) + card('E', 1) + card('E′', -1)
        + path([[50, 249], [470, 249]], { w: 1.2, c: GOLD }) + screw + path([[470, 240], [492, 240], [492, 258], [470, 258]], { close: 1, fill: '#e2d2ae' })
        + path([[250, 185], [250, 215], [215, 262], [215, 290], [305, 290], [305, 262], [270, 215], [270, 185]], { close: 1, fill: '#e2d2ae' })
        + path([[260, 72], [315, 84], [315, 178], [260, 190]], { close: 1, fill: '#d7e6ea' }) + path([[260, 72], [205, 84], [205, 178], [260, 190]], { close: 1, fill: '#d7e6ea' })
        + text(232, 138, 'A′') + text(288, 138, 'A') + text(260, 255, 'B') + text(130, 72, 'E′') + text(390, 72, 'E') + text(116, 38, 'D′') + text(404, 38, 'D') + text(150, 278, 'C′', { s: 12 }) + text(370, 278, 'C', { s: 12 }) + text(180, 240, 'l', { i: 1 }) + text(340, 240, 'r', { i: 1 }) + text(481, 276, 'p', { i: 1 }));
}
// Mirror stereoscope in plan. The mirrors are y = |x|, so reflection swaps x and y.
const k9 = 34, px = p => [270 + p[0] * k9, 270 - p[1] * k9];
const mirrorHit = (e, v) => { const t = (e[0] - e[1]) / ((v[1] - e[1]) - (v[0] - e[0])); return between(e, v, t); };
{   // 1-9
    const P = 6.4, e = [EYE, -.55], v = [0, P], m = mirrorHit(e, v), flip = p => [-p[0], p[1]];
    let s = path([px([-7.2, -.2]), px([7.2, -.2]), px([7.2, 3]), px([-7.2, 3])], { close: 1, c: FAINT, w: 1 });
    for (const [g, c] of [[p => p, RED], [flip, BLUE]]) {
        s += path([px(g([P, 0])), px(g(m)), px(g(e))], { c, w: 2, cls: 'flow' }) + path([px(g(m)), px(g(v))], { c, w: 1.2, dash: '3 5', op: .8 })
            + path([px([0, 0]), px(g([2.7, 2.7]))], { w: 4, c: '#7fa9b5' }) + path([px(g([P + .1, -1.6])), px(g([P + .1, 1.6]))], { w: 5, c: GOLD }) + eye(...px(g(e)), ...px(g(v)), 11);
    }
    save('fig-1-9', 540, 330, '图 1-9 的光路动画：左右画片经两面镜子反射进入左右眼，合成的像出现在镜后视轴交点上', s
        + circle(...px(v), 13, { c: GOLD, dash: '3 3' }) + text(270, 22, '合成的像', { s: 12, c: GOLD }) + path([px([0, 0]), px([0, -1.1])], { c: FAINT, dash: '3 4', w: 1.2 }) + text(...px([0, -1.5]), 'f', { i: 1 }) + text(...px([1.75, 2.45]), 'A') + text(...px([-1.75, 2.45]), 'A′') + text(...px([6.75, 1.7]), 'E') + text(...px([-6.75, 1.7]), 'E′') + text(...px([2.15, -.7]), '右眼', { s: 12, c: RED }) + text(...px([-2.15, -.7]), '左眼', { s: 12, c: BLUE }), FLOW);
}
{   // 1-21: one outline becomes a solid
    const k = 52, q = p => [200 + p[0] * k, 45 - p[1] * k], C = [0, -2], er = [-1.25, -4.5], el = [1.25, -4.5];
    const hit = (E, B) => { const t = (B[0] + B[1]) / (B[0] - E[0] + B[1] - E[1]); return between(B, E, t); };
    const mr = hit(er, [1, 0]); // Right mirror, seen by the left eye.
    let s = path([q([0, 0]), q([1.9, -1.9])], { w: 4, c: '#7fa9b5' }) + path([q([0, 0]), q([-1.9, -1.9])], { w: 4, c: '#7fa9b5' }) + path([q([.3, 0]), q([1.7, 0])], { dash: '4 4', w: 2, c: GOLD }) + path([q([-.3, 0]), q([-1.7, 0])], { dash: '4 4', w: 2, c: GOLD });
    for (const [g, c] of [[p => p, BLUE], [p => [-p[0], p[1]], RED]]) s += path([q(g([0, -1])), q(g(mr)), q(g(er))], { c, w: 1.9, cls: 'flow' }) + path([q(g(mr)), q(g([1, 0]))], { c, w: 1.2, dash: '3 5' }) + eye(...q(g(er)), ...q(C), 11);
    s += path([q([0, -.3]), q([0, -1.7])], { w: 3 }) + path([q([-2.6, -2.05]), q([-.45, -2.05])], { w: 2.5 }) + path([q([2.6, -2.05]), q([.45, -2.05])], { w: 2.5 }) + circle(...q(C), 3, { fill: GOLD, w: 0 });
    save('fig-1-21', 400, 320, '图 1-21：同一个平面轮廓经两面镜子反射，合成立体图形', s + text(...q([-.16, -.62]), 'A') + text(...q([1.9, -.08]), 'B') + text(...q([-1.9, -.08]), 'B′') + text(...q([2.05, -1.75]), 'M') + text(...q([-2.05, -1.75]), 'M′') + text(...q([.22, -2.12]), 'C') + text(...q([2.8, -2.15]), 'D') + text(...q([-2.8, -2.15]), 'D′'), FLOW);
}
{   // 1-22: Necker's rhomboid and its two readings
    const v = { a1: [38, 12], a2: [100, 12], C: [122, 34], A: [60, 34], p: [0, 84], X: [62, 84], D: [84, 106], B: [22, 106] };
    const lines = [['a1', 'a2', 'C', 'A', 'a1'], ['p', 'X', 'D', 'B', 'p'], ['a1', 'p'], ['a2', 'X'], ['C', 'D'], ['A', 'B']];
    const draw = (x, y, front) => {
        const g = n => [v[n][0] + x, v[n][1] + y];
        return (front ? path(front.map(g), { close: 1, fill: '#e2c98f', w: 1 }) : '') + lines.map(l => path(l.map(g), { w: 1.6 })).join('');
    };
    save('fig-1-22', 520, 185, '图 1-22：内克尔的菱面体，以及它的两种看法', draw(25, 25) + draw(200, 25, ['A', 'C', 'D', 'B']) + draw(375, 25, ['a2', 'C', 'D', 'X'])
        + text(95, 54, 'A') + text(158, 62, 'C') + text(82, 125, 'X') + text(116, 146, 'D') + text(38, 146, 'B')
        + text(86, 172, '原图', { s: 12, c: GOLD }) + text(261, 172, 'ACDB 面在前，A 角最近', { s: 12, c: GOLD }) + text(436, 172, 'XDC 面在前，X 角最近', { s: 12, c: GOLD }));
}
{   // 1-24
    const L = [50, 235], R = [180, 235], A = [350, 40], C = [295, 95];
    save('fig-1-24', 400, 270, '图 1-24：物体偏在一侧时，到两眼的距离不等', path([L, A], { c: BLUE }) + path([R, A], { c: RED }) + path([L, C], { c: BLUE, dash: '4 4', w: 1.2 }) + path([R, C], { c: RED, dash: '4 4', w: 1.2 }) + circle(...A, 8, { fill: '#e2c98f' }) + circle(...C, 3, { fill: INK, w: 0 }) + eye(...L, ...A, 13) + eye(...R, ...A, 13) + text(368, 38, 'a', { i: 1 }) + text(312, 108, 'c', { i: 1 }));
}
{   // 1-25: rivalry
    const L = (x, s, c, cls) => `<g${cls ? ` class="${cls}"` : ''}>` + `<text x="${x}" y="104" text-anchor="middle" font-size="56" font-weight="700" fill="${c}">${s}</text></g>`;
    const blob = [[20, 20], [55, 12], [30, 48], [62, 45], [12, 66], [48, 72]];
    const clip = (id, d) => `<clipPath id="${id}">${blob.filter((_, i) => i % 2 === d).map(b => `<circle cx="${370 + b[0]}" cy="${45 + b[1]}" r="17"/>`).join('')}</clipPath>`;
    save('fig-1-25', 480, 170, '图 1-25：左眼看 S、右眼看 A 时，两个字母交替出现', `<defs>${clip('p', 0)}${clip('q', 1)}</defs>` + circle(75, 85, 48) + circle(205, 85, 48) + circle(405, 85, 48) + L(75, 'S', INK) + L(205, 'A', INK) + L(405, 'S', INK, 's') + L(405, 'A', INK, 't') + `<g class="m"><g clip-path="url(#p)">${L(405, 'S', INK)}</g><g clip-path="url(#q)">${L(405, 'A', INK)}</g></g>` + path([[275, 85], [335, 85]], { c: GOLD }) + path([[327, 79], [335, 85], [327, 91]], { c: GOLD })
        + text(75, 156, 'a（左眼）', { s: 12, c: GOLD }) + text(205, 156, 'b（右眼）', { s: 12, c: GOLD }) + text(405, 156, '看到的样子（示意）', { s: 12, c: GOLD }),
        `.t,.m{visibility:hidden}${MOTION}{.s{animation:s 7s step-end infinite}.t{animation:t 7s step-end infinite}.m{animation:m 7s step-end infinite}}@keyframes s{0%{visibility:visible}42%{visibility:hidden}}@keyframes t{0%{visibility:hidden}50%{visibility:visible}92%{visibility:hidden}}@keyframes m{0%{visibility:hidden}42%{visibility:visible}50%{visibility:hidden}92%{visibility:visible}}`);
}
{   // 1-26: the circle of single vision
    const O = [230, 190], R0 = 150, r = 34, C1 = [180, O[1] + Math.sqrt(R0 ** 2 - 50 ** 2)], C = [280, C1[1]], A = [230, 40];
    const back = (P, c) => { const a = Math.atan2(c[1] - P[1], c[0] - P[0]); return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; };
    const base = circle(...O, R0, { c: GOLD }) + circle(...C1, r) + circle(...C, r) + path([A, back(A, C1)], { c: BLUE }) + path([A, back(A, C)], { c: RED });
    const list = pingpong(36).map(t => {
        const a = rad(lerp(-165, -15, t)), B = [O[0] + R0 * Math.cos(a), O[1] + R0 * Math.sin(a)], b1 = back(B, C1), b2 = back(B, C), o = Math.abs(a + Math.PI / 2) < .22 ? [B[0] + 26, B[1] + 20] : [B[0] + (B[0] - O[0]) * .11, B[1] + (B[1] - O[1]) * .11 + 5], out = (e, c) => [e[0] + (e[0] - c[0]) * .42, e[1] + (e[1] - c[1]) * .42 + 4], clear = Math.abs(a + Math.PI / 2) > .8;
        return path([B, b1], { c: BLUE, dash: '5 4' }) + path([B, b2], { c: RED, dash: '5 4' }) + circle(...B, 4, { fill: INK, w: 0 }) + circle(...b1, 3.4, { fill: BLUE, w: 0 }) + circle(...b2, 3.4, { fill: RED, w: 0 }) + text(...o, 'B') + (clear ? text(...out(b1, C1), 'E′') + text(...out(b2, C), 'E') : '');
    });
    const k = frames(list, 9, 4);
    save('fig-1-26', 460, 400, '图 1-26 的动画：B 点沿圆周移动时，在两眼视网膜上的位置始终对应', base + k.body + text(230, 30, 'A') + text(C1[0] - 14, C1[1] + 4, 'C′') + text(C[0] + 14, C[1] + 4, 'C') + text(C1[0] - 48, C1[1] - 12, 'L') + text(C[0] + 48, C[1] - 12, 'R') + text(back(A, C1)[0] - 6, back(A, C1)[1] + 16, 'D′') + text(back(A, C)[0] + 6, back(A, C)[1] + 16, 'D'), k.css);
}

/* ---------- Part two ---------- */
{   // 2-1, 2-2: the arms turn, the pictures keep their distance, the eyes converge.
    const L = 6, k = 34, q = p => [270 + p[0] * k, 262 - p[1] * k], flip = p => [-p[0], p[1]];
    const list = pingpong(32).map(t => {
        const th = rad(lerp(0, 24, t)), pic = [L * Math.cos(th), EYE - L * Math.sin(th)], v = [pic[1], pic[0]], e = [EYE, 0], m = mirrorHit(e, v);
        const n = [Math.sin(th) * 1.1, Math.cos(th) * 1.1], size = lerp(34, 15, t);
        let s = '';
        for (const [g, c] of [[p => p, RED], [flip, BLUE]]) s += path([q([0, EYE]), q(g(pic))], { c: '#e2d2ae', w: 11 }) + path([q(g([pic[0] + n[0], pic[1] + n[1]])), q(g([pic[0] - n[0], pic[1] - n[1]]))], { w: 5, c: GOLD }) + path([q(g(pic)), q(g(m)), q(g(e))], { c, w: 1.9 }) + path([q(g(m)), q(g(v))], { c, w: 1.2, dash: '3 5' }) + eye(...q(g(e)), ...q(g(v)), 10);
        return s + circle(478, 60, size, { fill: '#efe5cf' }) + text(478, 124, `会聚角 ${(2 * th * 180 / Math.PI).toFixed(0)}°`, { s: 13 });
    });
    const a = frames(list, 9, 12);
    save('fig-2-2', 540, 345, '图 2-1、2-2 的俯视动画：两臂转动时画片到眼的距离不变，会聚角增大，合成的像看起来变小', a.body + path([q([0, 0]), q([2.3, 2.3])], { w: 4, c: '#7fa9b5' }) + path([q([0, 0]), q([-2.3, 2.3])], { w: 4, c: '#7fa9b5' }) + circle(...q([0, EYE]), 4, { fill: INK, w: 0 }) + text(478, 18, '感知大小（示意）', { s: 12, c: GOLD }), a.css);
}
{   // 2-3: folding stereoscope
    const side = m => { const x = v => 230 + m * v; return path([[x(8), 150], [x(170), 150], [x(150), 172], [x(20), 172]], { close: 1, fill: '#efe5cf' }) + path([[x(150), 40], [x(182), 26], [x(182), 178], [x(150), 158]], { close: 1, fill: '#f3ead6' }) + path([[x(158), 80], [x(174), 76], [x(174), 124], [x(158), 118]], { close: 1, w: 1.2 }) + path([[x(0), 45], [x(48), 34], [x(48), 142], [x(0), 156]], { close: 1, fill: '#d7e6ea' }) + [58, 78].map(v => circle(x(v), 161, 1.8, { fill: INK, w: 0 })).join(''); };
    save('fig-2-3', 480, 340, '图 2-3：可折叠的便携反射式立体镜', side(1) + side(-1) + path([[150, 184], [310, 184], [310, 320], [150, 320]], { close: 1, fill: '#e9dcc0' }) + path([[162, 184], [174, 274], [286, 274], [298, 184]], { w: 1.2 }) + path([[174, 274], [150, 320]], { w: 1.2 }) + path([[286, 274], [310, 320]], { w: 1.2 }) + path([[314, 184], [450, 184], [450, 320], [314, 320]], { close: 1, fill: '#efe5cf' }) + text(230, 304, '盒', { s: 12, c: GOLD }) + text(382, 256, '盒盖', { s: 12, c: GOLD }) + text(230, 24, '两面镜子', { s: 12, c: GOLD }));
}
{   // 2-4: refracting stereoscope. 15° prisms with n = 1.6 bend the light by about 9°, which joins the pictures at 8 inches.
    const k = 29, bend = rad(9), q = p => [330 + p[0] * k * 1.5, 45 + p[1] * k], top = .75, flip = p => [-p[0], p[1]];
    let s = '';
    for (const [g, c] of [[p => p, RED], [flip, BLUE]]) {
        const pr = [EYE, top], e = [EYE + top * Math.tan(bend), 0], v = [0, top + EYE / Math.tan(bend)];
        s += path([q(g([EYE, 8])), q(g(pr)), q(g(e))], { c, w: 2, cls: 'flow' }) + path([q(g(pr)), q(g(v))], { c, w: 1.2, dash: '3 5' }) + path([q(g([EYE - .5, top])), q(g([EYE + .5, top - .14])), q(g([EYE + .5, top + .14]))], { close: 1, fill: '#d7e6ea', w: 1.3 }) + eye(...q(g(e)), ...q(g(v)), 10) + path([q(g([EYE - .8, 8.05])), q(g([EYE + .8, 8.05]))], { w: 5, c: GOLD });
    }
    const view = path([[20, 62], [130, 62], [172, 84], [62, 84]], { close: 1, fill: '#e2d2ae' }) + [[62, 69], [104, 69]].map(p => path([p, [p[0] + 18, p[1]], [p[0] + 26, p[1] + 7], [p[0] + 8, p[1] + 7]], { close: 1, fill: PAPER, w: 1.2 })).join('')
        + path([[20, 240], [130, 240], [172, 276], [62, 276]], { close: 1, fill: '#efe5cf' }) + path([[76, 84], [76, 240], [116, 274], [116, 84]], { close: 1, fill: '#e9dcc0' }) + [[40, 247], [122, 247]].map(p => path([p, [p[0] + 20, p[1]], [p[0] + 34, p[1] + 14], [p[0] + 14, p[1] + 14]], { close: 1, w: 1.2 })).join('');
    save('fig-2-4', 480, 330, '图 2-4：折射式立体镜外形与光路', view + s + circle(...q([0, top + EYE / Math.tan(bend)]), 10, { c: GOLD, dash: '3 3' }) + text(96, 304, '外形', { s: 12, c: GOLD }) + text(330, 24, '光路', { s: 12, c: GOLD }) + text(420, 72, '棱镜', { s: 12, a: 'start' }) + text(330, 322, '合成的像', { s: 12, c: GOLD }), FLOW);
}
{   // 2-A: positions of the camera
    const O = [220, 40], r = 200, h = rad(9), p = s => [O[0] + s * r * Math.sin(h), O[1] + r * Math.cos(h)];
    const arc = Array.from({ length: 41 }, (_, i) => { const a = rad(-32 + 64 * i / 40); return [O[0] + r * Math.sin(a), O[1] + r * Math.cos(a)]; });
    const cam = (c, col) => { const a = Math.atan2(c[0] - O[0], c[1] - O[1]) * -180 / Math.PI; return `<g transform="translate(${f(c[0])} ${f(c[1])}) rotate(${f(a)})">` + path([[-13, 4], [13, 4], [13, 26], [-13, 26]], { close: 1, fill: '#e2d2ae' }) + path([[-6, -5], [6, -5], [6, 4], [-6, 4]], { close: 1, fill: col }) + '</g>'; };
    save('fig-2-A', 440, 300, '为 8 英寸观看距离拍摄立体照片时，相机在圆弧上相隔 18° 的两个位置', path(arc, { c: FAINT, dash: '5 5' }) + path([O, p(-1)], { c: BLUE }) + path([O, p(1)], { c: RED }) + circle(...O, 13, { fill: '#e2c98f' }) + cam(p(-1), BLUE) + cam(p(1), RED) + text(220, 165, '18°') + text(262, 44, '被摄物', { s: 12, c: GOLD }) + text(p(-1)[0] - 50, 262, '左眼画面', { s: 12, c: BLUE }) + text(p(1)[0] + 50, 262, '右眼画面', { s: 12, c: RED }));
}
{   // 2-5: every arrangement of the two pictures
    const arrow = (x, y, up, twin) => { const s = up ? 1 : -1, t = y - s * 20; return path([[x, y + s * 20], [x, t]]) + path([[x - 5, t + s * 7], [x, t], [x + 5, t + s * 7]]) + (twin ? path([[x - 5, t + s * 13], [x, t + s * 6], [x + 5, t + s * 13]]) : ''); };
    const rows = [['a', '原样', 1, 0, 'N'], ['b', '各自反射', 1, 1, 'C'], ['c', '各自倒置', 0, 1, 'C'], ['d', '倒置并反射', 0, 0, 'N']];
    let s = text(85, 26, 'L') + text(165, 26, 'R') + text(325, 26, 'L') + text(405, 26, 'R');
    rows.forEach(([n, z, up, rev, kind], i) => {
        const y = 70 + i * 62, other = kind === 'N' ? 'C' : 'N';
        for (const [x0, gaps, name, r, side] of [[85, [22, 36], n, kind, 38], [325, [36, 22], n + '′', other, 452]]) {
            gaps.forEach((g, j) => { s += arrow(x0 + j * 80 - g / 2, y, up, rev) + arrow(x0 + j * 80 + g / 2, y, up, !rev); });
            s += text(x0 + 40, y - 14, name, { i: 1 }) + text(side, y + 5, r, { b: 1, c: r === 'N' ? BLUE : RED });
        }
        s += text(245, y + 5, z, { s: 12, c: GOLD });
    });
    save('fig-2-5', 490, 300, '图 2-5：两幅画片所有可能的摆法。N 为正常起伏，C 为反转起伏', s);
}
{   // 2-6
    const A = [330, 300], B = [330, 40], y = 170, L = [150, 215], R = [215, 215];
    const cut = E => between(E, B, (E[1] - y) / (E[1] - B[1])), up = p => [p[0], 2 * y - p[1]];
    let s = path([[70, y], [420, y]], { w: 4, c: '#7fa9b5' });
    for (const [E, c, n] of [[L, BLUE, 'l'], [R, RED, 'r']]) s += path([A, cut(E), E], { c, w: 1.9, cls: 'flow' }) + path([cut(E), B], { c, w: 1.2, dash: '3 5' }) + path([cut(E), up(E)], { c: FAINT, dash: '4 4' }) + eye(...E, ...B, 11) + `<g opacity=".5">${eye(...up(E), ...A, 11)}</g>`;
    save('fig-2-6', 460, 340, '图 2-6：物体在镜中的反射像，两眼的画面同时被反射并互换', s + circle(...A, 14, { fill: '#e2c98f' }) + circle(...B, 14, { dash: '3 3', c: GOLD }) + text(356, 306, 'A') + text(356, 46, 'B') + text(56, y + 5, 'C') + text(434, y + 5, 'D') + text(150, 246, 'L') + text(215, 246, 'R') + text(150, 108, 'r', { i: 1 }) + text(215, 108, 'l', { i: 1 }), FLOW);
}
// Traces a ray from the eye through a right-angled prism: refraction, total reflection, refraction.
function trace(o, d, poly, n = 1.6) {
    const pts = [o]; let inside = false;
    for (let i = 0; i < 6; i++) {
        let best = null;
        poly.forEach((a, j) => {
            const b = poly[(j + 1) % 3], e = [b[0] - a[0], b[1] - a[1]], den = d[0] * e[1] - d[1] * e[0];
            if (Math.abs(den) < 1e-9) return;
            const t = ((a[0] - o[0]) * e[1] - (a[1] - o[1]) * e[0]) / den, u = ((a[0] - o[0]) * d[1] - (a[1] - o[1]) * d[0]) / den;
            if (t > 1e-6 && u >= 0 && u <= 1 && (!best || t < best.t)) best = { t, e };
        });
        if (!best) break;
        o = [o[0] + d[0] * best.t, o[1] + d[1] * best.t]; pts.push(o);
        const len = Math.hypot(...best.e); let N = [best.e[1] / len, -best.e[0] / len];
        let cos = d[0] * N[0] + d[1] * N[1]; if (cos > 0) { N = [-N[0], -N[1]]; cos = -cos; }
        const mu = inside ? n : 1 / n, k = 1 - mu * mu * (1 - cos * cos);
        if (k < 0) d = [d[0] - 2 * cos * N[0], d[1] - 2 * cos * N[1]];
        else { const g = -mu * cos - Math.sqrt(k); d = [mu * d[0] + g * N[0], mu * d[1] + g * N[1]]; inside = !inside; }
    }
    return { pts, d };
}
{   // 2-7 and 2-8: the pseudoscope. The hypotenuse is parallel to the line of sight, at the height where the middle ray leaves along the line it came in on.
    const obj = [0, 6.2], k = 46, q = p => [250 + p[0] * k, 345 - p[1] * k], hyp = 1.2 * Math.SQRT2;
    const tilt = Math.atan(EYE / obj[1]), u = [-Math.sin(tilt), Math.cos(tilt)], w = [Math.cos(tilt), Math.sin(tilt)];
    const e = [EYE, 0], flip = p => [-p[0], p[1]];
    const build = off => { const at = (a, b) => [e[0] + u[0] * (.5 + a) + w[0] * (b - off), e[1] + u[1] * (.5 + a) + w[1] * (b - off)]; return [at(0, 0), at(hyp, 0), at(hyp / 2, hyp / 2)]; };
    const side = r => { const l = r.pts.at(-1); return (l[0] - e[0]) * w[0] + (l[1] - e[1]) * w[1]; };
    let lo = .05, hi = .8;
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2, r = trace(e, u, build(m)); if (side(r) > 0) lo = m; else hi = m; }
    const prism = build(lo), mid = trace(e, u, prism);
    if (mid.pts.length !== 4 || Math.abs(side(mid)) > .001 || Math.abs(mid.d[0] - u[0]) > .001) throw new Error('The middle ray must leave along the line of sight');
    const aim = target => { let best; for (let a = -14; a <= 14; a += .01) { const c = rad(a), d = [u[0] * Math.cos(c) + w[0] * Math.sin(c), u[1] * Math.cos(c) + w[1] * Math.sin(c)], r = trace(e, d, prism); if (r.pts.length !== 4) continue; const l = r.pts[3], t = (target[1] - l[1]) / r.d[1], miss = Math.abs(l[0] + r.d[0] * t - target[0]); if (!best || miss < best.miss) best = { miss, r, a }; } if (!best || best.miss > .02) throw new Error('No ray reaches the object'); return best; };
    // The left eye is the mirror image of the right, so its view of x is the right eye's view of -x.
    const [plus, minus] = [aim([.55, obj[1]]), aim([-.55, obj[1]])];
    if (!(plus.a < 0 && minus.a > 0)) throw new Error('The prism must reverse left and right');
    const behind = (-.55 - prism[0][0]) * w[0] + (obj[1] - prism[0][1]) * w[1];
    if (behind >= 0) throw new Error('For the left eye the point must lie behind the reflecting surface');
    const ray = (r, target, g, c, main) => `<g opacity="${main ? 1 : .45}">` + path([...r.pts, target].reverse().map(p => q(g(p))), { c, w: main ? 2.2 : 1.8, cls: 'flow' }) + '</g>', id = p => p;
    const plate = [id, flip].map(g => path(prism.map(p => q(g(p))), { close: 1, fill: '#d7e6ea' }) + path([prism[1], [prism[1][0] + u[0] * 4.3, prism[1][1] + u[1] * 4.3]].map(p => q(g(p))), { c: '#8d8d86', dash: '2 5', w: 1.2 })).join('');
    save('fig-2-8', 500, 385, '图 2-7、2-8：拟视镜的光路。光线经棱镜折射、全反射、再折射后进入同侧的眼睛', plate
        + ray(plus.r, [.55, obj[1]], id, RED) + ray(minus.r, [-.55, obj[1]], flip, BLUE) + ray(mid, obj, id, RED, 1) + ray(mid, obj, flip, BLUE, 1)
        + eye(...q(e), ...q(obj), 11) + eye(...q(flip(e)), ...q(obj), 11) + path([q([-.9, obj[1]]), q([.9, obj[1]])], { w: 4, c: GOLD }) + circle(...q(obj), 4, { fill: INK, w: 0 }) + circle(...q([.55, obj[1]]), 4, { fill: '#fff', w: 1.5 }) + text(190, 64, '物体', { s: 12, c: GOLD }) + text(...q([2.6, 1.6]), '直角棱镜', { s: 12, a: 'start' }) + text(...q([EYE + .6, -.12]), '右眼', { s: 12, c: RED, a: 'start' }) + text(...q([-EYE - .6, -.12]), '左眼', { s: 12, c: BLUE, a: 'end' }), FLOW);
}
{   // 2-B: an approaching object seen directly and through the pseudoscope (reflection: seen angle = 2 × tilt − true angle).
    const kx = 15, y0 = 272, ky = 15, tilt = Math.atan(EYE / 9);
    const list = pingpong(32).map(t => {
        const dist = lerp(14.5, 7, t); let s = '';
        for (const [cx, pseudo] of [[130, 0], [390, 1]]) {
            const a = Math.atan(EYE / dist), b = pseudo ? 2 * tilt - a : a, meet = EYE / Math.tan(b), o = [cx, y0 - dist * ky], len = Math.min(meet, 15.7);
            for (const [m, c] of [[1, RED], [-1, BLUE]]) { const E = [cx + m * EYE * kx, y0], v = [cx + m * (EYE - len * Math.tan(b)) * kx, y0 - len * ky]; s += path([E, v], { c, w: 1.6 }) + eye(...E, ...v, 9); }
            s += circle(...o, 9, { fill: '#e2c98f' }) + text(cx, 312, `会聚角 ${(2 * b * 180 / Math.PI).toFixed(0)}°`, { s: 13 });
        }
        return s;
    });
    const k = frames(list, 8, 16);
    save('fig-2-B', 520, 328, '动画：物体靠近时，直接看会聚角增大，透过拟视镜看会聚角反而减小', path([[260, 20], [260, 310]], { c: FAINT, w: 1 }) + text(130, 24, '直接看', { s: 12, c: GOLD }) + text(390, 24, '透过拟视镜看', { s: 12, c: GOLD }) + k.body, k.css);
}
{   // Cover: the stereoscope above a stereo pair of a cube, matching the series layout of Babbage's cover.
    const r = .72, a = square(r, D - r), b = square(r, D + r), E = '#e9d8b4', BG = '#1f2a30';
    const grid = Array.from({ length: 17 }, (_, i) => `<path d="M0 ${(i + 1) * 40}H1280" stroke="${E}" stroke-opacity=".05"/>`).join('');
    const cube = (ex, c, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + [a, b, ...join(a, b).slice(0, 4)].map(l => path(l.map(p => project(p, ex, 1.6)), { c, w: 2.2 })).join('') + '</g>';
    const m = p => [975 + p[0] * 36, 530 - p[1] * 36], hit = mirrorHit([EYE, -.6], [0, 6.2]);
    let art = '';
    for (const [s, c] of [[1, '#e2705c'], [-1, '#69b7cf']]) art += path([m([s * 6.2, 0]), m([s * hit[0], hit[1]]), m([s * EYE, -.6])], { c, w: 3.4 }) + path([m([s * hit[0], hit[1]]), m([0, 6.2])], { c, w: 2.2, dash: '6 8' }) + path([m([0, 0]), m([s * 2.6, 2.6])], { c: E, w: 6 }) + path([m([s * 6.3, -1.5]), m([s * 6.3, 1.5])], { c: E, w: 8 }) + circle(...m([s * EYE, -.75]), 13, { c: E, w: 2.8, fill: BG });
    save('cover', 1280, 720, '《视觉生理学贡献》封面，右侧为立体镜光路和合成的立方体', `<rect width="1280" height="720" fill="${BG}"/>` + grid + art + cube(-EYE, '#69b7cf', 975, 222, 1.02) + cube(EYE, '#e2705c', 975, 222, 1.02)
        + `<g fill="${E}" font-family="Songti SC,Noto Serif CJK SC,Source Han Serif SC,serif"><text x="90" y="314" font-size="66" font-weight="700">视觉生理学贡献</text><rect x="92" y="355" width="80" height="4"/><text x="90" y="412" font-size="25" font-style="italic" font-family="Georgia,serif">Contributions to the Physiology of Vision</text><text x="90" y="476" font-size="26">查尔斯·惠斯通 著</text><text x="90" y="516" font-size="26">臧宇航 译</text><text x="90" y="566" font-size="22" opacity=".72">1838 · 1852 年出版</text></g>`);
}

await mkdir(OUT, { recursive: true });
await Promise.all(Object.entries(files).map(([name, svg]) => writeFile(new URL(`${name}.svg`, OUT), svg)));
console.log(`Wrote ${Object.keys(files).length} figures`);
