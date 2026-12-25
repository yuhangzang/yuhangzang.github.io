// Draws every figure and the cover for the Chinese translation of Alfred Smee's
// "The Process of Thought Adapted to Words and Language" (1851).
// All diagrams are programmatically redrawn from the original 1851 woodcuts and frontispiece.
// Run `node scripts/smee-figures.mjs` after a change; the SVG files are committed.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';

const OUT = new URL('../static/imgs/translation/smee/', import.meta.url);
const INK = '#3b3226', GOLD = '#8a6d3b', RED = '#c23b22', BLUE = '#1b7c9e', PAPER = '#fbf8f1', FAINT = '#b9ab8f', TINT = '#f3e6c4', DARK = '#6d5b42', LIGHT = '#e6dcc5';
const f = n => String(Math.round(n * 100) / 100);
const files = {};

function save(name, w, h, label, body, css = '') {
    files[name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" font-family="'Times New Roman','Songti SC','Noto Serif CJK SC',serif" font-size="15" fill="none" stroke-linecap="round" stroke-linejoin="round">`
        + (css ? `<style>${css}</style>` : '') + `<rect width="${w}" height="${h}" rx="10" fill="${PAPER}"/>${body}</svg>\n`;
}

const line = (pts, o = {}) => `<path d="M${pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L')}${o.close ? 'Z' : ''}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.4}"${o.fill ? ` fill="${o.fill}"` : ''}${o.op ? ` stroke-opacity="${o.op}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const circle = (x, y, r, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.4}"${o.fill ? ` fill="${o.fill}"` : ''}/>`;
const rect = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r ?? 2}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.4}"${o.fill ? ` fill="${o.fill}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const text = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}"${o.s ? ` font-size="${o.s}"` : ''}${o.b ? ' font-weight="700"' : ''}${o.i ? ' font-style="italic"' : ''}>${s}</text>`;

// Helper: draw an orthogonal binary tree given level arrays of labels
function drawBinaryTree(ox, oy, width, levelH, levels, opts = {}) {
    let s = '';
    const nLevels = levels.length;
    for (let lv = 0; lv < nLevels; lv++) {
        const items = levels[lv];
        const count = items.length;
        const step = width / count;
        const y = oy + lv * levelH;
        for (let i = 0; i < count; i++) {
            const cx = ox + (i + 0.5) * step;
            const lbl = items[i];
            const color = lv === 0 ? RED : (lv === nLevels - 1 ? BLUE : INK);
            const size = opts.sizes ? opts.sizes[lv] : (lv === 0 ? 22 : (lv === nLevels - 1 ? 15 : 17));
            s += text(cx, y, lbl, { s: size, b: lv <= 1, i: opts.italics?.[lv], c: color });
            if (lv < nLevels - 1) {
                const nextCount = levels[lv + 1].length;
                if (nextCount === count * 2) {
                    const c1 = ox + (2 * i + 0.5) * (width / nextCount);
                    const c2 = ox + (2 * i + 1.5) * (width / nextCount);
                    const midY = y + levelH * 0.42;
                    s += line([[cx, y + 6], [cx, midY]], { c: DARK, w: 1.2 });
                    s += line([[c1, midY], [c2, midY]], { c: DARK, w: 1.2 });
                    s += line([[c1, midY], [c1, y + levelH - 18]], { c: DARK, w: 1.2 });
                    s += line([[c2, midY], [c2, y + levelH - 18]], { c: DARK, w: 1.2 });
                }
            }
        }
    }
    return s;
}

/* ---------- Fig 1: Substantives 4-level binary tree (p. 7) ---------- */
{
    const levels = [
        ['𝕬'],
        ['A', 'B'],
        ['A', 'B', 'C', 'D'],
        ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
    ];
    let s = drawBinaryTree(60, 48, 440, 56, levels, { sizes: [24, 19, 16, 16] });
    s += text(280, 250, '每一级代号都涵括其下方全部神经单元组合（如 A 涵括 a、b、c、d）', { s: 13.5, c: GOLD });
    save('fig-substantives', 560, 272, '图 1：名词的几何级数代号树', s);
}

/* ---------- Fig 2: Past, Present, Future time trees (p. 13) ---------- */
{
    let s = text(155, 34, '过去（Past）', { b: 1, s: 15, c: GOLD });
    s += text(330, 34, '现在（Present）', { b: 1, s: 15, c: RED });
    s += text(505, 34, '未来（Future）', { b: 1, s: 15, c: GOLD });
    s += drawBinaryTree(35, 68, 240, 58, [['A'], ['B', 'C'], ['D', 'E', 'F', 'G']], { sizes: [19, 17, 16] });
    s += text(330, 68, 'P', { b: 1, s: 19, c: RED });
    s += line([[330, 82], [330, 198]], { c: RED, w: 2 });
    s += drawBinaryTree(385, 68, 240, 58, [['z'], ['x', 'y'], ['v', 'w', 's', 't']], { sizes: [19, 17, 16] });
    s += text(330, 226, '过去与未来各成几何级数，中间以“现在 P”一分为二', { s: 13.5, c: DARK });
    save('fig-time', 660, 246, '图 2：过去、现在与未来的几何级数', s);
}

/* ---------- Fig 3: Two geometric series of induction (p. 28) ---------- */
{
    let s = text(190, 34, '第一级数（事物层级）', { b: 1, s: 15, c: BLUE });
    s += text(520, 34, '第二级数（性质层级）', { b: 1, s: 15, c: RED });
    s += drawBinaryTree(26, 66, 328, 56, [
        ['A'],
        ['B', 'C'],
        ['D', 'E', 'F', 'G'],
        ['H', 'I', 'J', 'K', 'L', 'M', 'N', 'O']
    ], { sizes: [18, 16, 15, 14] });
    // Right tree (from p. 28: Z -> x, y -> (t u), v, w -> (m n o), (p q), (r s))
    const rx = 520, ry = 66, lh = 56;
    const node = (x, y, lbl, c = INK, sz = 15) => text(x, y, lbl, { s: sz, b: c === RED, c });
    const fork = (px, py, xs, ny) => {
        const midY = py + (ny - py) * 0.44;
        return line([[px, py + 6], [px, midY]], { c: DARK, w: 1.2 })
            + line([[xs[0], midY], [xs[xs.length - 1], midY]], { c: DARK, w: 1.2 })
            + xs.map(x => line([[x, midY], [x, ny - 16]], { c: DARK, w: 1.2 })).join('');
    };
    s += node(rx, ry, 'Z', RED, 18);
    s += fork(rx, ry, [rx - 70, rx + 70], ry + lh);
    s += node(rx - 70, ry + lh, 'x') + node(rx + 70, ry + lh, 'y');
    s += fork(rx - 70, ry + lh, [rx - 95], ry + 2 * lh); // t u pair under x (as on p. 28)
    s += line([[rx - 70, ry + lh + 6], [rx - 70, ry + 2 * lh - 16]], { c: DARK, w: 1.2 });
    s += fork(rx + 70, ry + lh, [rx + 30, rx + 110], ry + 2 * lh);
    s += node(rx - 70, ry + 2 * lh, 't   u') + node(rx + 30, ry + 2 * lh, 'v') + node(rx + 110, ry + 2 * lh, 'w');
    s += fork(rx - 70, ry + 2 * lh, [rx - 106, rx - 70, rx - 34], ry + 3 * lh);
    s += fork(rx + 30, ry + 2 * lh, [rx + 12, rx + 48], ry + 3 * lh);
    s += fork(rx + 110, ry + 2 * lh, [rx + 92, rx + 128], ry + 3 * lh);
    s += node(rx - 106, ry + 3 * lh, 'm', BLUE) + node(rx - 70, ry + 3 * lh, 'n', BLUE) + node(rx - 34, ry + 3 * lh, 'o', BLUE)
        + node(rx + 12, ry + 3 * lh, 'p', BLUE) + node(rx + 48, ry + 3 * lh, 'q', BLUE)
        + node(rx + 92, ry + 3 * lh, 'r', BLUE) + node(rx + 128, ry + 3 * lh, 's', BLUE);
    s += text(355, 272, '左：A=动物，B=人，D=白人，H=英国人；右：m=感觉，n=理性，p=幸福，r=自由', { s: 13, c: GOLD });
    save('fig-induction', 710, 294, '图 3：归纳的两组几何级数', s);
}

/* ---------- Fig 4: Frontispiece — 64-leaf Geometrical Series of Cyphers ---------- */
{
    const W = 820, H = 430;
    const ox = 26, width = W - 52, oy = 52, lh = 56;
    const lv0 = ['A'];
    const lv1 = ['A', 'B'];
    const lv2 = ['A', 'B', 'C', 'D'];
    const lv3 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const lv4 = 'abcdefghijklmnop'.split('');
    const lv5 = [...'abcdefghijklmnopqrstuvwxyz'.split(''), ...'abcdef'.split('')];
    const lv6 = [...'abcdefghijklmnopqrstuvwxyz'.split(''), ...'abcdefghijklmnopqrstuvwxyz'.split(''), ...'abcdefghijkl'.split('')];
    assert.equal(lv5.length, 32);
    assert.equal(lv6.length, 64);
    let s = text(W / 2, 28, '卷首图版：代号的几何级数（6 层，共 64 个底层单元）', { b: 1, s: 16, c: INK });
    s += drawBinaryTree(ox, oy, width, lh, [lv0, lv1, lv2, lv3, lv4, lv5, lv6], {
        sizes: [22, 18, 16, 14, 13, 11, 9.5],
        italics: [false, false, false, false, false, true, false]
    });
    s += text(W / 2, H - 12, '每一层项数倍增：1 → 2 → 4 → 8 → 16 → 32 → 64（底层 64 项两两归并直至顶层）', { s: 13, c: GOLD });
    save('fig-frontispiece', W, H, '图 4：卷首图版——六十四项代号的几何级数', s);
}

/* ---------- Fig 5: Relational Machine 16-bar hinged board (p. 41) ---------- */
{
    const W = 680, H = 370;
    const ox = 44, bw = 37, bottomY = 312, topY = 66;
    // 17 vertical divider lines separating 16 bottom slots a..p
    // Line heights mirror the binary hierarchy:
    // index 0 and 16: full outer frame; index 8: top level A; index 4, 12: level 2; index 2,6,10,14: level 3; odd: level 4
    const heights = i => {
        if (i === 0 || i === 16) return topY;
        if (i === 8) return topY + 6;
        if (i % 4 === 0) return topY + 56;
        if (i % 2 === 0) return topY + 112;
        return topY + 162;
    };
    let s = text(W / 2, 28, '关系机十六项铰链板示意图（展开状态）', { b: 1, s: 16, c: INK });
    for (let i = 0; i <= 16; i++) {
        const x = ox + i * bw;
        const isOuter = i === 0 || i === 16;
        const isCenter = i === 8;
        s += line([[x, heights(i)], [x, bottomY]], { c: isCenter ? RED : (isOuter ? INK : DARK), w: isCenter || isOuter ? 2 : 1.3 });
    }
    // Labels above divider lines matching p. 41
    s += text(ox + 8 * bw, topY - 4, '𝐀', { s: 22, b: 1, c: RED });
    s += text(ox + 4 * bw, topY + 46, '𝕬', { s: 19, b: 1, c: INK }) + text(ox + 12 * bw, topY + 46, '𝕭', { s: 19, b: 1, c: INK });
    ['A', 'B', 'C', 'D'].forEach((ch, k) => s += text(ox + (2 + k * 4) * bw, topY + 102, ch, { s: 17, b: 1, c: BLUE }));
    ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].forEach((ch, k) => s += text(ox + (1 + k * 2) * bw, topY + 152, ch, { s: 14, b: 1, c: DARK }));
    // 16 leaf letters a..p in the slots
    'abcdefghijklmnop'.split('').forEach((ch, k) => {
        s += text(ox + (k + 0.5) * bw, bottomY - 6, ch, { s: 15, c: BLUE, b: 1 });
    });
    // Hinge baseline
    s += line([[ox - 10, bottomY + 6], [ox + 16 * bw + 10, bottomY + 6]], { c: GOLD, w: 2.2, dash: '6 4' });
    s += text(W / 2, bottomY + 28, '底部铰链固定线：合拢后打开任一底层项（如 a），其上方对应各级代号随之部分张开', { s: 13.5, c: GOLD });
    save('fig-relational-board', W, H, '图 5：关系机十六项铰链板示意图', s);
}

/* ---------- Fig 6: Relational Machine proportional opening linkage (p. 42) ---------- */
{
    const W = 580, H = 290;
    const ox = 70, step = 22, N = 20, bot = 236, top = 74;
    let s = text(W / 2, 30, '使各层间距按比例同步张开的嵌套联动机构', { b: 1, s: 16, c: INK });
    // Draw symmetric nested vertical bars & bridges faithfully echoing p. 42 woodcut
    const cx = W / 2;
    // Central tall pointer
    s += line([[cx, top - 16], [cx, bot]], { c: RED, w: 2.2 });
    // Symmetric pairs at distances 1..10
    const leftX = k => cx - k * step;
    const rightX = k => cx + k * step;
    const barTop = k => {
        if (k === 10) return top;
        if (k === 9) return top + 20;
        if (k === 8) return top + 40;
        if (k === 7) return top + 20;
        if (k === 6) return top;
        if (k === 5) return top + 46;
        if (k === 4) return top + 24;
        if (k === 3) return top + 12;
        if (k === 2) return top + 34;
        return top + 56;
    };
    for (let k = 1; k <= 10; k++) {
        s += line([[leftX(k), barTop(k)], [leftX(k), bot]], { c: INK, w: 1.8 });
        s += line([[rightX(k), barTop(k)], [rightX(k), bot]], { c: INK, w: 1.8 });
    }
    // Outer cap blocks (solid dark brass blocks on top-left and top-right, as on p. 42)
    s += rect(leftX(10), top - 8, 4 * step, 14, { r: 1, fill: INK, c: INK });
    s += rect(rightX(6), top - 8, 4 * step, 14, { r: 1, fill: INK, c: INK });
    // Inner bridge links
    s += line([[leftX(9), top + 20], [leftX(8), top + 20], [leftX(8), top + 40]], { c: BLUE, w: 1.8 });
    s += line([[leftX(7), top + 20], [leftX(6), top + 20]], { c: BLUE, w: 1.8 });
    s += line([[leftX(4), top + 24], [leftX(3), top + 24]], { c: BLUE, w: 1.8 });
    s += line([[rightX(9), top + 20], [rightX(8), top + 20], [rightX(8), top + 40]], { c: BLUE, w: 1.8 });
    s += line([[rightX(7), top + 20], [rightX(6), top + 20]], { c: BLUE, w: 1.8 });
    s += line([[rightX(4), top + 24], [rightX(3), top + 24]], { c: BLUE, w: 1.8 });
    s += line([[leftX(10) - 8, bot], [rightX(10) + 8, bot]], { c: GOLD, w: 2 });
    s += text(W / 2, H - 18, '嵌套横杆将底层叶片的张开量按比例传递至上层各级', { s: 13.5, c: GOLD });
    save('fig-relational-links', W, H, '图 6：关系机的嵌套联动机构', s);
}

/* ---------- Fig 7: Differential Machine opposed sliding frame (p. 47) ---------- */
{
    const W = 680, H = 330;
    const fx = 68, fy = 66, fw = 544, fh = 186;
    let s = text(W / 2, 32, '差异机：上下对置销尺与三种规格的判定滑块', { b: 1, s: 16, c: INK });
    // Outer sliding frame (U-shaped lower guide + upper rail, faithful to p. 47)
    s += rect(fx, fy, fw, fh, { r: 3, fill: '#fff', c: INK, w: 2 });
    // Upper pin/rack (Assertion 2: 24 divisions + blocks C=4, B=2, A=1 on the right)
    const u = 18; // 1 unit of height = 18px
    const slotW = 19;
    s += rect(fx + 14, fy + 10, fw - 28, u, { r: 1, fill: TINT, c: INK, w: 1.3 });
    for (let i = 1; i < 22; i++) s += line([[fx + 14 + i * slotW, fy + 10], [fx + 14 + i * slotW, fy + 10 + u]], { c: FAINT, w: 1 });
    // Upper blocks C (height 4u), B (height 2u), A (height 1u)
    const bx = fx + 14 + 22 * slotW;
    s += rect(bx, fy + 10, 26, 4 * u, { r: 1, fill: '#f3d0c8', c: RED, w: 1.8 }) + text(bx + 13, fy + 10 + 2.2 * u, 'C', { b: 1, c: RED, s: 14 });
    s += rect(bx + 28, fy + 10, 26, 2 * u, { r: 1, fill: '#f4e6c6', c: GOLD, w: 1.8 }) + text(bx + 41, fy + 10 + 1.2 * u, 'B', { b: 1, c: GOLD, s: 14 });
    s += rect(bx + 56, fy + 10, 26, 1 * u, { r: 1, fill: '#dceef4', c: BLUE, w: 1.8 }) + text(bx + 69, fy + 10 + 0.72 * u, 'A', { b: 1, c: BLUE, s: 13 });

    // Lower pin/rack (Assertion 1: divisions + blocks B=2, A=1 on the right)
    const ly = fy + fh - 10;
    s += rect(fx + 14, ly - u, fw - 28, u, { r: 1, fill: TINT, c: INK, w: 1.3 });
    for (let i = 1; i < 24; i++) s += line([[fx + 14 + i * slotW, ly - u], [fx + 14 + i * slotW, ly]], { c: FAINT, w: 1 });
    s += rect(bx + 28, ly - 2 * u, 26, 2 * u, { r: 1, fill: '#f4e6c6', c: GOLD, w: 1.8 }) + text(bx + 41, ly - 0.8 * u, 'B', { b: 1, c: GOLD, s: 14 });
    s += rect(bx + 56, ly - 1 * u, 26, 1 * u, { r: 1, fill: '#dceef4', c: BLUE, w: 1.8 }) + text(bx + 69, ly - 0.28 * u, 'A', { b: 1, c: BLUE, s: 13 });

    // Motion arrows showing bringing the two pins together
    s += line([[fx + 180, fy + 44], [fx + 180, fy + 82]], { c: BLUE, w: 2 }) + line([[fx + 174, fy + 74], [fx + 180, fy + 82], [fx + 186, fy + 74]], { c: BLUE, w: 2 });
    s += line([[fx + 180, ly - 44], [fx + 180, ly - 82]], { c: BLUE, w: 2 }) + line([[fx + 174, ly - 74], [fx + 180, ly - 82], [fx + 186, ly - 74]], { c: BLUE, w: 2 });
    s += text(fx + 196, fy + fh / 2 + 5, '两排销尺相向合拢，由最厚的一对阻挡决定最终间距', { a: 'start', s: 13.5, c: DARK });
    // Two-line legend so both lines sit comfortably inside viewBox
    s += text(W / 2, H - 36, '下排（陈述一）：A = 已知（厚 1），B = 未知（厚 2）', { s: 13, c: GOLD });
    s += text(W / 2, H - 14, '上排（陈述二）：A = 相同（厚 1），B = 未知（厚 2），C = 相异（厚 4）', { s: 13, c: GOLD });
    save('fig-differential', W, H, '图 7：差异机结构示意图', s);
}

/* ---------- Fig 8: Differential Machine 4 verdicts (2=Yes, 3=Probable, 4=Possibly, 5=No) ---------- */
{
    const cases = [
        { top: 1, bot: 1, topL: 'A 相同 (1)', botL: 'A 已知 (1)', sum: 2, verdict: '是（Yes）', c: BLUE, fill: '#dceef4' },
        { top: 2, bot: 1, topL: 'B 未知 (2)', botL: 'A 已知 (1)', sum: 3, verdict: '很可能（Probable）', c: GOLD, fill: '#f4e8cd' },
        { top: 2, bot: 2, topL: 'B 未知 (2)', botL: 'B 未知 (2)', sum: 4, verdict: '或许可能（Possibly）', c: DARK, fill: '#ebe4d6' },
        { top: 4, bot: 1, topL: 'C 相异 (4)', botL: 'A 已知 (1)', sum: 5, verdict: '否（No）', c: RED, fill: '#f4d5ce' },
    ];
    for (const k of cases) assert.equal(k.top + k.bot, k.sum);
    const W = 700, H = 260, u = 22;
    let s = text(W / 2, 28, '差异机合拢后的四种机械读数', { b: 1, s: 16, c: INK });
    cases.forEach((k, i) => {
        const cx = 100 + i * 166, baseY = 186;
        s += rect(cx - 72, 46, 144, 198, { r: 6, fill: '#fff', c: LIGHT, w: 1.3 });
        // Bottom block (sits on baseY)
        s += rect(cx - 34, baseY - k.bot * u, 68, k.bot * u, { r: 2, fill: TINT, c: INK, w: 1.5 });
        s += text(cx, baseY - k.bot * u / 2 + 4, k.botL, { s: 11.5, c: INK });
        // Top block (rests directly on bottom block)
        s += rect(cx - 34, baseY - (k.bot + k.top) * u, 68, k.top * u, { r: 2, fill: k.fill, c: k.c, w: 1.8 });
        s += text(cx, baseY - (k.bot + k.top / 2) * u + 4, k.topL, { s: 11.5, b: 1, c: k.c });
        // Total height bracket on right
        const topY = baseY - k.sum * u;
        s += line([[cx + 42, topY], [cx + 48, topY], [cx + 48, baseY], [cx + 42, baseY]], { c: k.c, w: 1.5 });
        s += text(cx + 58, (topY + baseY) / 2 + 5, String(k.sum), { b: 1, s: 14, c: k.c });
        // Verdict
        s += text(cx, 212, `总间距 = ${k.sum}`, { s: 12.5, c: DARK });
        s += text(cx, 232, k.verdict, { s: 14, b: 1, c: k.c });
    });
    save('fig-differential-cases', W, H, '图 8：差异机合拢时的四种判定读数', s);
}

/* ---------- Cover: 1280x720 dark slate with Relational binary tree + Differential comparator ---------- */
{
    const BG = '#1f2a30', CREAM = '#e9d8b4', C1 = '#69b7cf', C2 = '#e2705c';
    const grid = Array.from({ length: 17 }, (_, i) => `<path d="M0 ${40 * (i + 1)}H1280" stroke="${CREAM}" stroke-opacity=".05"/>`).join('');
    // Right side: 5-level glowing binary tree (1->2->4->8->16) representing Smee's Relational Machine
    let art = '';
    const ox = 736, Wtree = 468, y0 = 152, lh = 94;
    const counts = [1, 2, 4, 8, 16];
    const lbls = [['A'], ['A', 'B'], ['A', 'B', 'C', 'D'], ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], 'abcdefghijklmnop'.split('')];
    for (let lv = 0; lv < counts.length; lv++) {
        const n = counts[lv], step = Wtree / n, y = y0 + lv * lh;
        for (let i = 0; i < n; i++) {
            const x = ox + (i + 0.5) * step;
            if (lv < counts.length - 1) {
                const ns = Wtree / counts[lv + 1];
                const c1 = ox + (2 * i + 0.5) * ns, c2 = ox + (2 * i + 1.5) * ns;
                const midY = y + lh * 0.48;
                const hi = (lv === 0) || (lv === 1 && i === 0) || (lv === 2 && i === 0) || (lv === 3 && i === 0);
                art += line([[x, y + 16], [x, midY]], { c: hi ? C2 : CREAM, w: hi ? 2.4 : 1.5, op: hi ? 1 : .65 });
                art += line([[c1, midY], [c2, midY]], { c: CREAM, w: 1.5, op: .65 });
                art += line([[c1, midY], [c1, y + lh - 16]], { c: hi ? C2 : CREAM, w: hi ? 2.4 : 1.5, op: hi ? 1 : .65 });
                art += line([[c2, midY], [c2, y + lh - 16]], { c: CREAM, w: 1.5, op: .65 });
            }
            const r = lv === 0 ? 18 : (lv === 4 ? 11 : 14);
            const col = lv === 0 ? C2 : (lv === 4 ? C1 : CREAM);
            art += circle(x, y, r, { fill: BG, c: col, w: lv === 0 ? 2.6 : 1.8 });
            art += text(x, y + (lv === 4 ? 4 : 6), lbls[lv][i], { s: lv === 0 ? 20 : (lv === 4 ? 13 : 15), b: 1, c: col });
        }
    }
    art += line([[ox, 586], [ox + Wtree, 586]], { c: C1, w: 2, dash: '6 5' });
    art += text(ox + Wtree / 2, 616, 'RELATIONAL  &amp;  DIFFERENTIAL  MACHINES', { s: 16, c: CREAM });

    const t = (y, s, size, extra = '') => `<text x="90" y="${y}" fill="${CREAM}" font-family="${/^[A-Za-z]/.test(s) ? 'Georgia,serif' : 'Songti SC,Noto Serif CJK SC,Source Han Serif SC,serif'}" font-size="${size}"${extra}>${s}</text>`;
    save('cover', 1280, 720, '《思维的过程》封面，右侧是关系机的二进制几何级数树',
        `<rect width="1280" height="720" fill="${BG}"/>` + grid + art
        + t(252, '思维的过程', 66, ' font-weight="700"')
        + t(324, '与关系机、差异机', 40, ' font-weight="700" opacity=".9"')
        + `<rect x="92" y="365" width="80" height="4" fill="${CREAM}"/>`
        + t(418, 'The Process of Thought', 25, ' font-style="italic"')
        + t(450, 'Adapted to Words and Language', 25, ' font-style="italic"')
        + t(512, '阿尔弗雷德·史密 著', 26)
        + t(552, '臧宇航 译', 26)
        + t(602, '1851 年原著', 22, ' opacity=".72"'));
}

await mkdir(OUT, { recursive: true });
await Promise.all(Object.entries(files).map(([name, svg]) => writeFile(new URL(`${name}.svg`, OUT), svg)));
console.log(`smee: ${Object.keys(files).length} figures generated and verified`);
