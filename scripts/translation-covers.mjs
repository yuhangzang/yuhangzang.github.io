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
    panum: { color: '#4a2743', original: ['Physiologische Untersuchungen','über das Sehen mit zwei Augen'], caption: '融合区与两对竖线' },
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
    const translator = credits.pop().replace('（AI 辅助）','');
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

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
    const files=books.map(book=>[book.id,renderCover(book.id)]);
    for(const [id,svg] of files) {
        const dir=new URL('../static/imgs/translation/'+id+'/',import.meta.url);
        mkdirSync(dir,{recursive:true});
        writeFileSync(new URL('cover.svg',dir),svg);
    }
    console.log(`Wrote ${files.length} book covers.`);
}
