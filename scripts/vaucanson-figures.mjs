// Draws every figure in the translation of Vaucanson's "Mécanisme du fluteur automate" (1738).
// The original has no mechanical drawings; these follow the measurements and descriptions in its text.
// Run `node scripts/vaucanson-figures.mjs` after a change; the SVG files are committed.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';

const OUT = new URL('../static/imgs/translation/vaucanson/', import.meta.url);
const INK = '#3b3226', GOLD = '#8a6d3b', RED = '#c23b22', BLUE = '#1b7c9e', PAPER = '#fbf8f1', FAINT = '#b9ab8f', TINT = '#f3e6c4', BRASS = '#d9b45b';
const f = n => String(Math.round(n * 100) / 100);
const files = {};
function save(name, w, h, label, body, css = '') {
    files[name] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" font-family="'Times New Roman','Songti SC','Noto Serif CJK SC',serif" font-size="15" fill="none" stroke-linecap="round" stroke-linejoin="round">`
        + (css ? `<style>${css}</style>` : '') + `<rect width="${w}" height="${h}" rx="10" fill="${PAPER}"/>${body}</svg>\n`;
}
const line = (pts, o = {}) => `<path d="M${pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L')}${o.close ? 'Z' : ''}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.5}"${o.fill ? ` fill="${o.fill}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.id ? ` class="${o.id}"` : ''}/>`;
const circle = (x, y, r, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.5}"${o.fill ? ` fill="${o.fill}"` : ''}/>`;
const rect = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r ?? 3}" stroke="${o.c || INK}" stroke-width="${o.w ?? 1.4}"${o.fill ? ` fill="${o.fill}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const text = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}"${o.s ? ` font-size="${o.s}"` : ''}${o.b ? ' font-weight="700"' : ''}${o.i ? ' font-style="italic"' : ''}>${s}</text>`;
const MOTION = '@media (prefers-reduced-motion:no-preference)';
// Frame-by-frame animation in CSS. With reduced motion, only the frame `still` is shown.
function frames(list, seconds, still = 0) {
    const n = list.length;
    const css = `.k{visibility:hidden}.k${still}{visibility:visible}${MOTION}{.k{visibility:hidden;animation:k ${seconds}s step-end infinite}${list.map((_, i) => `.k${i}{animation-delay:${(i * seconds / n - seconds).toFixed(6)}s}`).join('')}}@keyframes k{0%{visibility:visible}${Math.floor(1e6 / n) / 1e4}%{visibility:hidden}}`;
    return { css, body: list.map((s, i) => `<g class="k k${i}">${s}</g>`).join('') };
}

/* ---------- 1. How far the vibrations run before they find an open hole ---------- */
{
    const X0 = 60, L = 520, holes = [260, 300, 340, 390, 430, 470];   // The top hole is half-way, as the text assumes.
    assert.equal(holes[0], L / 2);
    const flute = (y, open, end, label, note) => rect(X0 - 38, y - 15, L + 38, 30, { r: 8, fill: '#fff', w: 1.8 }) + rect(X0, y - 9, end, 18, { r: 2, w: 0, fill: '#bfdde6' })
        + circle(X0, y, 8, { fill: INK }) + holes.map((h, i) => circle(X0 + h, y, 6, { fill: i === open ? PAPER : INK, c: i === open ? RED : INK, w: i === open ? 2.6 : 1.5 })).join('')
        + line([[X0, y + 28], [X0 + end, y + 28]], { c: BLUE, w: 2 }) + line([[X0, y + 23], [X0, y + 33]], { c: BLUE, w: 2 }) + line([[X0 + end, y + 23], [X0 + end, y + 33]], { c: BLUE, w: 2 })
        + text(X0 - 38, y - 27, label, { a: 'start', b: 1 }) + text(X0 + L, y - 27, note, { a: 'end', c: GOLD, s: 14 });
    save('fig-holes', 640, 330, '图 1：笛孔与振动经过的管长',
        flute(62, -1, L, '孔全部按住', '最低的音') + flute(164, 5, holes[5], '放开最下端的孔', '高一个音') + flute(266, 0, holes[0], '放开最靠近吹口的孔', '管长一半，高八度')
        + text(X0, 317, '吹孔', { s: 12, c: GOLD }));
}

/* ---------- 2. The lips over the mouth-hole ---------- */
{
    const R = 62, panel = (cx, cover, title, note) => {   // cover: share of the diameter hidden by the lip.
        const y = 140, lip = y + R - 2 * R * cover, half = Math.sqrt(R * R - (lip - y) ** 2);
        const id = `c${f(cover * 100)}`;
        return `<clipPath id="${id}"><rect x="${cx - 90}" y="${f(lip)}" width="180" height="${f(y + 100 - lip)}"/></clipPath>`
            + rect(cx - 90, y - 92, 180, 184, { r: 10, fill: '#ead9b5', w: 1.2, c: FAINT }) + circle(cx, y, R, { fill: '#2c251c', w: 2 })
            + `<rect x="${cx - 90}" y="${f(lip)}" width="180" height="${f(y + 92 - lip)}" fill="#d98d7c" fill-opacity=".88" stroke="none"/>`
            + `<circle cx="${cx}" cy="${y}" r="${R}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="4 5" clip-path="url(#${id})"/>`
            + line([[cx - half, lip], [cx + half, lip]], { c: BLUE, w: 4 }) + text(cx, y + 78, '嘴唇', { s: 13 }) + text(cx, 30, title, { b: 1 }) + text(cx, 256, note, { s: 14, c: GOLD });
    };
    save('fig-lips', 640, 296, '图 2：嘴唇盖住吹孔的多少与声音的强弱',
        panel(115, .5, '向外转：响', '唇边落在直径上') + panel(320, .72, '向里转：轻', '唇边落在较短的弦上') + panel(525, .92, '大幅向里转：回声', '只留一条窄缝')
        + line([[262, 280], [286, 280]], { c: BLUE, w: 4 }) + text(294, 285, '唇边所在的弦', { a: 'start', s: 13 }));
}

/* ---------- 3. Nine bellows, three winds ---------- */
{
    const G = [['上板自重', 0, 120], ['每只压两磅', 2, 360], ['每只压四磅', 4, 600]], C = [GOLD, BLUE, RED], note = ['第一个八度', '第二个八度', '第三个八度'];
    const bellows = (x, w, up) => { const y = 440, h = up ? 34 : 14; return line([[x - 30, y], [x + 30, y], [x + 30, y - h], [x - 30, y - 8]], { close: 1, fill: TINT, w: 1.8 }) + line([[x + 30, y - h / 2], [x - 10, y - 6]], { c: FAINT }) + (w ? rect(x - 2, y - h - 19 + (up ? 4 : 1), 24, 18, { fill: '#6b655c', w: 1 }) + text(x + 10, y - h - 5 + (up ? 4 : 1), String(w), { c: '#fff', s: 13 }) : ''); };
    const pipes = [[[120, 380], [120, 330], [300, 330], [300, 262]], [[360, 380], [360, 262]], [[600, 380], [600, 330], [420, 330], [420, 262]]];
    const throat = [[360, 180], [360, 112]];
    const base = G.map(([t, w, x], i) => [-72, 0, 72].map((d, j) => bellows(x + d, w, j === 1)).join('') + line([[x - 90, 420], [x - 90, 380], [x + 54, 380], [x + 54, 420]], { c: FAINT, w: 5 }) + line([[x - 18, 416], [x - 18, 380]], { c: FAINT, w: 5 }) + text(x, 470, t, { b: 1 }) + line(pipes[i], { c: FAINT, w: 9 })).join('')
        + [300, 360, 420].map(x => line([[x, 212], [x, 194], [360, 180]], { c: FAINT, w: 9 })).join('') + line(throat, { c: FAINT, w: 9 })
        + [300, 360, 420].map(x => rect(x - 24, 212, 48, 50, { fill: '#fff', w: 1.8, r: 6 })).join('')
        + line([[326, 74], [340, 112], [380, 112], [394, 74]], { fill: '#fff', w: 1.8 }) + line([[326, 74], [350, 66]], { c: '#c4705f', w: 9 }) + line([[394, 74], [370, 66]], { c: '#c4705f', w: 9 })
        + line([[345, 104], [356, 80]], { w: 3 }) + rect(180, 28, 400, 24, { r: 10, fill: '#ead9b5', w: 1.6 }) + `<ellipse cx="360" cy="46" rx="12" ry="5" fill="${INK}"/>`
        + text(168, 45, '长笛', { a: 'end' }) + text(412, 78, '嘴唇', { a: 'start', s: 14 }) + text(318, 104, '小舌', { a: 'end', s: 14 }) + text(376, 152, '喉咙', { a: 'start', s: 14 }) + text(262, 242, '储气室', { a: 'end', s: 14 });
    const list = G.map((_, i) => {
        const x = 300 + 60 * i, c = C[i], flow = pts => line(pts, { c, w: 4, dash: '2 12', id: 'fl' });
        return flow(pipes[i]) + flow([[x, 212], [x, 194], [360, 180], [360, 112], [360, 58]]) + rect(x - 24, 212, 48, 50, { c, w: 3, r: 6, fill: '#fff' }) + text(x, 243, '开', { c, b: 1, s: 17 })
            + [0, 1, 2].filter(j => j !== i).map(j => text(300 + 60 * j, 243, '关', { c: FAINT, s: 15 })).join('') + text(600, 152, `气流：${note[i]}`, { c, b: 1, s: 17 });
    });
    const k = frames(list, 9, 1);
    save('fig-wind', 720, 490, '图 3：三组风箱把三种气流送到嘴里', base + k.body, k.css + `${MOTION}{.fl{animation:fl .7s linear infinite}}@keyframes fl{to{stroke-dashoffset:-14}}`);
}

/* ---------- 4. A bar lifts a lever ---------- */
{
    const cx = 190, cy = 250, R = 130, bar = [0, 46], rad = d => d * Math.PI / 180, N = 24, from = -30, to = 90;
    const at = (r, d) => [cx + r * Math.cos(rad(d)), cy + r * Math.sin(rad(d))];
    const list = Array.from({ length: N }, (_, i) => {
        const turn = from + (to - from) * i / N, a = -90 - bar[1] + turn, b = a + bar[1];   // The nib rests at -90 degrees; the barrel turns clockwise.
        const lifted = a <= -90 && b >= -90, up = lifted ? 14 : 0;
        const seg = Array.from({ length: 13 }, (_, j) => at(R + 7, a + bar[1] * j / 12));
        const piv = [390, 88], tip = [cx, cy - R - 24 - up], end = [590, 88 + (590 - 390) / (390 - cx) * (piv[1] - tip[1])];
        return line(seg, { c: BRASS, w: 14 }) + [0, 90, 180, 270].map(q => line([at(18, q + turn), at(R - 8, q + turn)], { c: FAINT, w: 2 })).join('')
            + line([tip, piv, end], { w: 7, c: lifted ? RED : INK }) + line([tip, [tip[0], tip[1] + 24]], { w: 5, c: lifted ? RED : INK })
            + line([end, [end[0], end[1] - 102]], { w: 2, dash: '7 4' }) + rect(560, end[1] - 134, 60, 32, { fill: lifted ? '#f6d8d0' : '#fff', c: lifted ? RED : INK }) + text(590, end[1] - 113, lifted ? '动作' : '静止', { s: 14, c: lifted ? RED : INK });
    });
    assert.ok(list.some(s => s.includes('动作')) && list.some(s => s.includes('静止')));
    const k = frames(list, 5, 11);
    save('fig-lever', 660, 470, '图 4：滚筒上的铜片抬起杠杆', '<g transform="translate(0 64)">' + circle(cx, cy, R, { w: 2.4, fill: '#fff' }) + circle(cx, cy, 10, { fill: INK }) + line([[390, 92], [376, 122], [404, 122]], { close: 1, fill: TINT })
        + text(cx, cy + 60, '滚筒', { s: 17 }) + text(44, 92, '钢嘴', { a: 'start', s: 14 }) + line([[78, 90], [178, 92]], { c: FAINT }) + text(390, 144, '支点', { s: 14 }) + text(500, 62, '杠杆', { s: 14 }) + text(604, 30, '链子', { a: 'start', s: 14 }) + k.body + '</g>', k.css);
}

/* ---------- 5. Twelve turns on one division ---------- */
{
    const TURNS = 12, ROUND = 64, PITCH = 1.5, X = 70, Y = 60, W = 312, H = 256, step = W / TURNS;
    assert.equal(TURNS * PITCH, 18); // lignes: one and a half pouces, the width of a division
    assert.equal(TURNS * ROUND, 768);
    const seg = i => [[X + W - step * i, Y + H], [X + W - step * (i + 1), Y]];
    const tracks = Array.from({ length: TURNS }, (_, i) => line(seg(i), { c: BRASS, w: 5 }) + text(X + W - step * (i + .5), Y - 12, String(i + 1), { s: 12, c: GOLD })).join('');
    const F = 48, list = Array.from({ length: F }, (_, q) => {
        const s = q * TURNS / F, i = Math.floor(s), u = s - i, [p, e] = seg(i), done = (s * ROUND);
        return Array.from({ length: i }, (_, j) => line(seg(j), { c: BLUE, w: 5 })).join('') + line([p, [p[0] + (e[0] - p[0]) * u, p[1] + (e[1] - p[1]) * u]], { c: BLUE, w: 5 }) + circle(p[0] + (e[0] - p[0]) * u, p[1] + (e[1] - p[1]) * u, 7, { fill: RED, c: RED })
            + text(540, 196, `第 ${i + 1} 圈`, { s: 22, b: 1 }) + text(540, 228, `已走 ${f(done)} 寸`, { s: 18, c: BLUE });
    });
    const k = frames(list, 16, 30);
    save('fig-spiral', 660, 372, '图 5：一格之内，十二圈螺旋轨道', rect(X, Y, W, H, { fill: '#fff', w: 2, r: 0 }) + tracks + k.body
        + text(X + W / 2, 346, '一格宽一寸半 = 12 × 一分半', { s: 15 }) + `<text transform="translate(44 ${Y + H / 2}) rotate(-90)" fill="${INK}" text-anchor="middle">一圈六十四寸</text>`
        + text(540, 110, '12 × 64 = 768 寸', { s: 20, b: 1 }) + text(540, 136, '一根杠杆的全部轨道', { s: 14, c: GOLD }), k.css);
}

/* ---------- 6. The notes as a chart of bars ---------- */
{
    const rows = ['上板自重的气', '两磅的气', '四磅的气', '右手第一指', '右手第二指', '右手第三指', '右手第四指', '左手第一指', '左手第二指', '左手第三指', '嘴唇开大', '嘴唇合拢', '嘴唇后退', '嘴唇前伸', '小舌'];
    const groups = [['储气室', 0, 3, GOLD], ['手指', 3, 10, BLUE], ['嘴唇', 10, 14, RED], ['舌', 14, 15, INK]];
    // Lever numbers as stated in the chapter. "low": a slightly lower bar; "high": a slightly higher one.
    const notes = [
        { name: '低音 ré', on: { 0: '', 10: '', 12: '', 14: '' } },
        { name: 'mi', on: { 0: '', 5: '', 10: '', 12: 'low', 14: '' } },
        { name: '高八度 ré', on: { 1: '', 11: '', 13: '', 14: '' } },
        { name: '第三个八度', on: { 2: '', 11: 'high', 13: 'high', 14: '' }, any: true }
    ];
    assert.equal(rows.length, 15); assert.equal(groups.reduce((n, g) => n + g[2] - g[1], 0), 15);
    const X = 190, Y = 62, h = 25, w = 122, W = w * notes.length;
    const body = groups.map(([g, a, b, c]) => line([[62, Y + a * h + 5], [62, Y + b * h - 5]], { c, w: 4 }) + text(52, Y + (a + b) / 2 * h + 5, g, { a: 'end', c, b: 1, s: 14 })).join('')
        + rows.map((r, i) => text(X - 12, Y + i * h + 17, r, { a: 'end', s: 13.5 }) + line([[X, Y + i * h], [X + W, Y + i * h]], { c: '#e3d8c0', w: 1 })).join('')
        + rect(X, Y, W, 15 * h, { r: 0, w: 1.8 }) + notes.map((n, i) => {
            const x = X + i * w; assert.ok(n.on[14] !== undefined);
            return (i ? line([[x, Y], [x, Y + 15 * h]], { c: FAINT, dash: '3 5' }) : '') + text(x + w / 2, Y - 14, n.name, { b: 1 })
                + Object.entries(n.on).map(([r, kind]) => {
                    const c = groups.find(g => r >= g[1] && r < g[2])[3];
                    return `<rect x="${x + 8}" y="${Y + r * h + 5}" width="${w - 16}" height="${h - 10}" rx="3" fill="${c}" fill-opacity="${kind === 'low' ? .45 : .85}"/>` + (kind ? text(x + w / 2, Y + r * h + 17, kind === 'low' ? '铜片略低' : '铜片略高', { s: 12, c: kind === 'low' ? INK : '#fff' }) : '');
                }).join('') + (n.any ? rect(x + 8, Y + 3 * h + 5, w - 16, 7 * h - 10, { c: BLUE, dash: '5 4', w: 1.2 }) + text(x + w / 2, Y + 6.5 * h + 5, '手指依音而定', { s: 13, c: BLUE }) : '');
        }).join('');
    save('fig-program', 700, 462, '图 6：十五根杠杆与四个音的铜片', body + `<g class="hd">${line([[X, Y - 6], [X, Y + 15 * h + 6]], { c: INK, w: 3 })}</g>`,
        `${MOTION}{.hd{animation:hd 8s linear infinite}}@keyframes hd{to{transform:translateX(${W}px)}}`);
}

/* ---------- 7. Measuring a tune ---------- */
{
    const beats = [0, 1, 2, 3, 4, 4.5, 5, 5.5, 6, 7, 8], X = 60, W = 540;
    const lever = down => { const a = down ? 16 : -8, L = [[330 - 150, 84 + a], [330, 84], [330 + 190, 84 - a * 1.27]]; return line(L, { w: 6, c: down ? RED : INK }) + line([L[0], [L[0][0], L[0][1] + (down ? 20 : 20)]], { w: 4, c: down ? RED : INK }) + line(Array.from({ length: 9 }, (_, i) => [450 + (i % 2 ? 9 : -9), L[2][1] + 22 + (152 - L[2][1] - 22) * i / 8]), { w: 1.8 }) + line([[450, 84 - a * .8 + 3], [450, L[2][1] + 22]], { w: 1.8 }); };
    const N = 64, list = Array.from({ length: N }, (_, i) => {
        const t = i / N * 8, last = beats.filter(b => b <= t + 1e-9), down = t - last.at(-1) < .13;
        return lever(down) + last.map(b => circle(X + b * W / 8, 248, 4.5, { fill: RED, c: RED })).join('') + line([[X + t * W / 8, 226], [X + t * W / 8, 270]], { c: BLUE, w: 2 });
    });
    const k = frames(list, 9, 57);
    save('fig-timing', 660, 312, '图 7：用带尖头的杠杆把拍子记在滚筒上', `<ellipse cx="180" cy="162" rx="104" ry="42" fill="#fff" stroke="${INK}" stroke-width="2"/>` + text(180, 168, '转动的滚筒') + line([[330, 88], [318, 112], [342, 112]], { close: 1, fill: TINT })
        + line([[420, 154], [480, 154]], { w: 3 }) + text(494, 134, '弹簧', { a: 'start', s: 14 }) + text(180, 34, '在这一端打拍子', { s: 14 }) + line([[180, 42], [180, 60]], { c: GOLD }) + line([[175, 54], [180, 60], [185, 54]], { c: GOLD }) + text(160, 112, '尖头', { a: 'end', s: 14 })
        + rect(X - 14, 222, W + 28, 52, { fill: '#fff', r: 0 }) + text(X + W / 2 / 1, 298, '展开的筒面：点距就是小节的长短', { s: 14, c: GOLD }) + k.body, k.css);
}

/* ---------- Cover: a flute above the pinned barrel ---------- */
{
    const BG = '#1f2a30', CREAM = '#e9d8b4', C1 = '#69b7cf', C2 = '#e2705c';
    const grid = Array.from({ length: 17 }, (_, i) => `<path d="M0 ${40 * (i + 1)}H1280" stroke="${CREAM}" stroke-opacity=".05"/>`).join('');
    const flute = rect(748, 176, 456, 40, { c: CREAM, w: 2.8, fill: BG, r: 16 }) + line([[838, 176], [838, 216]], { c: CREAM, w: 2 }) + line([[1146, 176], [1146, 216]], { c: CREAM, w: 2 }) + `<ellipse cx="800" cy="196" rx="13" ry="9" fill="${C2}"/>`
        + [908, 946, 984, 1040, 1078, 1116].map((x, i) => circle(x, 196, 7.5, i === 5 ? { c: C1, w: 2.6 } : { c: CREAM, w: 1, fill: CREAM })).join('');
    const bars = [[0, 0, 70], [1, 90, 60], [2, 30, 40], [2, 130, 50], [3, 60, 90], [4, 10, 46], [4, 150, 36], [5, 96, 44], [6, 20, 100], [7, 74, 34], [7, 140, 46], [8, 0, 56], [9, 110, 76], [10, 36, 60], [11, 84, 40], [11, 150, 30], [12, 10, 80], [13, 120, 60], [14, 50, 50]];   // Decorative.
    const X = 776, Y = 330, W = 400, H = 220, dx = W / 15;
    const barrel = `<path d="M${X} ${Y}a26 ${H / 2} 0 0 0 0 ${H}H${X + W}a26 ${H / 2} 0 0 0 0 ${-H}Z" fill="${BG}" stroke="${CREAM}" stroke-width="2.8"/><ellipse cx="${X + W}" cy="${Y + H / 2}" rx="26" ry="${H / 2}" fill="${BG}" stroke="${CREAM}" stroke-width="2.8"/>` + line([[X + W, Y + H / 2], [X + W + 58, Y + H / 2]], { c: CREAM, w: 7 })
        + bars.map(([c, y, h]) => `<rect x="${f(X + 2 + c * dx - 8)}" y="${Y + 12 + y}" width="10" height="${h}" rx="3" fill="${c % 5 === 2 ? C2 : c % 3 === 0 ? C1 : CREAM}"/>`).join('');
    const nibs = Array.from({ length: 15 }, (_, c) => { const x = X - 1 + c * dx; return line([[x, 262], [x, 316]], { c: CREAM, w: 3 }) + circle(x, 318, 3.5, { c: CREAM, fill: CREAM }); }).join('') + line([[X - 14, 262], [X + 14 * dx + 12, 262]], { c: CREAM, w: 5 });
    const t = (y, s, size, extra = '') => `<text x="90" y="${y}" fill="${CREAM}" font-family="${/^[A-Za-z]/.test(s) ? 'Georgia,serif' : 'Songti SC,Noto Serif CJK SC,Source Han Serif SC,serif'}" font-size="${size}"${extra}>${s}</text>`;
    save('cover', 1280, 720, '《自动长笛演奏者的机械装置》封面，右侧为长笛和镶着铜片的滚筒', `<rect width="1280" height="720" fill="${BG}"/>` + grid + flute + nibs + barrel
        + t(244, '自动长笛演奏者的', 66, ' font-weight="700"') + t(328, '机械装置', 66, ' font-weight="700"') + `<rect x="92" y="367" width="80" height="4" fill="${CREAM}"/>` + t(424, 'Le Mécanisme du fluteur automate', 25, ' font-style="italic"') + t(488, '雅克·德·沃康松 著', 26) + t(528, '臧宇航 译', 26) + t(578, '1738 年原著', 22, ' opacity=".72"'));
}

await mkdir(OUT, { recursive: true });
await Promise.all(Object.entries(files).map(([name, svg]) => writeFile(new URL(`${name}.svg`, OUT), svg)));
console.log(`${Object.keys(files).length} figures`);
