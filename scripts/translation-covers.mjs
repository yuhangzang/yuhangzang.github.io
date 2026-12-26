// The catalogue and the individual plate generators share one cover design.
// Run node scripts/translation-covers.mjs to refresh only the covers.
import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { plates as firstPlates, gear, path, circle, group, repeat, rect, text, escape } from './cover-plates.mjs';
import { lineagePlates } from './lineage-plates.mjs';

const plates = { ...firstPlates, ...lineagePlates };

const { books, threads } = JSON.parse(readFileSync(new URL('../data/translations.json', import.meta.url)));
const byId = new Map(books.map(book => [book.id, book]));
const fonts = 'Georgia, Times New Roman, Songti SC, STSong, Noto Serif CJK SC, Source Han Serif SC, serif';
const editions = {
    vaucanson: { color: '#29453e', lines: ['自动长笛演奏者的','机械装置'],
        original: ['Le Mécanisme du fluteur automate'], caption: '长笛与镶铜片的滚筒' },
    willis: { color: '#642e36', original: ['An Attempt to Analyse','the Automaton Chess Player'], caption: '下棋木像与暗柜' },
    'mechanical-notation': { color: '#213d55', lines: ['用符号表示','机器动作的方法'],
        original: ['On a Method of Expressing by Signs','the Action of Machinery'], caption: '八日钟的机械记号' },
    lardner: { color: '#5d4128', original: ['Babbage’s Calculating Engine'], caption: '差分机的数字盘' },
    'analytical-engine': { color: '#433955', original: ['Sketch of the Analytical Engine'], caption: '数柱与穿孔卡' },
    boole: { color: '#174947', original: ['The Mathematical Analysis of Logic'], caption: '论域与选择符号' },
    smee: { color: '#5e3431', sub: '附关系机与差异机说明', original: ['The Process of Thought','Adapted to Words and Language'], caption: '关系机的二分排列' },
    babbage: { color: '#2e3f37', lines: ['一个哲学家的','生涯片段'],
        original: ['Passages from the Life','of a Philosopher'], caption: '差分机的传动轮系' },
    harley: { color: '#4e303d', sub: '一架做逻辑运算的仪器', original: ['The Stanhope Demonstrator'], caption: '灰片与红片' },
    venn: { color: '#153e42', lines: ['论命题与推理的','图解和机械表示'],
        original: ['On the Diagrammatic and Mechanical','Representation of Propositions','and Reasonings'], caption: '五个词项的三十二格' },
    'henry-babbage': { color: '#25374d', sub: '附一八七八年委员会报告',
        original: ['The Analytical Engine','with the Committee’s Report of 1878'], caption: '双凸轮与链节' },
    'torres-quevedo': { color: '#622f26', sub: '自动学的定义及其应用的理论范围',
        original: ['Ensayos sobre Automática','Su definición. Extensión teórica','de sus aplicaciones'], caption: '滚筒的十六拍' },
    wheatstone: { color: '#253974', year: '1838 · 1852', original: ['Contributions to the Physiology','of Vision'], caption: '立体镜与双眼视差' },
    jevons: { color: '#4b3522', lines: ['论逻辑推理的','机械实现'],
        original: ['On the Mechanical Performance','of Logical Inference'], caption: '逻辑琴的窗口与键盘' },
    'marquand-peirce': { color: '#2b3e2f', lines: ['一种新逻辑机','与逻辑机器'], year: '1885 · 1887',
        original: ['A New Logical Machine','Logical Machines'], caption: '十六根指针与十个键' },
    hollerith: { color: '#263c4a', sub: '一八九〇年人口普查的机器', original: ['An Electric Tabulating System'], caption: '穿孔卡与计数器' },
    ludgate: { color: '#3f2f4a', lines: ['论一种拟议中的','分析机'], original: ['On a Proposed Analytical Machine'], caption: '梭子与字杆' },
    leibniz: { color: '#5f2c2a', sub: '附算术机器简述', original: ['Explication de l’arithmétique binaire','Machina arithmetica'], caption: '八卦与二进制' },
    'mental-labour': { color: '#234541', sub: '附致戴维爵士的信', original: ['On the Division of Mental Labour','A Letter to Sir Humphry Davy'], caption: '普罗尼的三组人' },
    bridgewater: { color: '#1f4050', lines: ['第九篇','布里奇沃特论文'], original: ['The Ninth Bridgewater Treatise','A Fragment'], caption: '水面的波纹' },
    kempe: { color: '#4c3a26', sub: '一次关于连杆的演讲', original: ['How to Draw a Straight Line'], caption: '波塞利耶连杆' },
    carroll: { color: '#512b45', lines: ['乌龟对阿基里斯','说了什么'], year: '1895 · 1896', original: ['What the Tortoise Said to Achilles','Symbolic Logic'], caption: '三字图与红灰子' },
    brewster: { color: '#1c4b5c', sub: '历史、理论与构造', original: ['The Stereoscope'], caption: '透镜立体镜与双眼图' },
    'helmholtz-vision': { color: '#2b2f66', original: ['Die neueren Fortschritte','in der Theorie des Sehens'], caption: '眼睛与视网膜' },
    marey: { color: '#1d3a44', original: ['Le Mouvement'], caption: '连续照片与步态谱' },
    plateau: { color: '#3b2a5e', sub: '附偶生颜色理论', original: ['Sur un nouveau genre','d’illusions d’optique'], caption: '诡盘上的舞者' },
    kruppa: { color: '#2b3b50', lines: ['从两幅已知内参的','透视图测定三维物体'], original: ['Zur Ermittlung eines Objektes','aus zwei Perspektiven','mit innerer Orientierung'], caption: '两张照片与核线' },
    lambert: { color: '#5b431c', sub: '附布格论光的渐弱', original: ['Photometria sive de mensura','et gradibus luminis'], caption: '漫反射的余弦' },
    panum: {
        color: '#4a2743',
        original: ['Physiologische Untersuchungen','über das Sehen mit zwei Augen'],
        caption: '融合区与两对竖线',
        enLines: ['Physiological Investigations','on Seeing with Two Eyes'],
        enCaption: 'Fusional Area & Line Pairs'
    },
    'hering-kries': { color: '#1f4837', sub: '附冯·克里斯色适应论文', original: ['Zur Lehre vom Lichtsinne','Chromatische Adaptation'], caption: '对立的四种颜色' }
};

function materials({color}, optics) {
    const paper = optics ? '#f1f7f8' : '#fbf4df';
    return `<defs>
<radialGradient id="cloth" cx=".38" cy=".38" r=".86">
  <stop stop-color="${color}"/><stop offset="1" stop-color="#080d19"/>
</radialGradient>
<pattern id="weave" width="5" height="5" patternUnits="userSpaceOnUse">
  <path d="M0 0H5M0 3H5" stroke="#fff" stroke-opacity=".035"/>
  <path d="M2 0V5" stroke="#000" stroke-opacity=".06"/>
</pattern>
<linearGradient id="stock" x2=".3" y2="1">
  <stop stop-color="#fffdf5"/><stop offset="1" stop-color="${paper}"/>
</linearGradient>
<linearGradient id="brass" x2="0" y2="1">
  <stop stop-color="#b78951"/><stop offset=".3" stop-color="#ffe7ab"/><stop offset=".64" stop-color="#eac98a"/><stop offset="1" stop-color="#ab7e44"/>
</linearGradient>
<pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(34)">
  <rect width="5" height="5" fill="#e5eee7"/><path d="M0 0V5" stroke="#427776" stroke-width="1.8"/>
</pattern>
</defs>`;
}

function frame(color, foil) {
    const corners = repeat(4, i => group(i===1 || i===2 ? 1249 : 31, i>=2 ? 689 : 31,
        path('M0 50V0H50M0 33L33 0',foil,1.65) + path('M8 17L17 8L26 17L17 26Z',foil,1.6,color) +
        circle(17,17,3,foil,'none'),90*i));
    return rect(0,0,1280,720,color,'none') + '<rect width="1280" height="720" fill="url(#cloth)" opacity=".38"/>'
        + rect(0,0,1280,720,'url(#weave)','none') + rect(31,31,1218,658,'none',foil,2)
        + rect(39,39,1202,642,'none',foil,.85) + corners;
}

// All plates share a 440 × 420 drawing area, centred at (0,0).
function inset(id, caption, optics, foil) {
    const line = optics ? '#587695' : '#96713a';
    const rule = optics ? '#799abb' : '#b49964';
    const edge = 'M-223 -260H223L244 -239V239L223 260H-223L-244 239V-239Z';
    const drawing = plates[id]();
    const margin = caption.length*13 + 17;
    return group(950,360,
        group(3,6, path(edge,'none',0,'#0003')) + path(edge,foil,2,'url(#stock)')
        + path('M-219 -251H219L235 -235V235L219 251H-219L-235 235V-235Z',line,1.5)
        + repeat(4, i => {
            const x=i%2?218:-218, y=i<2?-234:234;
            return circle(x,y,4,'none',rule,1.4)+circle(x,y,1.4,line,'none');
        })
        + group(0,-21,drawing)
        + path(`M-190 211H-${margin}M${margin} 211H190`,rule,1.6)
        + text(1,219,caption,23,line,'letter-spacing="3" font-weight="600"'));
}

function lettering(book, edition, thread, foil, cream, optics) {
    const { lines=[book.zh.title], sub, original } = edition;
    assert.equal(lines.join(''),book.zh.title);
    const titleSize=Math.min(lines.length===2 ? 82 : 94,Math.floor(574/Math.max(...lines.map(s=>s.length))));
    const year=edition.year || String(book.originalYear);
    const badge = optics
        ? path('M-26 0Q0 -32 26 0Q0 32 -26 0Z',foil,2.8)+circle(0,0,11,'none',foil,2.4)+circle(0,0,6,foil,'none')
        : gear(0,0,22,12,foil,edition.color,true);
    const align='text-anchor="start"';
    const words=(x,y,s,n,c=cream,attrs='')=>text(x,y,s,n,c,align+' '+attrs);
    const top = group(116,119,badge)
        + words(156,129,thread,28,foil,'letter-spacing="4" font-weight="600"')
        + path(`M${169+thread.length*32} 119H${optics||edition.year?425:521}`,foil,1.35)
        + text(662,130,year,35,foil,'text-anchor="end" letter-spacing="3"');
    const title=lines.map((s,i)=>words(90,lines.length===2?243+i*103:sub?266:307,s,titleSize,cream,
        'font-weight="bold" letter-spacing=".8"')).join('')
        +(sub?words(94,342,sub,Math.min(45,Math.floor(560/sub.length)),cream,'font-weight="600" letter-spacing="1"'):'');
    const y=original.length===3 ? 404 : original.length===2 ? 415 : 430;
    const foreign=original.map((s,i)=>words(95,y+i*40,s,s.length>=34?31:34,foil,'font-style="italic"')).join('');
    const credits = book.zh.author.split(' · ');
    const translator = credits.pop();
    const by = credits.join('　');
    const rule = path('M96 525H168M188 525H260',foil,1.6)+path('M172 525l6 -6l6 6l-6 6Z','none',0,foil);
    return top+title+foreign+rule+words(94,579,by,33)+words(94,625,translator,33);
}

export function renderCover(id) {
    const book=byId.get(id), edition=editions[id];
    assert(book && edition && plates[id], 'No cover design for '+id);
    const thread=threads.find(t=>t.id===book.thread).zh.title;
    const optics=book.thread==='seeing-the-world';
    const foil=optics?'#c2e4fb':'#ebcf92', cream=optics?'#f5faff':'#fff4dc';
    const label=escape(`《${book.zh.title}》封面，${thread}，${edition.caption}`);
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-label="${label}" font-family="${fonts}" text-anchor="middle" stroke-linejoin="round" stroke-linecap="round">
<title>${label}</title>
${materials(edition,optics)}
${frame(edition.color,foil)}
<g id="type">${lettering(book,edition,thread,foil,cream,optics)}</g>
<g id="plate">${inset(id,edition.caption,optics,foil)}</g>
</svg>\n`;
    assert(!/undefined|NaN/.test(svg),id);
    return svg;
}

export function renderNotesCover() {
    const color = '#283b36', foil = '#ebcf92', cream = '#fff4dc';
    const line = '#96713a', rule = '#b49964', accent = '#a64438';
    const caption = '底本比勘与复算';
    const edge = 'M-223 -260H223L244 -239V239L223 260H-223L-244 239V-239Z';
    const margin = caption.length * 13 + 17;
    // Open twin-folio manuscript with collation lines, dividers, and red marginalia ticks
    const drawing =
        path('M-164 -116C-118 -134 -52 -134 0 -106C52 -134 118 -134 164 -116V102C118 84 52 84 0 112C-52 84 -118 84 -164 102Z', line, 2.4, '#fffdf6')
        + path('M0 -106V112', line, 2.1)
        + path('M-174 -106V112C-122 95 -54 96 0 122C54 96 122 95 174 112V-106', line, 1.5, 'none')
        // Left page text lines (original edition)
        + [-76, -50, -24, 2, 28, 54].map((y, i) => path(`M-136 ${y}H${i === 5 ? -58 : -26}`, rule, 2.1)).join('')
        // Right page text lines + red collation marks & calculation grid
        + [-76, -50, -24].map(y => path(`M26 ${y}H136`, rule, 2.1)).join('')
        + path('M26 2H136M26 28H136M26 54H136M26 80H136M64 2V80M102 2V80', rule, 1.4)
        + path('M-22 -24C-6 -32 8 -32 22 -24', accent, 2.1)
        + circle(-146, -24, 4.5, accent, 'none')
        + path('M140 24L154 34L140 44', accent, 2)
        // Brass dividers / compasses resting across the lower corner
        + path('M-104 146L-6 -12L86 146', '#5c4623', 4.5)
        + path('M-104 146L-6 -12L86 146', 'url(#brass)', 2.4)
        + circle(-6, -12, 11, 'url(#brass)', '#5c4623', 2)
        + circle(-6, -12, 3.5, '#5c4623', 'none')
        + path('M-68 88A92 92 0 0 1 54 88', accent, 1.7);
    const plate = group(950, 360,
        group(3, 6, path(edge, 'none', 0, '#0003')) + path(edge, foil, 2, 'url(#stock)')
        + path('M-219 -251H219L235 -235V235L219 251H-219L-235 235V-235Z', line, 1.5)
        + repeat(4, i => {
            const x = i % 2 ? 218 : -218, y = i < 2 ? -234 : 234;
            return circle(x, y, 4, 'none', rule, 1.4) + circle(x, y, 1.4, line, 'none');
        })
        + group(0, -21, drawing)
        + path(`M-190 211H-${margin}M${margin} 211H190`, rule, 1.6)
        + text(1, 219, caption, 23, line, 'letter-spacing="3" font-weight="600"'));
    const align = 'text-anchor="start"';
    const words = (x, y, s, n, c = cream, attrs = '') => text(x, y, s, n, c, align + ' ' + attrs);
    const badge = path('M-20 -16C-10 -22 0 -18 0 -12C0 -18 10 -22 20 -16V14C10 8 0 12 0 18C0 12 -10 8 -20 14Z', foil, 2.2) + path('M0 -12V18', foil, 1.8);
    const top = group(116, 119, badge)
        + words(156, 129, '译本之外', 28, foil, 'letter-spacing="4" font-weight="600"')
        + path('M297 119H521', foil, 1.35)
        + text(662, 130, '2026', 35, foil, 'text-anchor="end" letter-spacing="3"');
    const title = words(90, 266, '译丛校勘记', 94, cream, 'font-weight="bold" letter-spacing=".8"')
        + words(94, 342, '原典异文考辨与数值复算', 42, cream, 'font-weight="600" letter-spacing="1"');
    const foreign = words(95, 424, 'Textual & Technical Notes', 34, foil, 'font-style="italic"')
        + words(95, 464, 'on Classics of Science & Computing', 31, foil, 'font-style="italic"');
    const ruleMid = path('M96 525H168M188 525H260', foil, 1.6) + path('M172 525l6 -6l6 6l-6 6Z', 'none', 0, foil);
    const credits = words(94, 588, '臧宇航', 35);
    const label = escape('《译丛校勘记》封面，原典异文考辨与数值复算');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-label="${label}" font-family="${fonts}" text-anchor="middle" stroke-linejoin="round" stroke-linecap="round">
<title>${label}</title>
${materials({ color }, false)}
${frame(color, foil)}
<g id="type">${top}${title}${foreign}${ruleMid}${credits}</g>
<g id="plate">${plate}</g>
</svg>\n`;
    assert(!/undefined|NaN/.test(svg), 'notes cover');
    return svg;
}

export function renderNotesCoverEn() {
    const color = '#283b36', foil = '#ebcf92', cream = '#fff4dc';
    const line = '#96713a', rule = '#b49964', accent = '#a64438';
    const caption = 'Collation & Recalculation';
    const edge = 'M-223 -260H223L244 -239V239L223 260H-223L-244 239V-239Z';
    const margin = Math.min(182, Math.round(caption.length * 5.6) + 16);
    const drawing =
        path('M-164 -116C-118 -134 -52 -134 0 -106C52 -134 118 -134 164 -116V102C118 84 52 84 0 112C-52 84 -118 84 -164 102Z', line, 2.4, '#fffdf6')
        + path('M0 -106V112', line, 2.1)
        + path('M-174 -106V112C-122 95 -54 96 0 122C54 96 122 95 174 112V-106', line, 1.5, 'none')
        + [-76, -50, -24, 2, 28, 54].map((y, i) => path(`M-136 ${y}H${i === 5 ? -58 : -26}`, rule, 2.1)).join('')
        + [-76, -50, -24].map(y => path(`M26 ${y}H136`, rule, 2.1)).join('')
        + path('M26 2H136M26 28H136M26 54H136M26 80H136M64 2V80M102 2V80', rule, 1.4)
        + path('M-22 -24C-6 -32 8 -32 22 -24', accent, 2.1)
        + circle(-146, -24, 4.5, accent, 'none')
        + path('M140 24L154 34L140 44', accent, 2)
        + path('M-104 146L-6 -12L86 146', '#5c4623', 4.5)
        + path('M-104 146L-6 -12L86 146', 'url(#brass)', 2.4)
        + circle(-6, -12, 11, 'url(#brass)', '#5c4623', 2)
        + circle(-6, -12, 3.5, '#5c4623', 'none')
        + path('M-68 88A92 92 0 0 1 54 88', accent, 1.7);
    const plate = group(950, 360,
        group(3, 6, path(edge, 'none', 0, '#0003')) + path(edge, foil, 2, 'url(#stock)')
        + path('M-219 -251H219L235 -235V235L219 251H-219L-235 235V-235Z', line, 1.5)
        + repeat(4, i => {
            const x = i % 2 ? 218 : -218, y = i < 2 ? -234 : 234;
            return circle(x, y, 4, 'none', rule, 1.4) + circle(x, y, 1.4, line, 'none');
        })
        + group(0, -21, drawing)
        + (margin < 175 ? path(`M-190 211H-${margin}M${margin} 211H190`, rule, 1.6) : '')
        + text(1, 218, caption, 20, line, 'letter-spacing="1" font-weight="600"'));
    const align = 'text-anchor="start"';
    const words = (x, y, s, n, c = cream, attrs = '') => text(x, y, s, n, c, align + ' ' + attrs);
    const badge = path('M-20 -16C-10 -22 0 -18 0 -12C0 -18 10 -22 20 -16V14C10 8 0 12 0 18C0 12 -10 8 -20 14Z', foil, 2.2) + path('M0 -12V18', foil, 1.8);
    const top = group(116, 119, badge)
        + words(156, 129, 'Beyond the Text', 24, foil, 'letter-spacing="1.4" font-weight="600"')
        + path('M392 119H552', foil, 1.35)
        + text(662, 130, '2026', 35, foil, 'text-anchor="end" letter-spacing="3"');
    const title = words(90, 266, 'Textual Notes', 74, cream, 'font-weight="bold" letter-spacing=".5"')
        + words(94, 332, 'Primary-Edition Collation & Recalculation', 26, cream, 'font-weight="600" letter-spacing=".4"');
    const foreign = words(95, 424, 'On Public-Domain Classics', 31, foil, 'font-style="italic"')
        + words(95, 464, 'of Vision, Optics & Computing', 31, foil, 'font-style="italic"');
    const ruleMid = path('M96 525H168M188 525H260', foil, 1.6) + path('M172 525l6 -6l6 6l-6 6Z', 'none', 0, foil);
    const credits = words(94, 588, 'Yuhang Zang', 32);
    const label = escape('Textual Notes cover, Primary-Edition Collation and Recalculation');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-label="${label}" font-family="${fonts}" text-anchor="middle" stroke-linejoin="round" stroke-linecap="round">
<title>${label}</title>
${materials({ color }, false)}
${frame(color, foil)}
<g id="type">${top}${title}${foreign}${ruleMid}${credits}</g>
<g id="plate">${plate}</g>
</svg>\n`;
    assert(!/undefined|NaN/.test(svg), 'notes cover en');
    return svg;
}

function renderFormalizationCoverBase(isEn) {
    const color = '#1f3047', foil = '#ebcf92', cream = '#fff4dc';
    const line = '#4b6c92', rule = '#7c96b4', accent = '#b54a3a';
    const caption = isEn ? 'Lean 4 · Machine-Checked' : 'Lean 4 机器验证证明';
    const edge = 'M-223 -260H223L244 -239V239L223 260H-223L-244 239V-239Z';
    const margin = isEn ? Math.min(182, Math.round(caption.length * 5.6) + 16) : caption.length * 10 + 18;
    // Peaucellier linkage + inversion circle + vertical straight line + QED mark
    const drawing =
        // Vertical straight line traced by P
        path('M136 -160V140', accent, 2.2)
        // Driving circle passing through O(-140, 0) centered at Q(-72, 0), radius 68
        + circle(-72, 0, 68, 'none', rule, 1.8)
        // Fixed axis O-Q
        + path('M-140 0H154', rule, 1.2)
        // Peaucellier long arms O(-140,0) -> A(20,-86), B(20,86) and rhombus A-C(-18,-36? wait: symmetric C(-20,0), P(136,0)!)
        // Wait: symmetric at horizontal angle: O(-140,0), C(-4,0), A(66,-72), B(66,72), P(136,0)
        + path('M-140 0L66 -72L136 0L66 72Z', line, 2.8, 'none')
        + path('M66 -72L-4 0L66 72', line, 2.8, 'none')
        + path('M-72 0L-4 0', accent, 2.2)
        // Pivots
        + [[-140, 0], [-72, 0], [-4, 0], [66, -72], [66, 72]].map(([x, y]) =>
            circle(x, y, 5.5, '#fffdf6', line, 2.1)).join('')
        + circle(136, 0, 6.5, accent, '#fffdf6', 2)
        // QED tombstone box in bottom-left of plate
        + rect(-164, 108, 22, 22, accent, 'none')
        + text(-126, 126, 'Q.E.D.', 18, line, 'text-anchor="start" letter-spacing="2" font-weight="600"');
    const plate = group(950, 360,
        group(3, 6, path(edge, 'none', 0, '#0003')) + path(edge, foil, 2, 'url(#stock)')
        + path('M-219 -251H219L235 -235V235L219 251H-219L-235 235V-235Z', line, 1.5)
        + repeat(4, i => {
            const x = i % 2 ? 218 : -218, y = i < 2 ? -234 : 234;
            return circle(x, y, 4, 'none', rule, 1.4) + circle(x, y, 1.4, line, 'none');
        })
        + group(0, -18, drawing)
        + (margin < 175 ? path(`M-190 211H-${margin}M${margin} 211H190`, rule, 1.6) : '')
        + text(1, 218, caption, isEn ? 20 : 22, line, isEn ? 'letter-spacing="1" font-weight="600"' : 'letter-spacing="2" font-weight="600"'));
    const align = 'text-anchor="start"';
    const words = (x, y, s, n, c = cream, attrs = '') => text(x, y, s, n, c, align + ' ' + attrs);
    const badge = rect(-16, -16, 32, 32, 'none', foil, 2.2) + path('M-8 1L-2 8L10 -7', foil, 2.6);
    const top = isEn
        ? group(116, 119, badge)
            + words(156, 129, 'Beyond the Text', 24, foil, 'letter-spacing="1.4" font-weight="600"')
            + path('M392 119H552', foil, 1.35)
            + text(662, 130, '2026', 35, foil, 'text-anchor="end" letter-spacing="3"')
        : group(116, 119, badge)
            + words(156, 129, '译本之外', 28, foil, 'letter-spacing="4" font-weight="600"')
            + path('M297 119H521', foil, 1.35)
            + text(662, 130, '2026', 35, foil, 'text-anchor="end" letter-spacing="3"');
    const title = isEn
        ? words(90, 250, 'Formalized', 68, cream, 'font-weight="bold" letter-spacing=".5"')
            + words(90, 324, 'Theorems', 68, cream, 'font-weight="bold" letter-spacing=".5"')
        : words(90, 266, '定理形式化', 92, cream, 'font-weight="bold" letter-spacing=".8"')
            + words(94, 342, 'Lean 4 机器验证经典定理', 38, cream, 'font-weight="600" letter-spacing="1"');
    const foreign = isEn
        ? words(95, 418, 'Lean 4 & Mathlib4 Proofs', 31, foil, 'font-style="italic"')
            + words(95, 458, 'for Classics of Science & Geometry', 29, foil, 'font-style="italic"')
        : words(95, 424, 'Formalized Theorems in Lean 4', 32, foil, 'font-style="italic"')
            + words(95, 464, 'Machine-Checked on Mathlib4', 30, foil, 'font-style="italic"');
    const ruleMid = path('M96 525H168M188 525H260', foil, 1.6) + path('M172 525l6 -6l6 6l-6 6Z', 'none', 0, foil);
    const credits = words(94, 588, isEn ? 'Yuhang Zang' : '臧宇航', isEn ? 32 : 35);
    const label = escape(isEn ? 'Formalized Theorems cover, Lean 4 Machine-Checked Proofs' : '《定理形式化》封面，Lean 4 机器验证证明');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-label="${label}" font-family="${fonts}" text-anchor="middle" stroke-linejoin="round" stroke-linecap="round">
<title>${label}</title>
${materials({ color }, true)}
${frame(color, foil)}
<g id="type">${top}${title}${foreign}${ruleMid}${credits}</g>
<g id="plate">${plate}</g>
</svg>\n`;
    assert(!/undefined|NaN/.test(svg), 'formalization cover');
    return svg;
}

export const renderFormalizationCover = () => renderFormalizationCoverBase(false);
export const renderFormalizationCoverEn = () => renderFormalizationCoverBase(true);

function renderSimulationsCoverBase(isEn) {
    const color = '#462229', foil = '#ebcf92', cream = '#fff4dc';
    const line = '#7a453c', rule = '#b08b6a', accent = '#b0483a', ink = '#2d4a68';
    const edge = 'M-223 -260H223L244 -239V239L223 260H-223L-244 239V-239Z';
    const caption = isEn ? 'Exact Symbolic & Numerical' : '符号复算与算法复现';
    const margin = Math.min(182, Math.round(caption.length * (isEn ? 5.6 : 11.5)) + 20);
    // Technical plate: two-view epipolar pencil + intersecting sextic curves A and B tangent at c
    const drawing =
        // Subtle projective coordinate frame
        path('M-168 0H168M0 -150V145', rule, 1.1)
        // Base triangle a, b, c
        + path('M-135 88L135 88L0 -118Z', rule, 1.6, 'none')
        // Smooth sextic-like curve A (warm burgundy) passing through c(0,-118) horizontally tangent
        + path('M-150 96C-118 -20 -68 -118 0 -118C68 -118 118 -12 146 96', accent, 2.6, 'none')
        // Smooth sextic-like curve B (slate ink) ALSO horizontally tangent at c(0,-118) — illustrating multiplicity 2!
        + path('M-142 36C-96 -74 -52 -118 0 -118C52 -118 96 -74 142 36', ink, 2.6, 'none')
        // Shared tangent line at c
        + path('M-112 -118H112', accent, 1.5)
        // Conic C arc through a and b
        + path('M-135 88Q0 142 135 88', rule, 1.8, 'none')
        // 10 genuine intersection markers along the two curves (schematic)
        + [[-82, -62], [82, -62], [-108, -10], [108, -10], [-126, 26], [126, 26]].map(([x, y]) =>
            circle(x, y, 4.2, '#fffdf6', ink, 1.9)).join('')
        // Vertices a, b
        + circle(-135, 88, 5.5, '#fffdf6', line, 2)
        + circle(135, 88, 5.5, '#fffdf6', line, 2)
        // Tangent vertex c highlighted
        + circle(0, -118, 6.8, accent, '#fffdf6', 2)
        // Small typographic formula tag
        + text(-166, -134, 'A ∩ B', 19, ink, 'text-anchor="start" font-style="italic" font-weight="600"')
        + text(166, -134, '36 = 26 + 10', 17, accent, 'text-anchor="end" font-weight="600"')
        + text(0, -134, 'c', 20, accent, 'font-style="italic" font-weight="700"');
    const plate = group(950, 360,
        group(3, 6, path(edge, 'none', 0, '#0003')) + path(edge, foil, 2, 'url(#stock)')
        + path('M-219 -251H219L235 -235V235L219 251H-219L-235 235V-235Z', line, 1.5)
        + repeat(4, i => {
            const x = i % 2 ? 218 : -218, y = i < 2 ? -234 : 234;
            return circle(x, y, 4, 'none', rule, 1.4) + circle(x, y, 1.4, line, 'none');
        })
        + group(0, -14, drawing)
        + (margin < 175 ? path(`M-190 211H-${margin}M${margin} 211H190`, rule, 1.6) : '')
        + text(1, 218, caption, isEn ? 20 : 22, line, isEn ? 'letter-spacing="1" font-weight="600"' : 'letter-spacing="2" font-weight="600"'));
    const align = 'text-anchor="start"';
    const words = (x, y, s, n, c = cream, attrs = '') => text(x, y, s, n, c, align + ' ' + attrs);
    const badge = rect(-17, -15, 34, 30, 'none', foil, 2.2) + path('M-8 -5L0 1L-8 7M2 7H10', foil, 2.2);
    const top = isEn
        ? group(116, 119, badge)
            + words(156, 129, 'Beyond the Text', 24, foil, 'letter-spacing="1.4" font-weight="600"')
            + path('M392 119H552', foil, 1.35)
            + text(662, 130, '2026', 35, foil, 'text-anchor="end" letter-spacing="3"')
        : group(116, 119, badge)
            + words(156, 129, '译本之外', 28, foil, 'letter-spacing="4" font-weight="600"')
            + path('M297 119H521', foil, 1.35)
            + text(662, 130, '2026', 35, foil, 'text-anchor="end" letter-spacing="3"');
    const title = isEn
        ? words(90, 250, 'Executable', 68, cream, 'font-weight="bold" letter-spacing=".5"')
            + words(90, 324, 'Classics', 68, cream, 'font-weight="bold" letter-spacing=".5"')
        : words(90, 266, '经典算法与仿真', 76, cream, 'font-weight="bold" letter-spacing=".8"')
            + words(94, 342, '原典方程的可执行复现与验真', 36, cream, 'font-weight="600" letter-spacing="1"');
    const foreign = isEn
        ? words(95, 418, 'Symbolic & Numerical Reproductions', 30, foil, 'font-style="italic"')
            + words(95, 458, 'of Classic Vision & Computing Algorithms', 28, foil, 'font-style="italic"')
        : words(95, 424, 'Executable Classics & Symbolic Audits', 31, foil, 'font-style="italic"')
            + words(95, 464, 'Exact Equations from Primary Sources', 29, foil, 'font-style="italic"');
    const ruleMid = path('M96 525H168M188 525H260', foil, 1.6) + path('M172 525l6 -6l6 6l-6 6Z', 'none', 0, foil);
    const credits = words(94, 588, isEn ? 'Yuhang Zang' : '臧宇航', isEn ? 32 : 35);
    const label = escape(isEn ? 'Executable Classics cover, Symbolic and Numerical Reproductions' : '《经典算法与仿真》封面，原典方程的可执行复现');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-label="${label}" font-family="${fonts}" text-anchor="middle" stroke-linejoin="round" stroke-linecap="round">
<title>${label}</title>
${materials({ color }, false)}
${frame(color, foil)}
<g id="type">${top}${title}${foreign}${ruleMid}${credits}</g>
<g id="plate">${plate}</g>
</svg>\n`;
    assert(!/undefined|NaN/.test(svg), 'simulations cover');
    return svg;
}

export const renderSimulationsCover = () => renderSimulationsCoverBase(false);
export const renderSimulationsCoverEn = () => renderSimulationsCoverBase(true);

export function renderCoverEn(id) {
    const book = byId.get(id), edition = editions[id];
    assert(book && edition && plates[id], 'No cover design for ' + id);
    const thread = threads.find(t => t.id === book.thread).en.title;
    const optics = book.thread === 'seeing-the-world';
    const foil = optics ? '#c2e4fb' : '#ebcf92', cream = optics ? '#f5faff' : '#fff4dc';
    const caption = edition.enCaption || edition.caption;
    const lines = edition.enLines || [book.en.title];
    const year = edition.year || String(book.originalYear);
    const badge = optics
        ? path('M-26 0Q0 -32 26 0Q0 32 -26 0Z', foil, 2.8) + circle(0, 0, 11, 'none', foil, 2.4) + circle(0, 0, 6, foil, 'none')
        : gear(0, 0, 22, 12, foil, edition.color, true);
    const align = 'text-anchor="start"';
    const words = (x, y, s, n, c = cream, attrs = '') => text(x, y, s, n, c, align + ' ' + attrs);
    const top = group(116, 119, badge)
        + words(156, 129, thread, 23, foil, 'letter-spacing="1.2" font-weight="600"')
        + path(`M${Math.min(515, 166 + thread.length * 14.5)} 119H552`, foil, 1.35)
        + text(662, 130, year, 35, foil, 'text-anchor="end" letter-spacing="3"');
    const titleSize = Math.min(46, Math.floor(1080 / Math.max(...lines.map(s => s.length))));
    const title = lines.map((s, i) => words(92, lines.length === 2 ? 250 + i * 62 : 292, s, titleSize, cream,
        'font-weight="bold" letter-spacing=".3"')).join('');
    const y = edition.original.length === 3 ? 404 : edition.original.length === 2 ? 415 : 430;
    const foreign = edition.original.map((s, i) => words(95, y + i * 38, s, s.length >= 34 ? 29 : 31, foil, 'font-style="italic"')).join('');
    const authorLine = book.en.author.split(' · ')[0];
    const rule = path('M96 525H168M188 525H260', foil, 1.6) + path('M172 525l6 -6l6 6l-6 6Z', 'none', 0, foil);
    const typeGroup = top + title + foreign + rule + words(94, 579, authorLine, 30) + words(94, 622, 'Translated by Yuhang Zang', 26, foil);
    const line = optics ? '#587695' : '#96713a';
    const plateRule = optics ? '#799abb' : '#b49964';
    const edge = 'M-223 -260H223L244 -239V239L223 260H-223L-244 239V-239Z';
    const margin = Math.min(182, Math.round(caption.length * 5.8) + 18);
    const plate = group(950, 360,
        group(3, 6, path(edge, 'none', 0, '#0003')) + path(edge, foil, 2, 'url(#stock)')
        + path('M-219 -251H219L235 -235V235L219 251H-219L-235 235V-235Z', line, 1.5)
        + repeat(4, i => {
            const x = i % 2 ? 218 : -218, py = i < 2 ? -234 : 234;
            return circle(x, py, 4, 'none', plateRule, 1.4) + circle(x, py, 1.4, line, 'none');
        })
        + group(0, -21, plates[id]())
        + (margin < 175 ? path(`M-190 211H-${margin}M${margin} 211H190`, plateRule, 1.6) : '')
        + text(1, 218, caption, 20, line, 'letter-spacing="1" font-weight="600"'));
    const label = escape(`${book.en.title} cover, ${thread}, ${caption}`);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-label="${label}" font-family="${fonts}" text-anchor="middle" stroke-linejoin="round" stroke-linecap="round">
<title>${label}</title>
${materials(edition, optics)}
${frame(edition.color, foil)}
<g id="type">${typeGroup}</g>
<g id="plate">${plate}</g>
</svg>\n`;
    assert(!/undefined|NaN/.test(svg), id + ' en');
    return svg;
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
    const files=books.map(book=>[book.id,renderCover(book.id)]);
    for(const [id,svg] of files) {
        const dir=new URL('../static/imgs/translation/'+id+'/',import.meta.url);
        mkdirSync(dir,{recursive:true});
        writeFileSync(new URL('cover.svg',dir),svg);
    }
    let enCount = 0;
    for (const book of books) {
        if (!book.enCover) continue;
        const dir = new URL('../static/imgs/translation/' + book.id + '/', import.meta.url);
        mkdirSync(dir, { recursive: true });
        writeFileSync(new URL('cover-en.svg', dir), renderCoverEn(book.id));
        enCount++;
    }
    const notesDir = new URL('../static/imgs/translation/notes/', import.meta.url);
    mkdirSync(notesDir, { recursive: true });
    writeFileSync(new URL('cover.svg', notesDir), renderNotesCover());
    writeFileSync(new URL('cover-en.svg', notesDir), renderNotesCoverEn());
    const formalDir = new URL('../static/imgs/translation/formalization/', import.meta.url);
    mkdirSync(formalDir, { recursive: true });
    writeFileSync(new URL('cover.svg', formalDir), renderFormalizationCover());
    writeFileSync(new URL('cover-en.svg', formalDir), renderFormalizationCoverEn());
    const simDir = new URL('../static/imgs/translation/simulations/', import.meta.url);
    mkdirSync(simDir, { recursive: true });
    writeFileSync(new URL('cover.svg', simDir), renderSimulationsCover());
    writeFileSync(new URL('cover-en.svg', simDir), renderSimulationsCoverEn());
    console.log(`Wrote ${files.length} zh book covers, ${enCount} en book covers + bilingual notes, formalization & simulations covers.`);
}
