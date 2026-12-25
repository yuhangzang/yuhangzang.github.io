// Draws every figure and the cover for the Chinese translation of George Boole's
// "The Mathematical Analysis of Logic" (1847).
// Run `node scripts/boole-figures.mjs` after a change; the SVG files are committed.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';

const OUT = new URL('../static/imgs/translation/boole/', import.meta.url);
const INK = '#3b3226', GOLD = '#8a6d3b', RED = '#c23b22', BLUE = '#1b7c9e', PAPER = '#fbf8f1', FAINT = '#b9ab8f', TINT = '#f3e6c4', DARK = '#6d5b42', LIGHT = '#e6dcc5';
const f = n => String(Math.round(n * 100) / 100);
const files = {};

function save(name, w, h, label, body, css = '') {
    files[name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" font-family="'Times New Roman','Songti SC','Noto Serif CJK SC',serif" font-size="15" fill="none" stroke-linecap="round" stroke-linejoin="round">`
        + (css ? `<style>${css}</style>` : '') + `<rect width="${w}" height="${h}" rx="10" fill="${PAPER}"/>${body}</svg>\n`;
}

const line = (pts, o = {}) => `<path d="M${pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L')}${o.close ? 'Z' : ''}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.5}"${o.fill ? ` fill="${o.fill}"` : ''}${o.op ? ` stroke-opacity="${o.op}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const circle = (x, y, r, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.5}"${o.fill ? ` fill="${o.fill}"` : ''}${o.op ? ` fill-opacity="${o.op}"` : ''}/>`;
const rect = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r ?? 4}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.4}"${o.fill ? ` fill="${o.fill}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const text = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}"${o.s ? ` font-size="${o.s}"` : ''}${o.b ? ' font-weight="700"' : ''}${o.i ? ' font-style="italic"' : ''}>${s}</text>`;

/* ---------- Fig 1: Elective operators acting on Universe 1 ---------- */
{
    const panels = [
        {
            title: 'x（选取类 X）', sub: '从论域 1 中选出全部 X', draw: (ox, oy) =>
                rect(ox, oy, 140, 108, { fill: '#fff', c: FAINT })
                + circle(ox + 70, oy + 54, 38, { fill: BLUE, op: .28, c: BLUE, w: 2 })
                + text(ox + 12, oy + 20, '1', { a: 'start', s: 13, c: GOLD, b: 1 })
                + text(ox + 70, oy + 59, 'x', { s: 19, i: 1, b: 1, c: BLUE })
        },
        {
            title: '1 − x（补类非 X）', sub: '论域 1 中不属于 X 的部分', draw: (ox, oy) =>
                rect(ox, oy, 140, 108, { fill: '#e8d7b2', c: GOLD, w: 1.8 })
                + circle(ox + 70, oy + 54, 38, { fill: '#fff', c: INK, w: 1.6 })
                + text(ox + 12, oy + 20, '1−x', { a: 'start', s: 13, c: DARK, b: 1 })
                + text(ox + 70, oy + 59, 'x', { s: 17, i: 1, c: FAINT })
        },
        {
            title: 'xy（先后选取 X 与 Y）', sub: '满足交换律 xy = yx', draw: (ox, oy) =>
                `<clipPath id="cx1"><circle cx="${ox + 54}" cy="${oy + 54}" r="36"/></clipPath>`
                + rect(ox, oy, 140, 108, { fill: '#fff', c: FAINT })
                + circle(ox + 54, oy + 54, 36, { c: INK, w: 1.4 })
                + circle(ox + 86, oy + 54, 36, { c: INK, w: 1.4 })
                + `<circle cx="${ox + 86}" cy="${oy + 54}" r="36" fill="${RED}" fill-opacity=".38" clip-path="url(#cx1)"/>`
                + text(ox + 34, oy + 58, 'x', { s: 15, i: 1, c: DARK })
                + text(ox + 106, oy + 58, 'y', { s: 15, i: 1, c: DARK })
                + text(ox + 70, oy + 58, 'xy', { s: 15, i: 1, b: 1, c: RED })
        },
        {
            title: 'x² = x（指数律）', sub: '对 X 再选一次 X，结果不变', draw: (ox, oy) =>
                rect(ox, oy, 140, 108, { fill: '#fff', c: FAINT })
                + circle(ox + 70, oy + 54, 38, { fill: BLUE, op: .28, c: BLUE, w: 2.2 })
                + circle(ox + 70, oy + 54, 31, { c: RED, w: 1.5, dash: '5 4' })
                + text(ox + 70, oy + 59, 'x² = x', { s: 16, i: 1, b: 1, c: INK })
        }
    ];
    const body = panels.map((p, i) => {
        const x = 28 + i * 166, y = 44;
        return text(x + 70, 28, p.title, { b: 1, s: 14.5 }) + p.draw(x, y) + text(x + 70, 174, p.sub, { s: 12.5, c: GOLD });
    }).join('');
    save('fig-elective', 694, 196, '图 1：选择符号对论域 1 的作用与指数律', body);
}

/* ---------- Fig 2: Four Categorical Propositions A, E, I, O ---------- */
{
    const cards = [
        {
            code: 'A', name: '全称肯定', zh: '凡 X 皆 Y', eq: 'xy = x  或  x(1 − y) = 0',
            draw: (cx, cy) =>
                `<clipPath id="ca"><circle cx="${cx - 18}" cy="${cy}" r="36"/></clipPath>`
                + rect(cx - 86, cy - 50, 172, 100, { fill: '#fff', c: FAINT })
                + circle(cx - 18, cy, 36, { fill: '#f3d8d1', c: RED, w: 1.6 })
                + `<circle cx="${cx + 18}" cy="${cy}" r="36" fill="#fff" clip-path="url(#ca)"/>`
                + circle(cx - 18, cy, 36, { c: INK, w: 1.5 })
                + circle(cx + 18, cy, 36, { c: INK, w: 1.5 })
                + text(cx - 34, cy + 5, '0', { b: 1, s: 16, c: RED })
                + text(cx - 58, cy - 30, 'X', { b: 1, s: 13, c: DARK }) + text(cx + 58, cy - 30, 'Y', { b: 1, s: 13, c: DARK })
        },
        {
            code: 'E', name: '全称否定', zh: '无 X 为 Y', eq: 'xy = 0',
            draw: (cx, cy) =>
                `<clipPath id="ce"><circle cx="${cx - 18}" cy="${cy}" r="36"/></clipPath>`
                + rect(cx - 86, cy - 50, 172, 100, { fill: '#fff', c: FAINT })
                + `<circle cx="${cx + 18}" cy="${cy}" r="36" fill="#f3d8d1" clip-path="url(#ce)"/>`
                + circle(cx - 18, cy, 36, { c: INK, w: 1.5 })
                + circle(cx + 18, cy, 36, { c: INK, w: 1.5 })
                + text(cx, cy + 5, '0', { b: 1, s: 16, c: RED })
                + text(cx - 58, cy - 30, 'X', { b: 1, s: 13, c: DARK }) + text(cx + 58, cy - 30, 'Y', { b: 1, s: 13, c: DARK })
        },
        {
            code: 'I', name: '特称肯定', zh: '有 X 为 Y', eq: 'v = xy',
            draw: (cx, cy) =>
                `<clipPath id="ci"><circle cx="${cx - 18}" cy="${cy}" r="36"/></clipPath>`
                + rect(cx - 86, cy - 50, 172, 100, { fill: '#fff', c: FAINT })
                + `<circle cx="${cx + 18}" cy="${cy}" r="36" fill="${BLUE}" fill-opacity=".28" clip-path="url(#ci)"/>`
                + circle(cx - 18, cy, 36, { c: INK, w: 1.5 })
                + circle(cx + 18, cy, 36, { c: INK, w: 1.5 })
                + text(cx, cy + 5, 'v', { b: 1, i: 1, s: 17, c: BLUE })
                + text(cx - 58, cy - 30, 'X', { b: 1, s: 13, c: DARK }) + text(cx + 58, cy - 30, 'Y', { b: 1, s: 13, c: DARK })
        },
        {
            code: 'O', name: '特称否定', zh: '有 X 非 Y', eq: 'v = x(1 − y)',
            draw: (cx, cy) =>
                `<clipPath id="co"><circle cx="${cx - 18}" cy="${cy}" r="36"/></clipPath>`
                + rect(cx - 86, cy - 50, 172, 100, { fill: '#fff', c: FAINT })
                + circle(cx - 18, cy, 36, { fill: BLUE, op: .28, c: BLUE, w: 1.5 })
                + `<circle cx="${cx + 18}" cy="${cy}" r="36" fill="#fff" clip-path="url(#co)"/>`
                + circle(cx - 18, cy, 36, { c: INK, w: 1.5 })
                + circle(cx + 18, cy, 36, { c: INK, w: 1.5 })
                + text(cx - 34, cy + 5, 'v', { b: 1, i: 1, s: 17, c: BLUE })
                + text(cx - 58, cy - 30, 'X', { b: 1, s: 13, c: DARK }) + text(cx + 58, cy - 30, 'Y', { b: 1, s: 13, c: DARK })
        }
    ];
    let body = '';
    cards.forEach((c, idx) => {
        const col = idx % 2, row = Math.floor(idx / 2);
        const cx = 170 + col * 320, cy = 114 + row * 196;
        body += rect(cx - 144, cy - 86, 288, 176, { r: 8, fill: PAPER, c: LIGHT, w: 1.4 });
        body += circle(cx - 118, cy - 64, 13, { fill: c.code === 'A' || c.code === 'E' ? RED : BLUE, c: 'none' });
        body += text(cx - 118, cy - 59, c.code, { c: '#fff', b: 1, s: 14 });
        body += text(cx - 96, cy - 59, `${c.name}：${c.zh}`, { a: 'start', b: 1, s: 15 });
        body += c.draw(cx, cy + 8);
        body += text(cx, cy + 78, c.eq, { s: 14.5, b: 1, i: 1, c: INK });
    });
    body += text(330, 424, '红色标 0 表示该区域为空类；蓝色标 v 表示该区域非空（由不定选择符号 v 标出）', { s: 13, c: GOLD });
    save('fig-propositions', 660, 444, '图 2：四类直言命题（A、E、I、O）的布尔方程', body);
}

/* ---------- Fig 3: Syllogism by algebraic elimination of middle term y ---------- */
{
    const box = (x, y, w, h, top, eq, color = INK) =>
        rect(x, y, w, h, { r: 6, fill: '#fff', c: color, w: 1.6 })
        + text(x + w / 2, y + 22, top, { s: 13.5, c: GOLD })
        + text(x + w / 2, y + 48, eq, { s: 16, b: 1, i: 1, c: color });
    const arr = (x1, y1, x2, y2, c = GOLD) =>
        line([[x1, y1], [x2, y2]], { c, w: 1.8 })
        + line([[x2 - 8, y2 - 5], [x2, y2], [x2 - 8, y2 + 5]], { c, w: 1.8 });

    let s = '';
    // Row 1: Barbara (matching Boole's Ch. 5 notation: X major, Y middle, Z minor)
    s += text(28, 34, '例一：Barbara（第一格 AAA）', { a: 'start', b: 1, s: 16, c: BLUE });
    s += box(28, 48, 178, 66, '大前提：凡 Y 皆 X', 'y(1 − x) = 0', INK);
    s += box(28, 128, 178, 66, '小前提：凡 Z 皆 Y', 'z(1 − y) = 0', INK);
    s += arr(206, 81, 260, 114, BLUE) + arr(206, 161, 260, 128, BLUE);
    s += box(260, 88, 176, 66, '消去中项 y', 'z = zy → z(1 − x) = 0', BLUE);
    s += arr(436, 121, 486, 121, RED);
    s += box(486, 88, 186, 66, '结论：凡 Z 皆 X', 'z(1 − x) = 0', RED);

    // Divider
    s += line([[28, 214], [672, 214]], { c: LIGHT, w: 1.2, dash: '6 5' });

    // Row 2: Celarent
    s += text(28, 244, '例二：Celarent（第一格 EAE）', { a: 'start', b: 1, s: 16, c: BLUE });
    s += box(28, 258, 178, 66, '大前提：无 Y 为 X', 'yx = 0', INK);
    s += box(28, 338, 178, 66, '小前提：凡 Z 皆 Y', 'z = zy', INK);
    s += arr(206, 291, 260, 324, BLUE) + arr(206, 371, 260, 338, BLUE);
    s += box(260, 298, 176, 66, '两式相乘消去 y', 'zx = (zy)x = z(yx) = 0', BLUE);
    s += arr(436, 331, 486, 331, RED);
    s += box(486, 298, 186, 66, '结论：无 Z 为 X', 'zx = 0', RED);

    save('fig-syllogism', 700, 424, '图 3：通过代数消元推导三段论', s);
}

/* ---------- Fig 4: Boolean Expansion Theorem for f(x, y) ---------- */
{
    const cells = [
        { x: 0, y: 0, mod: 'f(1, 1)', con: 'xy', zh: '既是 X 又是 Y', fill: '#dceef4', c: BLUE },
        { x: 1, y: 0, mod: 'f(1, 0)', con: 'x(1 − y)', zh: '是 X 而非 Y', fill: '#f4e8cd', c: GOLD },
        { x: 0, y: 1, mod: 'f(0, 1)', con: '(1 − x)y', zh: '非 X 而是 Y', fill: '#f5ded8', c: RED },
        { x: 1, y: 1, mod: 'f(0, 0)', con: '(1 − x)(1 − y)', zh: '既非 X 又非 Y', fill: '#ece7dc', c: DARK },
    ];
    // Verify partition of unity algebraically for all (x, y) in {0, 1}^2
    for (const x of [0, 1]) for (const y of [0, 1]) {
        const sum = x * y + x * (1 - y) + (1 - x) * y + (1 - x) * (1 - y);
        assert.equal(sum, 1);
    }
    const ox = 110, oy = 86, cw = 240, ch = 116;
    let s = text(350, 32, 'f(x, y) = f(1,1)xy + f(1,0)x(1−y) + f(0,1)(1−x)y + f(0,0)(1−x)(1−y)', { b: 1, i: 1, s: 15.5, c: INK });
    s += text(ox + cw / 2, oy - 14, 'y = 1（属于 Y）', { b: 1, s: 14, c: BLUE });
    s += text(ox + 1.5 * cw, oy - 14, 'y = 0（不属于 Y）', { b: 1, s: 14, c: GOLD });
    s += text(ox - 16, oy + ch / 2 + 5, 'x = 1', { a: 'end', b: 1, s: 14, c: BLUE });
    s += text(ox - 16, oy + 1.5 * ch + 5, 'x = 0', { a: 'end', b: 1, s: 14, c: RED });
    for (const cell of cells) {
        const x = ox + cell.x * cw, y = oy + cell.y * ch;
        s += rect(x + 4, y + 4, cw - 8, ch - 8, { r: 6, fill: cell.fill, c: cell.c, w: 1.8 });
        s += text(x + cw / 2, y + 36, `模：${cell.mod}`, { s: 15, b: 1, c: cell.c });
        s += text(x + cw / 2, y + 66, cell.con, { s: 17, b: 1, i: 1, c: INK });
        s += text(x + cw / 2, y + 94, cell.zh, { s: 13.5, c: DARK });
    }
    s += text(350, oy + 2 * ch + 28, '四个组成项两两之积恒为 0（互不相交），之和恒为 1（穷尽论域）', { s: 13.5, c: GOLD });
    save('fig-expansion', 700, 362, '图 4：二元选择函数的布尔展开定理', s);
}

/* ---------- Cover: 1280x720 dark slate with Boolean lattice & x² = x ---------- */
{
    const BG = '#1f2a30', CREAM = '#e9d8b4', C1 = '#69b7cf', C2 = '#e2705c';
    const grid = Array.from({ length: 17 }, (_, i) => `<path d="M0 ${40 * (i + 1)}H1280" stroke="${CREAM}" stroke-opacity=".05"/>`).join('');
    // Right side: Three interlocking Venn rings representing Universe 1, x, y, z + glowing equation x² = x
    const cx = 965, cy = 340, r = 108;
    const p1 = [cx - 56, cy - 36], p2 = [cx + 56, cy - 36], p3 = [cx, cy + 56];
    let art = rect(748, 128, 434, 424, { r: 14, c: CREAM, w: 1.8, dash: '6 6' });
    art += text(774, 166, '1', { a: 'start', s: 26, b: 1, c: CREAM });
    art += circle(p1[0], p1[1], r, { c: C1, w: 2.8, fill: C1, op: .12 });
    art += circle(p2[0], p2[1], r, { c: C2, w: 2.8, fill: C2, op: .12 });
    art += circle(p3[0], p3[1], r, { c: CREAM, w: 2.6, fill: CREAM, op: .08 });
    art += text(p1[0] - 46, p1[1] - 28, 'x', { s: 32, i: 1, b: 1, c: C1 });
    art += text(p2[0] + 46, p2[1] - 28, 'y', { s: 32, i: 1, b: 1, c: C2 });
    art += text(p3[0], p3[1] + 54, 'z', { s: 32, i: 1, b: 1, c: CREAM });
    art += text(cx, cy - 2, 'xyz', { s: 24, i: 1, b: 1, c: CREAM });
    art += text(cx, 598, 'x² = x    ·    xy = yx    ·    x(1 − x) = 0', { s: 23, i: 1, c: CREAM });

    const t = (y, s, size, extra = '') => `<text x="90" y="${y}" fill="${CREAM}" font-family="${/^[A-Za-z]/.test(s) ? 'Georgia,serif' : 'Songti SC,Noto Serif CJK SC,Source Han Serif SC,serif'}" font-size="${size}"${extra}>${s}</text>`;
    save('cover', 1280, 720, '《逻辑的数学分析》封面，右侧是论域 1 中的三个选择类与指数律',
        `<rect width="1280" height="720" fill="${BG}"/>` + grid + art
        + t(252, '逻辑的', 66, ' font-weight="700"') + t(336, '数学分析', 66, ' font-weight="700"')
        + `<rect x="92" y="375" width="80" height="4" fill="${CREAM}"/>`
        + t(424, 'The Mathematical Analysis of Logic', 25, ' font-style="italic"')
        + t(490, '乔治·布尔 著', 26)
        + t(530, '臧宇航 译', 26)
        + t(580, '1847 年原著', 22, ' opacity=".72"'));
}

await mkdir(OUT, { recursive: true });
await Promise.all(Object.entries(files).map(([name, svg]) => writeFile(new URL(`${name}.svg`, OUT), svg)));
console.log(`boole: ${Object.keys(files).length} figures generated and verified`);
