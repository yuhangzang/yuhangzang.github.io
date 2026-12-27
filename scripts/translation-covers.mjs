import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { plates as firstPlates, gear, path, circle, group, repeat, rect, text, escape } from './cover-plates.mjs';
import { lineagePlates } from './lineage-plates.mjs';

const plates = { ...firstPlates, ...lineagePlates };

const { books, threads } = JSON.parse(readFileSync(new URL('../data/translations.json', import.meta.url)));
const { date } = JSON.parse(readFileSync(new URL('../data/translation_research.json', import.meta.url)));
const profile = JSON.parse(readFileSync(new URL('../data/profile.json', import.meta.url)));
const byId = new Map(books.map(book => [book.id, book]));
const fonts = 'Georgia, Times New Roman, Songti SC, STSong, Noto Serif CJK SC, Source Han Serif SC, serif';
const editions = {
    vaucanson: { color: '#29453e', lines: ['自动长笛演奏者的','机械装置'],
        original: ['Le Mécanisme du fluteur automate'], caption: '长笛与镶铜片的滚筒',
        enLines: ['The Mechanism of the','Automaton Flute-Player'], enSource: ['An Account of the Mechanism','of an Automaton, London, 1742'], enCaption: 'The Flute & Its Barrel' },
    willis: { color: '#642e36', original: ['An Attempt to Analyse','the Automaton Chess Player'], caption: '下棋木像与暗柜',
        enLines: ['An Attempt to Analyse','the Automaton','Chess Player'], enSource: ['London: J. Booth, 1821'], enCaption: 'The Player & Its Hidden Chest' },
    'mechanical-notation': { color: '#213d55', lines: ['用符号表示','机器动作的方法'],
        original: ['On a Method of Expressing by Signs','the Action of Machinery'], caption: '八日钟的机械记号',
        enLines: ['On a Method of','Expressing by Signs','the Action of Machinery'], enSource: ['Philosophical Transactions','of the Royal Society, vol. 116'], enCaption: 'The Eight-Day Clock in Signs' },
    lardner: { color: '#5d4128', original: ['Babbage’s Calculating Engine'], caption: '差分机的数字盘',
        enLines: ['Babbage’s','Calculating Engine'], enSource: ['Edinburgh Review, vol. 59, no. 120'], enCaption: 'Dials of the Difference Engine' },
    'analytical-engine': { color: '#433955', original: ['Sketch of the Analytical Engine'], caption: '数柱与穿孔卡',
        enLines: ['Sketch of the','Analytical Engine'], enSource: ['Scientific Memoirs, vol. 3','London: R. and J. E. Taylor, 1843'], enCaption: 'Figure Columns & Punched Cards' },
    boole: { color: '#174947', original: ['The Mathematical Analysis of Logic'], caption: '论域与选择符号',
        enLines: ['The Mathematical','Analysis of Logic'], enSource: ['Cambridge: Macmillan, Barclay,','& Macmillan, 1847'], enCaption: 'Universe & Elective Symbols' },
    smee: { color: '#5e3431', sub: '附关系机与差异机说明', original: ['The Process of Thought','Adapted to Words and Language'], caption: '关系机的二分排列',
        enLines: ['The Process of Thought','Adapted to Words','and Language'], enSource: ['London: Longman, Brown, Green,','and Longmans, 1851'], enCaption: 'The Relational Machine' },
    babbage: { color: '#2e3f37', lines: ['一个哲学家的','生涯片段'],
        original: ['Passages from the Life','of a Philosopher'], caption: '差分机的传动轮系',
        enLines: ['Passages from the Life','of a Philosopher'], enSource: ['London: Longman, Green, Longman,','Roberts, & Green, 1864'], enCaption: 'Wheels of the Difference Engine' },
    harley: { color: '#4e303d', sub: '一架做逻辑运算的仪器', original: ['The Stanhope Demonstrator'], caption: '灰片与红片',
        enLines: ['The Stanhope','Demonstrator'], enSource: ['Mind, vol. 4, no. 14'], enCaption: 'Grey Card & Red Card' },
    venn: { color: '#153e42', lines: ['论命题与推理的','图解和机械表示'],
        original: ['On the Diagrammatic and Mechanical','Representation of Propositions','and Reasonings'], caption: '五个词项的三十二格',
        enLines: ['On the Diagrammatic and','Mechanical Representation of','Propositions and Reasonings'], enSource: ['Philosophical Magazine,','5th series, vol. 10'], enCaption: 'Thirty-Two Cells for Five Terms' },
    'henry-babbage': { color: '#25374d', sub: '附一八七八年委员会报告',
        original: ['The Analytical Engine','with the Committee’s Report of 1878'], caption: '双凸轮与链节',
        enLines: ['The Analytical Engine'], enSource: ['with the Committee’s Report of 1878'], enCaption: 'Double Cam & Links' },
    'torres-quevedo': { color: '#622f26', sub: '自动学的定义及其应用的理论范围',
        original: ['Ensayos sobre Automática','Su definición. Extensión teórica','de sus aplicaciones'], caption: '滚筒的十六拍',
        enCaption: 'Sixteen Beats of the Drum' },
    wheatstone: { color: '#253974', year: '1838 · 1852', original: ['Contributions to the Physiology','of Vision'], caption: '立体镜与双眼视差',
        enLines: ['Contributions to the','Physiology of Vision'], enSource: ['Philosophical Transactions','of the Royal Society'], enCaption: 'Stereoscope & Disparity' },
    jevons: { color: '#4b3522', lines: ['论逻辑推理的','机械实现'],
        original: ['On the Mechanical Performance','of Logical Inference'], caption: '逻辑琴的窗口与键盘',
        enLines: ['On the Mechanical','Performance of','Logical Inference'], enSource: ['Philosophical Transactions','of the Royal Society, vol. 160'], enCaption: 'The Logical Piano' },
    'marquand-peirce': { color: '#2b3e2f', lines: ['一种新逻辑机','与逻辑机器'], year: '1885 · 1887',
        original: ['A New Logical Machine','Logical Machines'], caption: '十六根指针与十个键',
        enLines: ['A New Logical Machine','Logical Machines'], enSource: ['Proceedings of the American Academy','American Journal of Psychology'], enCaption: 'Sixteen Pointers, Ten Keys' },
    hollerith: { color: '#263c4a', sub: '一八九〇年人口普查的机器', original: ['An Electric Tabulating System'], caption: '穿孔卡与计数器',
        enLines: ['An Electric','Tabulating System'], enSource: ['The School of Mines Quarterly,','Columbia College, vol. 10'], enCaption: 'Punched Card & Counters' },
    ludgate: { color: '#3f2f4a', lines: ['论一种拟议中的','分析机'], original: ['On a Proposed Analytical Machine'], caption: '梭子与字杆',
        enLines: ['On a Proposed','Analytical Machine'], enSource: ['Scientific Proceedings of the','Royal Dublin Society, vol. 12'], enCaption: 'Shuttle & Type' },
    leibniz: { color: '#5f2c2a', sub: '附算术机器简述', original: ['Explication de l’arithmétique binaire','Machina arithmetica'], caption: '八卦与二进制',
        enCaption: 'Trigrams & Binary' },
    'mental-labour': { color: '#234541', sub: '附致戴维爵士的信', original: ['On the Division of Mental Labour','A Letter to Sir Humphry Davy'], caption: '普罗尼的三组人',
        enLines: ['The Division of','Mental Labour'], enSource: ['with the Letter to','Sir Humphry Davy, 1822'], enCaption: 'Prony’s Three Sections' },
    bridgewater: { color: '#1f4050', lines: ['第九篇','布里奇沃特论文'], original: ['The Ninth Bridgewater Treatise','A Fragment'], caption: '水面的波纹',
        enLines: ['The Ninth','Bridgewater Treatise'], enSource: ['A Fragment','London: John Murray, 1837'], enCaption: 'Ripples on the Water' },
    kempe: { color: '#4c3a26', sub: '一次关于连杆的演讲', original: ['How to Draw a Straight Line'], caption: '波塞利耶连杆',
        enLines: ['How to Draw','a Straight Line'], enSource: ['A Lecture on Linkages','London: Macmillan and Co., 1877'], enCaption: 'Peaucellier’s Linkage' },
    carroll: { color: '#512b45', lines: ['乌龟对阿基里斯','说了什么'], year: '1895 · 1896', original: ['What the Tortoise Said to Achilles','Symbolic Logic'], caption: '三字图与红灰子',
        enLines: ['What the Tortoise','Said to Achilles'], enSource: ['with Selections from','Symbolic Logic'], enCaption: 'Diagram & Counters' },
    brewster: { color: '#1c4b5c', sub: '历史、理论与构造', original: ['The Stereoscope'], caption: '透镜立体镜与双眼图',
        enLines: ['The Stereoscope'], enSource: ['Its History, Theory, and Construction','London: John Murray, 1856'], enCaption: 'Lenticular Stereoscope' },
    'helmholtz-vision': { color: '#2b2f66', original: ['Die neueren Fortschritte','in der Theorie des Sehens'], caption: '眼睛与视网膜',
        enLines: ['The Recent Progress of','the Theory of Vision'], enSource: ['Popular Lectures on Scientific','Subjects, London, 1873'], enCaption: 'Eye & Retina' },
    marey: { color: '#1d3a44', original: ['Le Mouvement'], caption: '连续照片与步态谱',
        enSource: ['London: William Heinemann, 1895'], enCaption: 'Serial Photographs & Gaits' },
    plateau: { color: '#3b2a5e', sub: '附偶生颜色理论', original: ['Sur un nouveau genre','d’illusions d’optique'], caption: '诡盘上的舞者',
        enLines: ['A New Kind of','Optical Illusion'], enCaption: 'The Dancer on the Disc' },
    kruppa: { color: '#2b3b50', lines: ['从两幅已知内参的','透视图测定三维物体'], original: ['Zur Ermittlung eines Objektes','aus zwei Perspektiven','mit innerer Orientierung'], caption: '两张照片与核线',
        enLines: ['Determining an Object','from Two Perspectives with','Known Inner Orientation'], enCaption: 'Two Photographs & Epipolar Lines' },
    lambert: { color: '#5b431c', sub: '附布格论光的渐弱', original: ['Photometria sive de mensura','et gradibus luminis'], caption: '漫反射的余弦',
        enLines: ['Photometria:','On Measuring Light'], enCaption: 'The Cosine of Diffuse Reflection' },
    panum: {
        color: '#4a2743',
        original: ['Physiologische Untersuchungen','über das Sehen mit zwei Augen'],
        caption: '融合区与两对竖线',
        enLines: ['Physiological Investigations','on Seeing with Two Eyes'],
        enCaption: 'Fusional Area & Line Pairs'
    },
    'hering-kries': { color: '#1f4837', sub: '附冯·克里斯色适应论文', original: ['Zur Lehre vom Lichtsinne','Chromatische Adaptation'], caption: '对立的四种颜色',
        enLines: ['On the Theory of','the Light Sense'], enCaption: 'Four Opponent Colours' }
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

const foil = '#ebcf92', cream = '#fff4dc';
const words = (x, y, s, n, c = cream, attrs = '') => text(x, y, s, n, c, 'text-anchor="start" ' + attrs);

function studyCover(isEn, {color, line, rule, badge, caption, margin, drawing, offset, title, foreign, label,
    optics = false, captionY = 218, size = isEn ? 20 : 22, spacing = isEn ? 1 : 2,
    eyebrow = isEn ? 'Beyond the Text' : '译本之外', eyebrowRuleX = isEn ? 392 : 297}) {
    const edge = 'M-223 -260H223L244 -239V239L223 260H-223L-244 239V-239Z';
    const plate = group(950, 360,
        group(3, 6, path(edge, 'none', 0, '#0003')) + path(edge, foil, 2, 'url(#stock)')
        + path('M-219 -251H219L235 -235V235L219 251H-219L-235 235V-235Z', line, 1.5)
        + repeat(4, i => {
            const x = i % 2 ? 218 : -218, y = i < 2 ? -234 : 234;
            return circle(x, y, 4, 'none', rule, 1.4) + circle(x, y, 1.4, line, 'none');
        })
        + group(0, offset, drawing)
        + (margin < 175 ? path(`M-190 211H-${margin}M${margin} 211H190`, rule, 1.6) : '')
        + text(1, captionY, caption, size, line, `letter-spacing="${spacing}" font-weight="600"`));
    const top = isEn
        ? group(116, 119, badge)
            + words(156, 129, eyebrow, 24, foil, 'letter-spacing="1.4" font-weight="600"')
            + path(`M${eyebrowRuleX} 119H552`, foil, 1.35)
            + text(662, 130, date.slice(0, 4), 35, foil, 'text-anchor="end" letter-spacing="3"')
        : group(116, 119, badge)
            + words(156, 129, eyebrow, 28, foil, 'letter-spacing="4" font-weight="600"')
            + path(`M${eyebrowRuleX} 119H521`, foil, 1.35)
            + text(662, 130, date.slice(0, 4), 35, foil, 'text-anchor="end" letter-spacing="3"');
    const ruleMid = path('M96 525H168M188 525H260', foil, 1.6) + path('M172 525l6 -6l6 6l-6 6Z', 'none', 0, foil);
    const credits = words(94, 588, isEn ? profile.en.name : profile.zh.name, isEn ? 32 : 35);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-label="${label}" font-family="${fonts}" text-anchor="middle" stroke-linejoin="round" stroke-linecap="round">
<title>${label}</title>
${materials({ color }, optics)}
${frame(color, foil)}
<g id="type">${top}${title}${foreign}${ruleMid}${credits}</g>
<g id="plate">${plate}</g>
</svg>\n`;
    assert(!/undefined|NaN/.test(svg), label);
    return svg;
}

function renderNotesCoverBase(isEn) {
    const color = '#283b36';
    const line = '#96713a', rule = '#b49964', accent = '#a64438';
    const caption = isEn ? 'Collation & Recalculation' : '底本比勘与复算';
    const margin = isEn ? Math.min(182, Math.round(caption.length * 5.6) + 16) : caption.length * 13 + 17;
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
    const badge = path('M-20 -16C-10 -22 0 -18 0 -12C0 -18 10 -22 20 -16V14C10 8 0 12 0 18C0 12 -10 8 -20 14Z', foil, 2.2) + path('M0 -12V18', foil, 1.8);
    const title = isEn
        ? words(90, 266, 'Textual Notes', 74, cream, 'font-weight="bold" letter-spacing=".5"')
            + words(94, 332, 'Primary-Edition Collation & Recalculation', 26, cream, 'font-weight="600" letter-spacing=".4"')
        : words(90, 266, '译丛校勘记', 94, cream, 'font-weight="bold" letter-spacing=".8"')
            + words(94, 342, '原典异文考辨与数值复算', 42, cream, 'font-weight="600" letter-spacing="1"');
    const foreign = isEn
        ? words(95, 424, 'On Public-Domain Classics', 31, foil, 'font-style="italic"')
            + words(95, 464, 'of Vision, Optics & Computing', 31, foil, 'font-style="italic"')
        : words(95, 424, 'Textual & Technical Notes', 34, foil, 'font-style="italic"')
            + words(95, 464, 'on Classics of Science & Computing', 31, foil, 'font-style="italic"');
    const label = isEn
        ? escape('Textual Notes cover, Primary-Edition Collation and Recalculation')
        : escape('《译丛校勘记》封面，原典异文考辨与数值复算');
    return studyCover(isEn, {color, line, rule, badge, caption, margin, drawing, offset: -21, title, foreign, label,
        captionY: isEn ? 218 : 219, size: isEn ? 20 : 23, spacing: isEn ? 1 : 3});
}

export const renderNotesCover = () => renderNotesCoverBase(false);
export const renderNotesCoverEn = () => renderNotesCoverBase(true);

function renderMathCoverBase(isEn) {
    const color = '#1f3047';
    const line = '#4b6c92', rule = '#7c96b4', accent = '#b54a3a';
    const caption = isEn ? 'Proofs · Lean 4 · Python' : '证明 · 形式化 · 算法';
    const margin = Math.min(182, Math.round(caption.length * (isEn ? 5.8 : 11.5)) + 18);
    const drawing =
        path('M-164 12H164M0 -146V138', rule, 1.1)
        + path('M-142 104C-106 -18 -58 -110 0 -110C58 -110 106 -18 142 104', accent, 2.5, 'none')
        + path('M-136 44C-90 -64 -48 -110 0 -110C48 -110 90 -64 136 44', line, 2.5, 'none')
        + path('M-112 -110H112', accent, 1.5)
        + circle(-64, 52, 48, 'none', rule, 1.5)
        + path('M-112 52L48 6L108 52L48 98Z', line, 2.1, 'none')
        + path('M48 6L-16 52L48 98', line, 2.1, 'none')
        + [[-112, 52], [-16, 52], [48, 6], [48, 98]].map(([x, y]) =>
            circle(x, y, 4.5, '#fffdf6', line, 1.9)).join('')
        + circle(0, -110, 6.2, accent, '#fffdf6', 2)
        + circle(108, 52, 5.5, accent, '#fffdf6', 1.8)
        + rect(-164, 118, 18, 18, accent, 'none')
        + text(-134, 134, 'Q.E.D.', 17, line, 'text-anchor="start" letter-spacing="2" font-weight="600"');
    const badge = rect(-16, -16, 32, 32, 'none', foil, 2.2) + path('M-9 2L-3 8L9 -7', foil, 2.4);
    const title = isEn
        ? words(90, 264, 'Math & Proofs', 68, cream, 'font-weight="bold" letter-spacing=".5"')
            + words(94, 336, 'Proofs, Formalizations & Algorithms', 28, cream, 'font-weight="600" letter-spacing=".4"')
        : words(90, 266, '数理笔记', 96, cream, 'font-weight="bold" letter-spacing="1"')
            + words(94, 342, '数学推导、形式化证明与算法', 36, cream, 'font-weight="600" letter-spacing="1"');
    const foreign = isEn
        ? words(95, 418, 'Geometry, Machine-Checked Proofs', 30, foil, 'font-style="italic"')
            + words(95, 458, '& Exact Symbolic Computations', 30, foil, 'font-style="italic"')
        : words(95, 424, 'Math, Proofs & Algorithms', 32, foil, 'font-style="italic"')
            + words(95, 464, 'Lean 4 Formalizations & Exact Computations', 28, foil, 'font-style="italic"');
    const label = escape(isEn ? 'Math and Proofs cover, Proofs, Lean 4 and Python' : '《数理笔记》封面，数学推导、形式化证明与算法');
    return studyCover(isEn, {color, line, rule, badge, caption, margin, drawing, offset: -14, optics: true, title, foreign, label,
        eyebrow: isEn ? 'Blog' : '博客', eyebrowRuleX: isEn ? 236 : 244});
}

export const renderMathCover = () => renderMathCoverBase(false);
export const renderMathCoverEn = () => renderMathCoverBase(true);

export function renderCoverEn(id) {
    const book = byId.get(id), edition = editions[id];
    assert(book && edition && plates[id], 'No cover design for ' + id);
    const thread = threads.find(t => t.id === book.thread).en.title;
    const optics = book.thread === 'seeing-the-world';
    const foil = optics ? '#c2e4fb' : '#ebcf92', cream = optics ? '#f5faff' : '#fff4dc';
    const caption = edition.enCaption;
    const lines = edition.enLines || [book.en.title];
    const year = edition.year || String(book.originalYear);
    const wide = optics && edition.year; // the longer thread name leaves no room for two years in full size
    const badge = optics
        ? path('M-26 0Q0 -32 26 0Q0 32 -26 0Z', foil, 2.8) + circle(0, 0, 11, 'none', foil, 2.4) + circle(0, 0, 6, foil, 'none')
        : gear(0, 0, 22, 12, foil, edition.color, true);
    const align = 'text-anchor="start"';
    const words = (x, y, s, n, c = cream, attrs = '') => text(x, y, s, n, c, align + ' ' + attrs);
    const top = group(116, 119, badge)
        + words(156, 129, thread, 23, foil, 'letter-spacing="1.2" font-weight="600"')
        + (wide ? '' : path(`M${Math.min(515, 166 + thread.length * 14.5)} 119H${edition.year ? 440 : 552}`, foil, 1.35))
        + text(662, wide ? 128 : 130, year, wide ? 25 : 35, foil, 'text-anchor="end" letter-spacing="3"');
    const titleSize = Math.min(46, Math.floor(1080 / Math.max(...lines.map(s => s.length))));
    const title = lines.map((s, i) => words(92, lines.length === 3 ? 220 + i * 60 : lines.length === 2 ? 250 + i * 62 : 292, s, titleSize, cream,
        'font-weight="bold" letter-spacing=".3"')).join('');
    // A reprint already carries its original title, so the line below names where it first appeared.
    const reprint = book.enEdition === 'original', source = reprint ? edition.enSource : edition.original;
    const y = source.length === 3 ? 404 : source.length === 2 ? 415 : 430;
    const foreign = source.map((s, i) => words(95, y + i * 38, s, s.length >= 34 ? 29 : 31, foil, 'font-style="italic"')).join('');
    // An earlier translator goes in the small line under the author, and long names are set smaller.
    const [, authorLine, , earlier] = book.en.author.split(' · ')[0].match(/^(.*?)(, (translated .*))?$/);
    const credit = earlier ? `${earlier[0].toUpperCase()}${earlier.slice(1)} · Edited by ${profile.en.name}`
        : `${reprint ? 'Edited and annotated' : 'Translated'} by ${profile.en.name}`;
    const fit = (s, n) => Math.min(n, Math.floor(1200 / s.length));
    const rule = path('M96 525H168M188 525H260', foil, 1.6) + path('M172 525l6 -6l6 6l-6 6Z', 'none', 0, foil);
    const typeGroup = top + title + foreign + rule + words(94, 579, authorLine, fit(authorLine, 30)) + words(94, 622, credit, fit(credit, 26), foil);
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

export const studyCovers = {
    notes: [renderNotesCover, renderNotesCoverEn],
    math: [renderMathCover, renderMathCoverEn]
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const save = (path, svg) => {
        const file = new URL('../static' + path, import.meta.url);
        mkdirSync(new URL('.', file), {recursive:true});
        writeFileSync(file, svg);
    };
    for (const book of books) {
        save(book.cover, renderCover(book.id));
        if (book.enCover) save(book.enCover, renderCoverEn(book.id));
    }
    for (const [id, [zh, en]] of Object.entries(studyCovers)) {
        save(`/imgs/translation/${id}/cover.svg`, zh());
        save(`/imgs/translation/${id}/cover-en.svg`, en());
    }
}
