// Draws every figure in the translation of the "Sketch of the Analytical Engine" (1843).
// The tables and the Bernoulli animation are produced by executing Lovelace's operations, not typed in.
// Run `node scripts/analytical-engine-figures.mjs` after a change; the SVG files are committed.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';

const OUT = new URL('../static/imgs/translation/analytical-engine/', import.meta.url);
const INK = '#3b3226', GOLD = '#8a6d3b', RED = '#c23b22', BLUE = '#1b7c9e', PAPER = '#fbf8f1', FAINT = '#b9ab8f', TINT = '#f3e6c4';
const f = n => String(Math.round(n * 100) / 100);
const files = {};
function save(name, w, h, label, body, css = '') {
    files[name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" font-family="'Times New Roman','Songti SC','Noto Serif CJK SC',serif" font-size="15" fill="none" stroke-linecap="round" stroke-linejoin="round">`
        + (css ? `<style>${css}</style>` : '') + `<rect width="${w}" height="${h}" rx="10" fill="${PAPER}"/>${body}</svg>\n`;
}
const line = (pts, o = {}) => `<path d="M${pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L')}${o.close ? 'Z' : ''}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.fill ? ` fill="${o.fill}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const circle = (x, y, r, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.5}"${o.fill ? ` fill="${o.fill}"` : ''}/>`;
const rect = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r ?? 3}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.4}"${o.fill ? ` fill="${o.fill}"` : ''}/>`;
// Text with sub- and superscripts: "V_{10}", "x^{n}". Letters in *...* are italic.
function rich(s) {
    let out = '', back = 0;
    for (const m of s.matchAll(/([_^])\{([^}]*)\}|\*([^*]+)\*|([^_^*]+)/g)) {
        const body = m[2] ?? m[3] ?? m[4], shift = m[1] ? (m[1] === '_' ? 4 : -6) : 0;
        const attr = (shift - back ? ` dy="${shift - back}"` : '') + (m[1] ? ' font-size="72%"' : '') + (m[3] ? ' font-style="italic"' : '');
        out += attr ? `<tspan${attr}>${body}</tspan>` : body;
        back = shift;
    }
    return out;
}
const text = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}"${o.s ? ` font-size="${o.s}"` : ''}${o.b ? ' font-weight="700"' : ''}>${rich(s)}</text>`;
const width = s => [...s.replace(/[_^]\{([^}]*)\}|\*/g, (_, a) => a ?? '')].length;
function arrow(p, q, o = {}) {
    const a = Math.atan2(q[1] - p[1], q[0] - p[0]), h = d => [q[0] - 9 * Math.cos(a + d), q[1] - 9 * Math.sin(a + d)];
    return line([p, q], { w: 2, ...o }) + line([h(.45), q, h(-.45)], { w: 2, ...o });
}
// "a/b" pieces are stacked fractions; the pieces are laid side by side and centred on x.
function formula(x, y, pieces, size = 15, c = INK) {
    const w = pieces.map(p => { const [a, b] = p.split('/'); return (b ? Math.max(width(a), width(b)) * size * .52 + 6 : width(p) * size * .56) + 2; });
    let at = x - w.reduce((a, b) => a + b, 0) / 2, out = '';
    pieces.forEach((p, i) => {
        const [a, b] = p.split('/'), mid = at + w[i] / 2;
        out += b ? text(mid, y - size * .42, a, { s: size, c }) + line([[at + 2, y - size * .12], [at + w[i] - 2, y - size * .12]], { w: 1, c }) + text(mid, y + size * .86, b, { s: size, c }) : text(mid, y + size * .2, p, { s: size, c });
        at += w[i];
    });
    return out;
}
const MOTION = '@media (prefers-reduced-motion:no-preference)';
// Frame-by-frame animation in CSS. With reduced motion, only the frame `still` is shown.
function frames(list, seconds, still = 0) {
    const n = list.length;
    const css = `.k{visibility:hidden}.k${still}{visibility:visible}${MOTION}{.k{visibility:hidden;animation:k ${seconds}s step-end infinite}${list.map((_, i) => `.k${i}{animation-delay:${(i * seconds / n - seconds).toFixed(6)}s}`).join('')}}@keyframes k{0%{visibility:visible}${Math.floor(1e6 / n) / 1e4}%{visibility:hidden}}`;
    return { css, body: list.map((s, i) => `<g class="k k${i}">${s}</g>`).join('') };
}
const brace = (x0, x1, y, up = false) => { const m = (x0 + x1) / 2, d = up ? -1 : 1; return line([[x0, y], [x0 + 5, y + 7 * d], [m - 6, y + 7 * d], [m, y + 14 * d], [m + 6, y + 7 * d], [x1 - 5, y + 7 * d], [x1, y]], { w: 1.3 }); };

/* ---------- 1. The three dials ---------- */
{
    const X = [130, 360, 590], names = ['*A*　平方数', '*B*　一阶差分', '*C*　二阶差分'], R = 82;
    const base = X.map((x, i) => circle(x, 130, R, { fill: '#fff', w: 2 }) + text(x, 30, names[i], { b: 1 })
        + Array.from({ length: 100 }, (_, k) => { const a = 2 * Math.PI * k / 100 - Math.PI / 2, r = k % 10 ? R - 5 : R - 10; return line([[x + R * Math.cos(a), 130 + R * Math.sin(a)], [x + r * Math.cos(a), 130 + r * Math.sin(a)]], { w: k % 10 ? .7 : 1.4 }); }).join('')
        + Array.from({ length: 10 }, (_, k) => { const a = 2 * Math.PI * k / 10 - Math.PI / 2; return text(x + 62 * Math.cos(a), 134 + 62 * Math.sin(a), String(k * 10), { s: 11, c: GOLD }); }).join('')).join('');
    const show = (v, hit, note) => X.map((x, i) => {
        const a = 2 * Math.PI * v[i] / 100 - Math.PI / 2, c = hit === i ? RED : hit === i + 1 ? BLUE : INK;
        return line([[x, 130], [x + 70 * Math.cos(a), 130 + 70 * Math.sin(a)]], { c, w: 3 }) + circle(x, 130, 4, { fill: c, c }) + text(x, 244, String(v[i]), { s: 26, b: 1, c });
    }).join('') + text(360, 282, note, { s: 16 });
    let [A, B] = [9, 5]; const C = 2;
    const list = [show([A, B, C], -1, '开始：指针放在 9、5、2 上')], squares = [A];
    for (let i = 0; i < 5; i++) {
        list.push(show([A, B += C, C], 2, `C 敲 ${C} 下，B 前进 ${C} 格，指着 ${B}`));
        list.push(show([A += B, B, C], 1, `B 敲 ${B} 下，A 前进 ${B} 格，指着 ${A}`));
        squares.push(A);
    }
    assert.deepEqual(squares, [9, 16, 25, 36, 49, 64]);
    const k = frames(list, list.length * 1.7, 2);
    save('fig-dials', 720, 302, '图 1：三只钟盘算出平方数', base + k.body, k.css);
}

/* ---------- 2. Store, mill and cards ---------- */
{
    const cx = i => 46 + 46 * i, start = [0, 84, 0, 0, 7, 0, 0, 0];
    const base = rect(16, 100, 376, 220, { c: FAINT, r: 8 }) + text(204, 344, '仓库', { b: 1, s: 17 })
        + rect(500, 100, 204, 220, { c: FAINT, r: 8 }) + text(602, 344, '磨坊', { b: 1, s: 17 });
    const digits = n => String(n).padStart(3, '0').split('');
    const column = (i, n, hot) => text(cx(i), 128, `V_{${i}}`, { c: hot ? RED : INK, b: hot }) + digits(n).map((d, k) => rect(cx(i) - 16, 144 + 34 * k, 32, 28, { r: 8, fill: hot ? TINT : '#fff', c: hot ? RED : INK }) + text(cx(i), 164 + 34 * k, d, { s: 17 })).join('');
    const cards = on => [['运算卡 ÷', 520, 'o'], ['取 V_{1}', 60, 'a'], ['取 V_{4}', 170, 'b'], ['放到 V_{7}', 280, 'c']].map(([s, x, key]) => rect(x, 28, 96, 40, { fill: on === key ? TINT : '#fff', c: on === key ? RED : GOLD, w: on === key ? 2.4 : 1.4 }) + text(x + 48, 53, s, { c: on === key ? RED : GOLD, s: 14 })).join('');
    const state = (v, on, hot, mill, extra = '') => cards(on) + v.map((n, i) => column(i, n, hot === i)).join('') + mill.map((m, i) => text(602, 160 + 44 * i, m, { s: 24 })).join('') + extra;
    const after1 = [0, 0, 0, 0, 7, 0, 0, 0], after2 = Array(8).fill(0), done = [0, 0, 0, 0, 0, 0, 0, 12];
    assert.equal(start[1] / start[4], done[7]);
    const k = frames([
        state(start, 'o', -1, ['÷'], text(602, 300, '准备做除法', { s: 14, c: RED })),
        state(after1, 'a', 1, ['84', '÷'], arrow([400, 160], [492, 160], { c: RED }) + text(446, 148, '84', { c: RED })),
        state(after2, 'b', 4, ['84', '÷', '7'], arrow([400, 240], [492, 240], { c: RED }) + text(446, 228, '7', { c: RED })),
        state(after2, '', -1, ['84', '÷', '7', '= 12']),
        state(done, 'c', 7, ['', '', '', '12'], arrow([492, 288], [400, 288], { c: BLUE }) + text(446, 276, '12', { c: BLUE })),
    ], 10, 4);
    save('fig-engine', 720, 362, '图 2：仓库、磨坊与卡片', base + k.body, k.css);
}

/* ---------- 3. Jacquard cards ---------- */
{
    const N = 9, pattern = Array.from({ length: 9 }, (_, r) => Array.from({ length: N }, (_, c) => Math.abs(r - 4) + Math.abs(c - 4) <= 4 && Math.abs(r - 4) + Math.abs(c - 4) !== 2));
    const y = i => 62 + 26 * i, tx = i => 420 + 32 * i, list = [];
    const cell = (r, c) => rect(tx(c) - 15, 170 + 13 * r, 30, 12, { r: 1, w: .6, c: FAINT, fill: pattern[r][c] ? GOLD : '#fff' });
    for (let r = 0; r < pattern.length; r++) for (const pressed of [0, 1]) {
        const cardX = pressed ? 110 : 60, lift = pattern[r];
        list.push(rect(cardX, 44, 24, 26 * N, { fill: TINT, c: GOLD, w: 2 }) + text(cardX + 12, 34, `第 ${r + 1} 张`, { s: 13, c: GOLD })
            + lift.map((up, i) => (up ? '' : circle(cardX + 12, y(i), 7, { fill: PAPER, c: GOLD }))
                + line([[pressed && up ? 136 : 108, y(i)], [pressed && up ? 288 : 260, y(i)]], { c: pressed && up ? RED : INK, w: 4 })
                + line([[tx(i), pressed && up ? 62 : 92], [tx(i), pressed && up ? 110 : 140]], { c: pressed && up ? RED : INK, w: 3 }) + circle(tx(i), pressed && up ? 62 : 92, 4, { c: pressed && up ? RED : INK, fill: '#fff' })).join('')
            + pattern.slice(0, r + pressed).map((row, q) => row.map((_, c) => cell(q, c)).join('')).join(''));
    }
    const base = text(196, 300, '卡片推向细杆', { s: 14, c: GOLD }) + text(548, 36, '经线：红色的被提起', { s: 14, c: GOLD }) + text(548, 306, '织出的图案', { s: 14, c: GOLD });
    const k = frames(list, 16, 17);
    save('fig-jacquard', 720, 320, '图 3：打孔卡片怎样选线', base + k.body, k.css);
}

/* ---------- 4. The loop for a·b^n ---------- */
{
    const n = 5, boxes = { in: [30, 60, 150, 56], mul: [250, 60, 170, 56], count: [250, 170, 170, 56], out: [500, 170, 190, 56] };
    const draw = on => Object.entries(boxes).map(([k, b]) => rect(...b, { fill: on === k ? TINT : '#fff', c: on === k ? RED : INK, w: on === k ? 2.6 : 1.5 })).join('')
        + text(105, 84, '放入 *a*、*b*、*n*') + text(105, 105, '计数装置标 *n* − 1', { s: 13 }) + text(335, 94, '再乘一次 *b*') + text(335, 194, '计数减一') + text(335, 215, '减到零了吗？', { s: 13 }) + text(595, 204, '乘以 *a*，得 *ab*^{n}');
    const base = arrow([180, 88], [246, 88]) + arrow([335, 116], [335, 166]) + line([[250, 198], [215, 198], [215, 104]], { w: 2 }) + arrow([215, 104], [246, 104]) + arrow([420, 198], [496, 198]) + text(196, 156, '没有', { s: 13, c: GOLD }) + text(458, 188, '是', { s: 13, c: GOLD });
    const sup = p => p > 1 ? `^{${p}}` : '', show = (on, count, p, a = '') => draw(on) + text(250, 276, `计数：${count}`, { s: 18, c: BLUE }) + text(450, 276, `V_{3}：*${a}b*${sup(p)}`, { s: 18, c: RED });
    let count = n - 1, p = 1; const list = [draw('in') + text(250, 276, `计数：${count}`, { s: 18, c: BLUE })];
    while (count) { list.push(show('mul', count, ++p)); list.push(show('count', --count, p)); }
    assert.equal(p, n); list.push(show('out', 0, p, 'a'));
    const k = frames(list, list.length * 1.3, list.length - 1);
    save('fig-loop', 720, 300, '图 4：求 a 乘 b 的 n 次方的循环', base + k.body, k.css);
}

/* ---------- 5, 6, 10. Rows of Variables ---------- */
// One column of the engine: name, sign, four discs and the square underneath.
function column(x, name, digits, box, w = 46) {
    return text(x, 30, name) + text(x, 52, '+') + digits.map((d, i) => text(x, 74 + 21 * i, d, { s: 16 })).join('') + rect(x - w / 2, 146, w, 38, { fill: '#fff', r: 1 })
        + (Array.isArray(box) ? formula(x, 166, box, 12) : text(x, 170, box));
}
const four = n => String(n).padStart(4, '0').split('');
{
    const xs = [150, 250, 350, 500];
    save('fig-columns-ab', 640, 236, '图 5：计算 a 乘 x 的 n 次方之前的变量柱',
        column(xs[0], 'V_{1}', four(5), '*a*') + column(xs[1], 'V_{2}', four(7), '*n*') + column(xs[2], 'V_{3}', four(98), '*x*') + column(xs[3], 'V_{4}', four(0), '*ax*^{n}', 60)
        + text(570, 30, '……') + brace(xs[0] - 23, xs[2] + 23, 192) + text(250, 226, '*ax*^{n}'));
    const at = i => 46 + 76 * i, box = ['*a*', '*n*', '*x*', '*ax*^{n}', '*b*', '*p*', '*y*', '*bpy*', ['*ax*^{n}/*bpy*']];
    save('fig-columns-nine', 720, 236, '图 6：两组计算和它们的商', box.map((b, i) => column(at(i) + (i === 8 ? 8 : 0), `V_{${i + 1}}`, four(0), b, i === 8 ? 58 : 46)).join('')
        + brace(at(0) - 23, at(2) + 23, 192) + text(at(1), 226, '*ax*^{n}') + brace(at(4) - 23, at(6) + 23, 192) + text(at(5), 226, '*bpy*'));
    const row = (y, result) => ['*a*', '*n*', '*x*', result].map((b, i) => { const x = [150, 250, 350, 500][i], w = i === 3 ? 90 : 50; return text(x, y, `V_{${i}}`) + rect(x - w / 2, y + 12, w, 38, { fill: '#fff', r: 1 }) + text(x, y + 37, b); }).join('') + brace(125, 375, y + 58) + text(250, y + 92, result);
    save('fig-columns-diff', 640, 270, '图 10：由函数改求微分系数', row(34, '*ax*^{n}') + row(164, '*anx*^{n−1}'));
}

/* ---------- 9. Note E ---------- */
{
    const row = (y, title, cols) => text(380, y, title, { b: 1 }) + brace(30, 730, y + 26, true) + cols.map(([x, name, b, v]) => name ? text(x, y + 48, name) + rect(x - 32, y + 58, 64, 36, { fill: '#fff', r: 1 }) + text(x, y + 82, b) + text(x, y + 114, v, { s: 13, c: GOLD }) : text(x, y + 48, '……')).join('');
    const s = ['', 'cos *θ*', 'cos 2*θ*', 'cos 3*θ*'], sub = i => i ? `_{${i}}` : '';
    save('fig-columns-trig', 760, 300, '图 9：注释 E 的数据柱和结果柱',
        row(26, '数据变量柱', [...[0, 1, 2, 3].map(i => [80 + 100 * i, `V_{${i}}`, `A${sub(i)}`, s[i]]), [480], [580, 'V_{10}', 'B', ''], [680, 'V_{11}', 'B_{1}', 'cos *θ*']])
        + row(170, '结果变量柱', [...[0, 1, 2, 3].map(i => [62 + 78 * i, `V_{${20 + i}}`, `BA${sub(i)}`, s[i]]), [366], ...[0, 1, 2, 3].map(i => [430 + 88 * i, `V_{${31 + i}}`, `B_{1}A${sub(i)}`, i ? `${s[i]}·cos *θ*` : 'cos *θ*'])]));
}

/* ---------- 7. Backing ---------- */
{
    const seq = [1, 2, 3, 4, 5, 6, 5, 4, 3, 4, 5, 6, 7], back = new Set([6, 7, 8]), px = 360;
    assert.deepEqual(seq.filter((_, q) => !back.has(q)), [1, 2, 3, 4, 5, 6, 4, 5, 6, 7]);
    const list = seq.map((at, i) => {
        const rev = back.has(i), c = rev ? BLUE : RED;
        const cards = Array.from({ length: 9 }, (_, k) => k + 1).map(k => { const x = px + (at - k) * 74, on = k === at; return x < 40 || x > 680 ? '' : rect(x - 32, 70, 64, 76, { fill: on ? TINT : '#fff', c: on ? c : k >= 4 && k <= 6 ? GOLD : FAINT, w: on ? 2.6 : 1.4 }) + text(x, 116, String(k), { s: 24, c: on ? c : INK }); }).join('');
        const a = (i % 2) * Math.PI / 4, sq = Array.from({ length: 4 }, (_, q) => [px + 34 * Math.cos(a + q * Math.PI / 2 + Math.PI / 4), 192 + 34 * Math.sin(a + q * Math.PI / 2 + Math.PI / 4)]);
        const again = i > 8 && i < 12;
        return cards + line(sq, { close: 1, fill: '#fff', w: 2 }) + circle(px, 192, 4, { fill: INK })
            + (rev ? arrow([470, 192], [410, 192], { c }) : arrow([410, 192], [470, 192], { c }))
            + text(480, 197, rev ? '棱柱倒转，不做运算' : again ? '第二次使用' : i === 12 ? '继续向前' : '棱柱向前', { a: 'start', c })
            + text(px, 40, `已用过的卡片：${seq.slice(0, i + 1).filter((_, q) => !back.has(q)).join('、')}`, { s: 15 });
    });
    const k = frames(list, 18, 9);
    save('fig-backing', 720, 250, '图 7：让卡片回退', k.body, k.css);
}

/* ---------- 8, 11. Tables of Variables ---------- */
// cols: {name, index, box, w}; rows: {no, op, cells: Map(column -> string | pieces)}
function table(name, label, groups, cols, rows, digits, sign) {
    const X = [], lead = 84; let x = lead; for (const c of cols) { X.push(x); x += c.w; } const W = x + 14;
    const top = 40, head = 176, rh = 46; const H = top + head + rows.reduce((s, r) => s + (r.h || rh), 0) + 14;
    let out = '', gx = lead;
    for (const [title, count] of groups) { const w = cols.slice(cols.length && X.indexOf(gx), X.indexOf(gx) + count).reduce((s, c) => s + c.w, 0); out += text(gx + w / 2, 27, title, { b: 1, s: 16 }) + line([[gx, 10], [gx, H - 14]], { w: 1.8 }); gx += w; }
    out += line([[14, 10], [W - 14, 10], [W - 14, H - 14], [14, H - 14]], { close: 1, w: 1.8 }) + line([[lead, top], [W - 14, top]], { w: 1 }) + line([[14, top + head], [W - 14, top + head]], { w: 1.8 }) + line([[48, 10], [48, H - 14]], { w: 1 });
    out += ['运', '算', '序', '号'].map((s, i) => text(31, 74 + 20 * i, s, { s: 14 })).join('') + ['运', '算', '性', '质'].map((s, i) => text(66, 74 + 20 * i, s, { s: 14 })).join('');
    cols.forEach((c, i) => {
        const m = X[i] + c.w / 2; if (i) out += line([[X[i], top], [X[i], H - 14]], { w: .7, c: FAINT });
        out += text(m, 62, `^{${c.index}}V_{${c.name}}`) + (sign ? text(m, 82, '+') : circle(m, 77, 6, { w: 1.1 })) + (c.note ? text(m, 106, c.note, { s: 13 }) + text(m, 124, '小数', { s: 13 }) : digits(c).map((d, q) => text(m, 103 + 17 * q, d)).join(''));
        out += rect(X[i] + 6, 168, c.w - 12, 40, { r: 1, w: 1.1, fill: '#fff' }) + (c.box ? (Array.isArray(c.box) ? formula(m, 188, c.box, 14) : text(m, 193, c.box)) : '');
    });
    let y = top + head; const seen = new Set();
    for (const r of rows) {
        const h = r.h || rh; if (r.band) { out += rect(14, y, W - 28, h, { fill: TINT, r: 0, w: .8 }) + text(W / 2, y + h / 2 + 5, r.band, { b: 1 }); y += h; continue; }
        if (r.rule) out += line([[14, y], [W - 14, y]], { w: 1.4 });
        out += text(31, y + h / 2 + 5, String(r.no)) + text(66, y + h / 2 + 5, r.op, { s: 18 });
        cols.forEach((c, i) => {
            const v = r.cells[c.name], m = X[i] + c.w / 2;
            if (v !== undefined) { seen.add(c.name); out += Array.isArray(v) ? formula(m, y + h / 2, v, 14) : text(m, y + h / 2 + 5, v, v === '0' ? { b: 1, c: RED } : {}); }
            else if (seen.has(c.name) || c.index) out += text(m, y + h / 2 + 3, '····', { c: FAINT, s: 13 });
        });
        y += h;
    }
    save(name, W, H, label, out);
}
{
    // Note D: run Menabrea's eleven operations symbolically and record which columns change.
    const ops = [['×', 0, 4, 6], ['×', 3, 1, 7], ['×', 2, 4, 8], ['×', 5, 1, 9], ['×', 0, 5, 10], ['×', 2, 3, 11], ['−', 6, 7, 12], ['−', 8, 9, 13], ['−', 10, 11, 14], ['÷', 13, 12, 15], ['÷', 14, 12, 16]];
    const names = { 0: '*m*', 1: '*n*', 2: '*d*', 3: '*m*′', 4: '*n*′', 5: '*d*′', 6: '*mn*′', 7: '*m*′*n*', 8: '*dn*′', 9: '*d*′*n*', 10: '*d*′*m*', 11: '*dm*′', 12: '*mn*′ − *m*′*n*', 13: '*dn*′ − *d*′*n*', 14: '*d*′*m* − *dm*′', 15: ['*dn*′ − *d*′*n*/*mn*′ − *m*′*n*', '= *x*'], 16: ['*d*′*m* − *dm*′/*mn*′ − *m*′*n*', '= *y*'] };
    // Check the program with numbers: 2x + 3y = 13, 5x + 7y = 31 gives x = 2, y = 3.
    const V = [2, 3, 13, 5, 7, 31]; const go = { '×': (a, b) => a * b, '−': (a, b) => a - b, '÷': (a, b) => a / b };
    for (const [o, a, b, r] of ops) V[r] = go[o](V[a], V[b]); assert.deepEqual([V[15], V[16]], [2, 3]);
    const last = {}; ops.forEach(([, a, b], i) => { last[a] = i; last[b] = i; });
    const rows = ops.map(([op, a, b, r], i) => ({ no: i + 1, op, cells: { [a]: last[a] === i ? '0' : names[a], [b]: last[b] === i ? '0' : names[b], [r]: names[r] } }));
    const cols = Array.from({ length: 17 }, (_, i) => ({ name: i, index: i < 6 ? 1 : 0, box: i < 6 || i > 14 ? names[i] : '', w: i < 12 ? 50 : i < 15 ? 112 : 140 }));
    table('fig-note-d', '图 8：注释 D 附图', [['数据变量柱', 6], ['工作变量柱', 9], ['结果变量柱', 2]], cols, rows, () => ['0', '0', '0', '0'], true);
}

/* ---------- 11, 12. Note G ---------- */
const gcd = (a, b) => b ? gcd(b, a % b) : a < 0n ? -a : a;
const Q = (n, d = 1n) => { n = BigInt(n); d = BigInt(d); const g = gcd(n, d) * (d < 0n ? -1n : 1n); return { n: n / g, d: d / g }; };
const calc = { '×': (a, b) => Q(a.n * b.n, a.d * b.d), '÷': (a, b) => Q(a.n * b.d, a.d * b.n), '+': (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d), '−': (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d) };
const show = q => q.d === 1n ? `${q.n}`.replace('-', '−') : `${q.n}/${q.d}`.replace('-', '−');
// [number, operation, first column, second column, result columns, columns cleared]; b is the column of the next Bernoulli number.
// The 1843 table clears V11 at operation 21, but the repetition needs its value, so the program keeps it.
const program = (b = 22) => [
    [1, '×', 2, 3, [4, 5, 6], []], [2, '−', 4, 1, [4], []], [3, '+', 5, 1, [5], []], [4, '÷', 4, 5, [11], [4, 5]], [5, '÷', 11, 2, [11], []], [6, '−', 13, 11, [13], [11]], [7, '−', 3, 1, [10], []],
    [8, '+', 2, 7, [7], []], [9, '÷', 6, 7, [11], []], [10, '×', 21, 11, [12], []], [11, '+', 12, 13, [13], [12]], [12, '−', 10, 1, [10], []],
    [13, '−', 6, 1, [6], []], [14, '+', 1, 7, [7], []], [15, '÷', 6, 7, [8], []], [16, '×', 8, 11, [11], [8]], [17, '−', 6, 1, [6], []], [18, '+', 1, 7, [7], []], [19, '÷', 6, 7, [9], []], [20, '×', 9, 11, [11], [9]], [21, '×', b, 11, [12], []], [22, '+', 12, 13, [13], [12]], [23, '−', 10, 1, [10], []]];
const flip = { n: -1n, d: 1n };
function run(n, B, trace = () => {}, asPrinted = false) {
    const V = Array.from({ length: 60 }, () => Q(0)); V[1] = Q(1); V[2] = Q(2); V[3] = Q(n); B.forEach((q, i) => { V[21 + i] = q; });
    const step = ([no, op, a, b, to, clear]) => { if (asPrinted && no === 4) [a, b] = [b, a]; const r = calc[op](V[a], V[b]); for (const c of clear) V[c] = Q(0); for (const c of to) V[c] = r; trace({ no, op, a, b, to, clear, r, V: [...V] }); };
    const p = program(); p.slice(0, 7).forEach(step);
    if (V[10].n > 0n) { p.slice(7, 12).forEach(step); for (let b = 22; V[10].n > 0n; b++) program(b).slice(12).forEach(step); }
    const out = 20 + n; V[out] = calc['×'](V[13], flip); V[13] = Q(0); trace({ no: 24, op: '+', a: 13, b: out, to: [out], clear: [13], r: V[out], V: [...V], neg: 1 });
    V[3] = calc['+'](V[1], V[3]); V[6] = Q(0); V[7] = Q(0); trace({ no: 25, op: '+', a: 1, b: 3, to: [3], clear: [6, 7], r: V[3], V: [...V] });
    return V[out];
}
{
    const B = []; for (let n = 1; n <= 6; n++) B.push(run(n, B));
    assert.deepEqual(B.map(show), ['1/6', '−1/30', '1/42', '−1/30', '5/66', '−691/2730']);
    assert.equal(show(run(1, [], undefined, true)), '3/2');

    const A0 = ['−', '1/2', '·', '2*n*−1/2*n*+1'], A1 = '2*n*/2', A3 = ['2*n*/2', '·', '2*n*−1/3', '·', '2*n*−2/4'];
    const c = (no, op, cells, o = {}) => ({ no, op, cells, ...o });
    const rows = [
        c(1, '×', { 2: '2', 3: '*n*', 4: '2*n*', 5: '2*n*', 6: '2*n*' }), c(2, '−', { 1: '1', 4: '2*n*−1' }), c(3, '+', { 1: '1', 5: '2*n*+1' }), c(4, '÷', { 4: '0', 5: '0', 11: ['2*n*−1/2*n*+1'] }), c(5, '÷', { 2: '2', 11: ['1/2', '·', '2*n*−1/2*n*+1'] }), c(6, '−', { 11: '0', 13: [...A0, '= A_{0}'] }), c(7, '−', { 1: '1', 3: '*n*', 10: '*n*−1' }),
        c(8, '+', { 2: '2', 7: '2' }, { rule: 1 }), c(9, '÷', { 6: '2*n*', 7: '2', 11: [A1, '= A_{1}'] }), c(10, '×', { 11: [A1, '= A_{1}'], 12: ['B_{1}·', A1, '= B_{1}A_{1}'], 21: 'B_{1}' }), c(11, '+', { 12: '0', 13: [...A0, '+ B_{1}·', A1] }), c(12, '−', { 1: '1', 10: '*n*−2' }),
        c(13, '−', { 1: '1', 6: '2*n*−1' }, { rule: 1 }), c(14, '+', { 1: '1', 7: '3' }), c(15, '÷', { 6: '2*n*−1', 7: '3', 8: ['2*n*−1/3'] }), c(16, '×', { 8: '0', 11: ['2*n*/2', '·', '2*n*−1/3'] }), c(17, '−', { 1: '1', 6: '2*n*−2' }), c(18, '+', { 1: '1', 7: '4' }), c(19, '÷', { 6: '2*n*−2', 7: '4', 9: ['2*n*−2/4'] }), c(20, '×', { 9: '0', 11: [...A3, '= A_{3}'] }), c(21, '×', { 11: '0', 12: 'B_{3}A_{3}', 22: 'B_{3}' }), c(22, '+', { 12: '0', 13: 'A_{0} + B_{1}A_{1} + B_{3}A_{3}' }), c(23, '−', { 1: '1', 10: '*n*−3' }),
        { band: '以下重复运算 13 至 23', h: 34 }, c(24, '+', { 13: '0', 24: 'B_{7}' }), c(25, '+', { 1: '1', 3: '*n*+1', 6: '0', 7: '0' })];
    // The columns that change in the table must be the ones the program writes or clears.
    const p = [...program(), [24, '+', 13, 24, [24], [13]], [25, '+', 1, 3, [3], [6, 7]]];
    for (const [no, op, , , to, clear] of p) { const r = rows.find(q => q.no === no); assert.equal(r.op, op); for (const k of to) assert.ok(r.cells[k] && r.cells[k] !== '0', `op ${no} V${k}`); for (const k of clear) assert.equal(r.cells[k], '0', `op ${no} V${k}`); }
    const w = { 1: 38, 2: 38, 3: 48, 4: 62, 5: 62, 6: 62, 7: 38, 8: 62, 9: 62, 10: 54, 11: 196, 12: 142, 13: 206, 21: 50, 22: 50, 23: 50, 24: 50 }, box = { 1: '1', 2: '2', 3: '*n*', 21: 'B_{1}', 22: 'B_{3}', 23: 'B_{5}', 24: 'B_{7}' };
    const cols = Object.keys(w).map(k => ({ name: +k, index: k < 4 || (k > 20 && k < 24) ? 1 : 0, w: w[k], box: box[k] || '', note: k > 20 && k < 24 ? box[k] : '' }));
    table('fig-note-g', '图 11：各变量柱在二十五步运算中的变化', [['数据', 3], ['工作变量柱', 10], ['结果变量柱', 4]], cols, rows, c => ['0', '0', { 1: '1', 2: '2', 3: '4' }[c.name] || '0'], false);

    // The animation: every step for n = 4, with exact fractions.
    const pos = {}; [1, 2, 3].forEach((k, i) => { pos[k] = [60 + 100 * i, 150]; }); [21, 22, 23, 24].forEach((k, i) => { pos[k] = [400 + 90 * i, 150]; });
    [4, 5, 6, 7, 8].forEach((k, i) => { pos[k] = [60 + 100 * i, 250]; }); [9, 10, 11, 12, 13].forEach((k, i) => { pos[k] = [60 + 100 * i, 350]; });
    const title = { 3: '*n*', 6: '分子', 7: '分母', 8: '因式', 9: '因式', 10: '还剩几轮', 11: '系数 A', 12: 'B × A', 13: '累加', 21: 'B_{1}', 22: 'B_{3}', 23: 'B_{5}', 24: 'B_{7}' };
    const base = Object.entries(pos).map(([k, [x, y]]) => text(x, y - 32, `V_{${k}}`, { b: 1 }) + (title[k] ? text(x, y + 38, title[k], { s: 12, c: GOLD }) : '')).join('') + text(160, 98, '数据', { s: 14, c: GOLD }) + text(535, 98, '结果', { s: 14, c: GOLD });
    const val = (q, x, y, col) => q.d === 1n ? text(x, y + 6, show(q), { s: 17, c: col }) : formula(x, y + 1, [show(q)], 14, col);
    const list = []; let round = 0;
    const phase = no => no < 8 ? '求 A_{0}' : no < 13 ? '加上 A_{1}B_{1}' : no < 24 ? `加上 A_{${2 * round + 1}}B_{${2 * round + 1}}（循环第 ${round} 轮）` : no === 24 ? '变号，得到 B_{7}' : '*n* 加一，准备算下一个数';
    const result = run(4, B.slice(0, 3), s => {
        if (s.no === 13) round++;
        const what = s.neg ? 'V_{24} = −V_{13}' : `V_{${s.a}} ${s.op} V_{${s.b}} → ${s.to.map(k => `V_{${k}}`).join('、')}`;
        list.push(text(30, 38, `运算 ${s.no}`, { a: 'start', s: 20, b: 1 }) + text(140, 38, what, { a: 'start', s: 20, c: RED }) + text(30, 68, phase(s.no), { a: 'start', s: 15, c: BLUE })
            + Object.entries(pos).map(([k, [x, y]]) => { k = +k; const wrote = s.to.includes(k), read = k === s.a || k === s.b, col = wrote ? RED : read ? BLUE : INK; return rect(x - 40, y - 24, 80, 46, { fill: wrote ? TINT : '#fff', c: wrote ? RED : read ? BLUE : FAINT, w: wrote || read ? 2.4 : 1.2 }) + val(s.V[k], x, y, col); }).join(''));
    });
    assert.equal(show(result), '−1/30'); assert.equal(list.length, 36); assert.equal(round, 2);
    const legend = rect(570, 226, 16, 16, { c: BLUE, w: 2.4 }) + text(596, 240, '取出的数', { a: 'start', s: 13 }) + rect(570, 256, 16, 16, { c: RED, w: 2.4, fill: TINT }) + text(596, 270, '放上的结果', { a: 'start', s: 13 });
    const k = frames(list, list.length * 2, 34);
    save('fig-run', 720, 406, '图 12：逐步执行注释 G 的程序', base + legend + k.body, k.css);
}

/* ---------- Cover: columns of discs fed by a chain of punched cards ---------- */
{
    const BG = '#1f2a30', CREAM = '#e9d8b4', C1 = '#69b7cf', C2 = '#e2705c';
    const grid = Array.from({ length: 17 }, (_, i) => `<path d="M0 ${40 * (i + 1)}H1280" stroke="${CREAM}" stroke-opacity=".05"/>`).join('');
    const art = Array.from({ length: 5 }, (_, i) => {   // Cards; the hole pattern is decorative.
        const x = 748 + 94 * i; return rect(x, 150, 80, 122, { c: CREAM, w: 2.6, fill: BG, r: 5 }) + (i ? line([[x - 14, 178], [x, 178]], { c: CREAM, w: 2 }) + line([[x - 14, 244], [x, 244]], { c: CREAM, w: 2 }) : '')
            + Array.from({ length: 12 }, (_, q) => circle(x + 20 + 20 * (q % 3), 172 + 26 * Math.floor(q / 3), 5.5, '100101011010 011010110001 110001010110 001110100101 101010011100'.split(' ')[i][q] === '0' ? { c: CREAM, w: 1.4 } : { c: C2, w: 0, fill: C2 })).join('');
    }).join('') + ['0001', '0002', '0042', '0030', '0007'].map((n, i) => {
        const x = 788 + 94 * i; return line([[x, 312], [x, 566]], { c: CREAM, w: 5 }) + [...n].map((d, q) => { const c = q < n.search(/[1-9]/) ? CREAM : C1; return `<ellipse cx="${x}" cy="${350 + 58 * q}" rx="38" ry="22" fill="${BG}" stroke="${c}" stroke-width="2.8"/>` + text(x, 359 + 58 * q, d, { s: 26, c }); }).join('');
    }).join('');
    const t = (y, s, size, extra = '') => `<text x="90" y="${y}" fill="${CREAM}" font-family="${/^[A-Z]/.test(s) ? 'Georgia,serif' : 'Songti SC,Noto Serif CJK SC,Source Han Serif SC,serif'}" font-size="${size}"${extra}>${s}</text>`;
    save('cover', 1280, 720, '《分析机概论》封面，右侧为打孔卡片和数字柱', `<rect width="1280" height="720" fill="${BG}"/>` + grid + art
        + t(314, '分析机概论', 66, ' font-weight="700"') + `<rect x="92" y="355" width="80" height="4" fill="${CREAM}"/>` + t(412, 'Sketch of the Analytical Engine', 25, ' font-style="italic"') + t(476, '梅纳布雷亚 著　艾达·洛夫莱斯 注', 26) + t(516, '臧宇航 译', 26) + t(566, '1843 年原著', 22, ' opacity=".72"'));
}

await mkdir(OUT, { recursive: true });
await Promise.all(Object.entries(files).map(([name, svg]) => writeFile(new URL(`${name}.svg`, OUT), svg)));
console.log(`${Object.keys(files).length} figures`);
