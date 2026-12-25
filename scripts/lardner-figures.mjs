// Draws every figure and the cover for the Chinese translation of Dionysius Lardner's
// "Babbage's Calculating Engine" (Edinburgh Review, July 1834).
// All 36 dials x 5 states are computed from Babbage's 4-stroke pipelined addition/carry rules
// and verified against the original figures of the 1834 article.
// Run `node scripts/lardner-figures.mjs` after a change; the SVG files are committed.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';

const OUT = new URL('../static/imgs/translation/lardner/', import.meta.url);
const INK = '#3b3226', GOLD = '#8a6d3b', RED = '#c23b22', BLUE = '#1b7c9e', PAPER = '#fbf8f1', FAINT = '#b9ab8f', TINT = '#f3e6c4', DARK = '#6d5b42', LIGHT = '#e7ddc7';
const f = n => String(Math.round(n * 100) / 100);
const files = {};

function save(name, w, h, label, body, css = '') {
    files[name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" font-family="'Times New Roman','Songti SC','Noto Serif CJK SC',serif" font-size="15" fill="none" stroke-linecap="round" stroke-linejoin="round">`
        + (css ? `<style>${css}</style>` : '') + `<rect width="${w}" height="${h}" rx="10" fill="${PAPER}"/>${body}</svg>\n`;
}

const line = (pts, o = {}) => `<path d="M${pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L')}${o.close ? 'Z' : ''}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.5}"${o.fill ? ` fill="${o.fill}"` : ''}${o.op ? ` stroke-opacity="${o.op}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const circle = (x, y, r, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.5}"${o.fill ? ` fill="${o.fill}"` : ''}/>`;
const rect = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r ?? 2}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.4}"${o.fill ? ` fill="${o.fill}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const text = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}"${o.s ? ` font-size="${o.s}"` : ''}${o.b ? ' font-weight="700"' : ''}${o.i ? ' font-style="italic"' : ''}>${s}</text>`;
const MOTION = '@media (prefers-reduced-motion:no-preference)';

function frames(list, seconds, still = 0) {
    const n = list.length;
    const css = `.k{visibility:hidden}.k${still}{visibility:visible}${MOTION}{.k{visibility:hidden;animation:k ${seconds}s step-end infinite}${list.map((_, i) => `.k${i}{animation-delay:${(i * seconds / n - seconds).toFixed(6)}s}`).join('')}}@keyframes k{0%{visibility:visible}${Math.floor(1e6 / n) / 1e4}%{visibility:hidden}}`;
    return { css, body: list.map((s, i) => `<g class="k k${i}">${s}</g>`).join('') };
}

/* ---------- Exact 4-stroke pipelined simulation of Babbage's Difference Engine (n^5) ---------- */
const toDigits = n => String(n).padStart(6, '0').split('').map(Number);
const toNum = d => Number(d.join(''));

const initRows = [
    toDigits(7776), // T  = 6^5
    toDigits(9031), // D1 = 7^5 - 6^5
    toDigits(4380), // D2 = Δ²(5^5)
    toDigits(2550), // D3 = Δ³(5^5)
    toDigits(720),  // D4 = Δ⁴(4^5)
    toDigits(120),  // D5 = 5! = 120
];

function addPhase(rows, targetIndices) {
    const next = rows.map(r => [...r]);
    const carries = []; // [row, col] receiving carry
    const changed = new Set();
    for (const r of targetIndices) {
        for (let c = 0; c < 6; c++) {
            const sum = rows[r][c] + rows[r + 1][c];
            next[r][c] = sum % 10;
            if (rows[r + 1][c] !== 0) changed.add(`${r},${c}`);
            if (sum >= 10 && c > 0) carries.push([r, c - 1]);
        }
    }
    return { rows: next, carries, changed };
}

function carryPhase(rows, carries) {
    const next = rows.map(r => [...r]);
    const changed = new Set();
    // Propagate carries right-to-left (Babbage's successive carrying wave)
    const pending = new Set(carries.map(([r, c]) => `${r},${c}`));
    for (let r = 0; r < 6; r++) {
        for (let c = 5; c >= 0; c--) {
            if (pending.has(`${r},${c}`)) {
                next[r][c] = (next[r][c] + 1) % 10;
                changed.add(`${r},${c}`);
                if (next[r][c] === 0 && c > 0) pending.add(`${r},${c - 1}`);
            }
        }
    }
    return { rows: next, carries: [], changed };
}

const s1 = { rows: initRows, carries: [], changed: new Set() };
const s2 = addPhase(s1.rows, [0, 2, 4]);
const s3 = carryPhase(s2.rows, s2.carries);
const s4 = addPhase(s3.rows, [1, 3]);
const s5 = carryPhase(s4.rows, s4.carries);

// Strict verification against Lardner's 1834 original figures 1–5
assert.deepEqual(s1.rows.map(toNum), [7776, 9031, 4380, 2550, 720, 120]);
assert.deepEqual(s2.rows.map(toNum), [6707, 9031, 6830, 2550, 840, 120]);
assert.deepEqual(s2.carries, [[0, 1], [0, 3], [2, 3]]); // T:E, T:C, D2:C
assert.deepEqual(s3.rows.map(toNum), [16807, 9031, 6930, 2550, 840, 120]);
assert.equal(toNum(s3.rows[0]), 7 ** 5);
assert.deepEqual(s4.rows.map(toNum), [16807, 5961, 6930, 2390, 840, 120]);
assert.deepEqual(s4.carries, [[1, 1], [3, 2]]); // D1:E, D3:D
assert.deepEqual(s5.rows.map(toNum), [16807, 15961, 6930, 3390, 840, 120]);
assert.equal(toNum(s5.rows[0]) + toNum(s5.rows[1]), 8 ** 5);

/* ---------- Draw one 6x6 dial board ---------- */
const COLS = ['F', 'E', 'D', 'C', 'B', 'A'];
const ROW_LABELS = ['T', 'D¹', 'D²', 'D³', 'D⁴', 'D⁵'];
const SUP = ['', '¹', '²', '³', '⁴', '⁵'];

function drawDial(cx, cy, R, val, colLabel, sup, opts = {}) {
    const hi = opts.changed;
    const carry = opts.carry;
    let s = '';
    // Cell label at top-left
    s += text(cx - R - 10, cy - R + 5, colLabel + (sup ? `<tspan dy="-5" font-size="10">${sup}</tspan>` : ''), { a: 'start', s: 13, b: 1, c: hi ? BLUE : DARK });
    // Top index pointer
    s += `<polygon points="${f(cx)},${f(cy - R - 2)} ${f(cx - 4)},${f(cy - R - 9)} ${f(cx)},${f(cy - R - 14)} ${f(cx + 4)},${f(cy - R - 9)}" fill="${carry ? RED : (hi ? BLUE : INK)}"/>`;
    if (carry) {
        s += text(cx + 14, cy - R - 3, '★', { s: 14, c: RED, b: 1 });
    }
    // Wheel rims
    s += circle(cx, cy, R, { fill: hi ? '#eef6f8' : '#fff', c: carry ? RED : (hi ? BLUE : INK), w: carry || hi ? 1.9 : 1.4 });
    s += circle(cx, cy, R - 13, { c: hi ? BLUE : FAINT, w: 1 });
    // 5 spokes
    for (let k = 0; k < 5; k++) {
        const ang = (-90 + k * 72) * Math.PI / 180;
        s += line([[cx + 4 * Math.cos(ang), cy + 4 * Math.sin(ang)], [cx + (R - 13) * Math.cos(ang), cy + (R - 13) * Math.sin(ang)]], { c: FAINT, w: 1.1 });
    }
    s += circle(cx, cy, 4, { fill: PAPER, c: DARK, w: 1.1 });
    // 10 digits placed counter-clockwise ascending (clockwise descending), matching 1834 woodcuts
    for (let k = 0; k < 10; k++) {
        const digit = (val - k + 10) % 10;
        const deg = k * 36;
        const rad = (deg - 90) * Math.PI / 180;
        const dr = R - 6.8;
        const dx = cx + dr * Math.cos(rad);
        const dy = cy + dr * Math.sin(rad);
        const isTop = k === 0;
        s += `<text x="${f(dx)}" y="${f(dy)}" fill="${isTop ? (carry ? RED : (hi ? BLUE : INK)) : DARK}" font-size="${isTop ? 13 : 10.5}" font-weight="${isTop ? 700 : 400}" text-anchor="middle" dominant-baseline="central" transform="rotate(${deg} ${f(dx)} ${f(dy)})">${digit}</text>`;
    }
    return s;
}

function drawBoard(state, title, subtitle) {
    const cellW = 104, cellH = 104, ox = 72, oy = 68, R = 36;
    const W = ox + 6 * cellW + 24, H = oy + 6 * cellH + 36;
    const carrySet = new Set(state.carries.map(([r, c]) => `${r},${c}`));
    let s = '';
    s += text(ox, 28, title, { a: 'start', s: 17, b: 1, c: INK });
    s += text(W - 24, 28, subtitle, { a: 'end', s: 13.5, c: GOLD });
    // Outer frame
    s += rect(ox, oy, 6 * cellW, 6 * cellH, { r: 2, w: 1.8, fill: PAPER });
    // Grid lines & row labels
    for (let r = 0; r < 6; r++) {
        const y = oy + r * cellH;
        if (r > 0) s += line([[ox, y], [ox + 6 * cellW, y]], { c: FAINT, w: 1 });
        s += text(ox - 16, y + cellH / 2 + 5, ROW_LABELS[r], { a: 'end', s: 18, b: 1, c: r === 0 ? RED : INK });
        // Show numeric value softly below row label
        s += text(ox - 16, y + cellH / 2 + 23, String(toNum(state.rows[r])), { a: 'end', s: 11.5, c: GOLD });
    }
    for (let c = 1; c < 6; c++) {
        s += line([[ox + c * cellW, oy], [ox + c * cellW, oy + 6 * cellH]], { c: FAINT, w: 1 });
    }
    // Dials
    for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
            const key = `${r},${c}`;
            s += drawDial(ox + c * cellW + cellW / 2, oy + r * cellH + cellH / 2 + 6, R, state.rows[r][c], COLS[c], SUP[r], {
                changed: state.changed.has(key),
                carry: carrySet.has(key),
            });
        }
    }
    // Footer legend
    s += text(ox, H - 12, '高位数（十万）←  F  E  D  C  B  A  → 低位数（个位）', { a: 'start', s: 12.5, c: DARK });
    if (state.carries.length) {
        s += text(W - 24, H - 12, '★ 表示该盘待进位（+1）', { a: 'end', s: 12.5, c: RED, b: 1 });
    } else {
        s += text(W - 24, H - 12, `当前表值 T = ${toNum(state.rows[0]).toLocaleString('en-US')}`, { a: 'end', s: 12.5, c: BLUE, b: 1 });
    }
    return { W, H, body: s };
}

const figSpecs = [
    ['fig-01', s1, '图 1：初始状态（6⁵ = 7,776）', '所有数字盘就位，准备开始一轮运算'],
    ['fig-02', s2, '图 2：第一四分之一圈（奇数行相加，暂不进位）', 'T += D¹，D² += D³，D⁴ += D⁵'],
    ['fig-03', s3, '图 3：第二四分之一圈（奇数行完成进位）', 'T 现出 7⁵ = 16,807，D² = 6,930'],
    ['fig-04', s4, '图 4：第三四分之一圈（偶数行相加，暂不进位）', 'D¹ += D²，D³ += D⁴'],
    ['fig-05', s5, '图 5：第四四分之一圈（偶数行完成进位）', '整轮完成，D¹ = 15,961，准备求 8⁵'],
];

for (const [id, st, t, sub] of figSpecs) {
    const { W, H, body } = drawBoard(st, t, sub);
    save(id, W, H, t, body);
}

/* ---------- Fig 6: Animated 4-stroke pipelined cycle diagram ---------- */
{
    const W = 720, H = 410;
    const rowY = i => 96 + i * 48;
    const colX = [170, 232, 294, 356, 418, 480];
    const stepMeta = [
        { state: s1, title: '初始状态：T = 6⁵ = 7,776', desc: '六行数字就位，各行由下往上逐级累加。', arrows: [] },
        { state: s2, title: '第 1 拍（1/4 圈）：奇数行相加（不进位）', desc: 'D¹→T，D³→D²，D⁵→D⁴ 同时相加，过九处亮起进位星号。', arrows: [[1, 0], [3, 2], [5, 4]] },
        { state: s3, title: '第 2 拍（2/4 圈）：奇数行进位', desc: '进位波自右向左扫过，T 现出新表值 7⁵ = 16,807！', arrows: [] },
        { state: s4, title: '第 3 拍（3/4 圈）：偶数行相加（不进位）', desc: 'D²→D¹，D⁴→D³ 同时相加，为求下一个表值 8⁵ 备好差分。', arrows: [[2, 1], [4, 3]] },
        { state: s5, title: '第 4 拍（4/4 圈）：偶数行进位', desc: '整圈结束：T = 16,807，D¹ = 15,961，下一轮即得 8⁵ = 32,768。', arrows: [] },
    ];
    const base = ROW_LABELS.map((lbl, r) => text(116, rowY(r) + 6, lbl, { a: 'end', s: 18, b: 1, c: r === 0 ? RED : INK })).join('')
        + COLS.map((c, j) => text(colX[j], 66, c, { s: 13, c: GOLD, b: 1 })).join('');

    const frameSvgs = stepMeta.map((m, idx) => {
        const carrySet = new Set(m.state.carries.map(([r, c]) => `${r},${c}`));
        let g = text(32, 34, m.title, { a: 'start', s: 18, b: 1, c: INK })
            + text(32, 392, m.desc, { a: 'start', s: 14, c: DARK });
        // Progress pills
        for (let p = 0; p < 5; p++) {
            g += circle(560 + p * 26, 28, 6, { fill: p === idx ? RED : LIGHT, c: p === idx ? RED : FAINT, w: 1.2 });
        }
        // Digits in cells
        for (let r = 0; r < 6; r++) {
            const val = toNum(m.state.rows[r]).toLocaleString('en-US');
            g += text(548, rowY(r) + 6, `= ${val}`, { a: 'start', s: 14, c: r === 0 ? RED : GOLD, b: r === 0 });
            for (let c = 0; c < 6; c++) {
                const key = `${r},${c}`;
                const hi = m.state.changed.has(key);
                const ca = carrySet.has(key);
                g += rect(colX[c] - 24, rowY(r) - 18, 48, 36, { r: 6, fill: ca ? '#fbe5e0' : (hi ? '#e2f1f6' : '#fff'), c: ca ? RED : (hi ? BLUE : FAINT), w: ca || hi ? 2 : 1.2 });
                g += text(colX[c], rowY(r) + 6, String(m.state.rows[r][c]), { s: 19, b: 1, c: ca ? RED : (hi ? BLUE : INK) });
                if (ca) g += text(colX[c] + 16, rowY(r) - 6, '★', { s: 11, c: RED });
            }
        }
        // Upward addition arrows on the left
        for (const [fromR, toR] of m.arrows) {
            const x = 62;
            g += line([[x, rowY(fromR)], [x - 16, rowY(fromR)], [x - 16, rowY(toR)], [x, rowY(toR)]], { c: BLUE, w: 2.2 });
            g += line([[x - 6, rowY(toR) - 5], [x, rowY(toR)], [x - 6, rowY(toR) + 5]], { c: BLUE, w: 2.2 });
            g += text(x - 24, (rowY(fromR) + rowY(toR)) / 2 + 5, '+', { s: 16, b: 1, c: BLUE });
        }
        return g;
    });
    const k = frames(frameSvgs, 12.5, 1);
    save('fig-cycle', W, H, '图 6：差分机一圈四拍流水加法与进位演示', base + k.body, k.css);
}

/* ---------- Cover: 1280x720 dark slate with 4x4 figure-wheel columns ---------- */
{
    const BG = '#1f2a30', CREAM = '#e9d8b4', C1 = '#69b7cf', C2 = '#e2705c';
    const grid = Array.from({ length: 17 }, (_, i) => `<path d="M0 ${40 * (i + 1)}H1280" stroke="${CREAM}" stroke-opacity=".05"/>`).join('');
    // Right side: 4 vertical columns of interlocking brass figure wheels (T, D1, D2, D3) showing 16807, 9031, 6930, 2550
    const cols = [
        { x: 790, label: 'T', digits: [1, 6, 8, 0, 7], accent: C2 },
        { x: 910, label: 'D¹', digits: [0, 9, 0, 3, 1], accent: C1 },
        { x: 1030, label: 'D²', digits: [0, 6, 9, 3, 0], accent: CREAM },
        { x: 1150, label: 'D³', digits: [0, 2, 5, 5, 0], accent: CREAM },
    ];
    let art = '';
    for (let i = 0; i < cols.length; i++) {
        const col = cols[i];
        art += line([[col.x, 126], [col.x, 614]], { c: CREAM, w: 3, op: .35 });
        art += text(col.x, 108, col.label, { s: 22, b: 1, c: col.accent });
        for (let r = 0; r < 5; r++) {
            const cy = 178 + r * 96;
            const d = col.digits[r];
            art += `<ellipse cx="${col.x}" cy="${cy}" rx="42" ry="26" fill="${BG}" stroke="${col.accent}" stroke-width="${i === 0 ? 2.6 : 1.8}"/>`;
            art += `<ellipse cx="${col.x}" cy="${cy - 10}" rx="42" ry="12" fill="none" stroke="${col.accent}" stroke-opacity=".45" stroke-width="1.2"/>`;
            art += text(col.x, cy + 12, String(d), { s: 24, b: 1, c: col.accent });
            if (i < cols.length - 1 && r === 2) {
                art += line([[col.x + 48, cy], [cols[i + 1].x - 48, cy]], { c: C1, w: 2, dash: '4 4' });
                art += line([[col.x + 56, cy - 6], [col.x + 48, cy], [col.x + 56, cy + 6]], { c: C1, w: 2 });
            }
        }
    }
    const t = (y, s, size, extra = '') => `<text x="90" y="${y}" fill="${CREAM}" font-family="${/^[A-Za-z]/.test(s) ? 'Georgia,serif' : 'Songti SC,Noto Serif CJK SC,Source Han Serif SC,serif'}" font-size="${size}"${extra}>${s}</text>`;
    save('cover', 1280, 720, '《巴贝奇的计算机器》封面，右侧是差分机的立柱数字轮',
        `<rect width="1280" height="720" fill="${BG}"/>` + grid + art
        + t(252, '巴贝奇的', 66, ' font-weight="700"') + t(336, '计算机器', 66, ' font-weight="700"')
        + `<rect x="92" y="375" width="80" height="4" fill="${CREAM}"/>`
        + t(430, 'Babbage’s Calculating Engine', 25, ' font-style="italic"')
        + t(494, '狄奥尼修斯·拉德纳 著', 26)
        + t(534, '臧宇航 译', 26)
        + t(584, '1834 年原著', 22, ' opacity=".72"'));
}

await mkdir(OUT, { recursive: true });
await Promise.all(Object.entries(files).map(([name, svg]) => writeFile(new URL(`${name}.svg`, OUT), svg)));
console.log(`lardner: ${Object.keys(files).length} figures generated and verified`);
