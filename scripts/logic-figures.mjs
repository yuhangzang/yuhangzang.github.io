// Draw the plates in Harley (1879), Venn (1880), H. Babbage (1888) and Torres (1914).
// Run node scripts/logic-figures.mjs to regenerate the committed SVGs.
import { mkdirSync, writeFileSync } from 'node:fs';
import { renderCover } from './translation-covers.mjs';
import { five, hole, label5, schedule } from './logic-data.mjs';
import assert from 'node:assert/strict';

const ink = '#302e28', paper = '#fbf8ef', brass = '#b59054', pale = '#f1ddaf', red = '#a63426', teal = '#1b6671', grey = '#8c9d9b';
const series = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
const group = (x,y,k,body,angle=0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${k})">${body}</g>`;
const text = (x,y,s,size=16,color=ink,attr='') => `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" ${attr}>${s}</text>`;
const path = (d,stroke=ink,w=1.5,fill='none',attr='') => `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" ${attr}/>`;
const rect = (x,y,w,h,fill='none',stroke=ink,sw=1.5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const circle = (x,y,r,fill='none',stroke=ink,w=1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const dot = (x,y,r=3,col=red) => circle(x,y,r,col,'none');
const dash = 'stroke-dasharray="4 4"';
const grid = (x,y,cols,rows,d,dy=d,c=brass) => group(x,y,1,series(cols+1,i=>path('M'+i*d+' 0v'+rows*dy,c,.75))+series(rows+1,i=>path('M0 '+i*dy+'h'+cols*d,c,.75)));
const hatch = '<defs><pattern id="shade" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-15)"><rect width="5" height="5" fill="#bfd6d2"/><path d="M0 2H5" stroke="#256467" stroke-width="1.45"/></pattern></defs>';
function volume(id) {
    const dir = new URL('../static/imgs/translation/'+id+'/',import.meta.url);
    mkdirSync(dir, {recursive:true});
    writeFileSync(new URL('cover.svg',dir), renderCover(id));
    return (name,w,h,title,body) => {
        assert(!/NaN|undefined/.test(body),name);
        writeFileSync(new URL(name+'.svg',dir),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}" font-family="Georgia,Songti SC,Noto Serif CJK SC,serif" stroke-linejoin="round" stroke-linecap="round">
${rect(0,0,w,h,paper,'none')}${hatch}${body}
</svg>\n`);
    };
}


function harley() {
    const save=volume('harley');
    const scale=(x,y,d,vertical=false)=>series(11,i=>text(x+(vertical?0:d*i),y+(vertical?d*i:0),i,13));
    const face=(a,b)=>rect(-132,-132,264,264,pale)
        +(b<10?rect(112,101,200-b*20,31,pale)+rect(110,102,201-b*20,5,ink):'')+rect(-106,-106,212,212,ink)
        +rect(-100,-100,200,200,paper)+rect(-100,-100,a*20,200,grey,'none')+rect(100-b*20,-100,b*20,200,'#da826b','none')
        +rect(100-b*20,-100,20*(a+b-10),200,'#882d24','none')
        +scale(-100,-114,20)+scale(-119,-95,20,true)+scale(100-b*20,122,20)
        +series(11,i=>dot(-100+i*20,-103,1.5,paper)+dot(-103,-100+i*20,1.5,paper)+dot(100-b*20+i*20,103,1.5,paper))
        +[-119,119].map(x=>circle(x,-119,4,paper)+circle(x,119,4,paper)).join('');
    save('face',420,384,'斯坦诺普演示器正面',text(210,30,'D E M O N S T R A T O R',18)+group(210,188,1.04,face(10,10))+text(210,361,'CHEVENING   ·   KENT',14));
    save('cards',726,277,'灰片、全窗和红片',series(3,i=>group(29+239*i,54,1,
        rect(0,0,190,190,[grey,paper,'#e4a38e'][i])+grid(0,0,10,10,19,19,ink)
        +text(95,-27,['I','II','III'][i],18)+rect(54,77,82,35,paper,'none')
        +text(95,101,['灰片','全窗','红片'][i],21)
        +(i===1?scale(0,-6,19)+scale(-13,5,19,true):i===2?series(9,j=>path('M'+(19*j+15)+' 190l4 -8 4 8',ink,1,paper))+scale(0,207,19):''))));
}

const ellipse = ([x,y,rx,ry,r],stroke=ink,w=1.45,fill='none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" stroke="${stroke}" stroke-width="${w}" fill="${fill}"/>`;
const two=[[-30,0,54,54,0],[30,0,54,54,0]];
const three=[[0,-28,52,52,0],[-33,25,52,52,0],[33,25,52,52,0]];
const four=[[-37,17,90,48,52],[-6,-18,91,44,50],[6,-18,91,44,-50],[37,17,90,48,-52]];
const outline=(es,color=ink,width=1.45)=>es.map(e=>ellipse(e,color,width)).join('');
const letters=(coords,labels,color=ink)=>coords.map(([x,y],i)=>text(x,y,labels[i],16,color)).join('');
const label4=[[-114,-42],[-58,-99],[58,-99],[114,-42]];
const member=([cx,cy,w,h,a],x,y)=>{
    const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);
    return (((x-cx)*c+(y-cy)*s)/w)**2+(((y-cy)*c-(x-cx)*s)/h)**2<1;
};
// Check all 2^n alternatives, including the unbounded region and the hole in Z.
function checkRegions(es) {
    const found=new Set();
    for(let x=-140;x<140;x++) for(let y=-140;y<140;y++) {
        const bits=es.map((e,i)=>member(e,x,y)&&!(es===five&&i===2&&member(hole,x,y)));
        found.add(bits.map(Number).join(''));
    }
    assert.equal(found.size,2**es.length);
}
function venn(){
    const save=volume('venn');
    [two,three,four,five].forEach(checkRegions);
    assert.deepEqual(four.map(e=>member(e,-27,-10)),[true,true,true,false]);
    function pair(mode,b='Y') {
        if(mode===0) return circle(0,0,55)+circle(-15,0,28)+text(-15,5,'X')+text(33,5,b);
        if(mode===1) return circle(0,0,55)+text(0,5,'X, '+b);
        if(mode===2) return circle(0,0,55)+circle(15,0,28)+text(-33,5,'X')+text(15,5,b);
        if(mode===3) return outline(two)+text(-53,5,'X')+text(53,5,b);
        return circle(-48,0,38)+circle(48,0,38)+text(-48,5,'X')+text(48,5,b);
    }
    save('euler',460,160,'内含与相离',group(115,80,1,pair(0))+group(330,80,1,pair(4)));
    save('alternatives',636,340,'两种和三种可能',group(210,89,1,pair(0))+group(426,89,1,pair(1))+path('M36 170H600',brass,.8)+series(3,i=>group(108+210*i,254,1,pair(i+2,'Z'))));
    // Each literal in a denial is a mask. Uppercase means inside, lowercase outside.
    const panel=(es,denials=[],id='p')=>{
        const defs=es.map((e,i)=>['XYZW'[i],'xyzw'[i]].map((ch,j)=>
            '<mask maskUnits="userSpaceOnUse" x="-160" y="-160" width="320" height="320" id="'+id+ch+'">'+rect(-160,-160,320,320,j?'white':'black','none')+ellipse(e,'none',0,j?'black':'white')+'</mask>').join('')).join('');
        const shadow=denials.map(rule=>[...rule].reduce((body,ch)=>'<g mask="url(#'+id+ch+')">'+body+'</g>',rect(-150,-150,300,300,'url(#shade)','none'))).join('');
        const coords=es===four?label4:es===three?[[0,-88],[-94,61],[94,61]]:[[-50,-61],[50,-61]];
        return '<defs>'+defs+'</defs>'+shadow+outline(es)+letters(coords,'XYZW');
    };
    save('frames',550,245,'两项与三项',group(140,133,1.18,panel(two,[],'a'))+group(408,133,1.18,panel(three,[],'b')));
    save('four',402,350,'四项十六格',group(201,185,1.53,panel(four)+text(-27,-3,'∗',21,red)));
    save('five',420,420,'五项三十二格',group(210,210,1.55,outline(five)+ellipse(hole,red)+letters(label5,'XYZWV')));
    const curve=path('M-75 23C-75 -44 -20 -97 53 -93C131 -89 146 30 72 -3C32 -28 -5 -11 1 40C10 104 -75 101 -75 23Z');
    const next=path('M-89 16C-87 -52 -43 -110 40 -111C113 -112 161 -48 132 0C106 42 75 18 52 5C24 -8 14 17 17 41C20 73 -12 68 -18 43C-29 0 3 -48 56 -35C81 -30 104 -11 104 -39C101 -81 5 -94 -32 -49C-69 -8 -46 39 -72 41C-84 41 -89 29 -89 16Z',red,1.7,'none',dash);
    const base=[[0,-45,84,84,0],[-41,27,84,84,0],[41,27,84,84,0]];
    save('recursive',600,300,'第四、第五条轮廓',series(2,i=>group(149+i*295,162,0.97,outline(base)+curve+(i?next:''))));
    save('include',526,215,'全称包含与同延',group(134,123,1.28,panel(two,['Xy'],'a'))+group(392,123,1.28,panel(two,['Xy','xY'],'b')));
    save('either',747,265,'三个逐次增加的否定',series(3,i=>group(125+248*i,141,1.16,panel(three,['Xyz','xY','xZ','XYZ'].slice(0,[1,3,4][i]),'abc'[i]))));
    save('syllogism',555,254,'三段论的两种图解',group(101,130,1.1,pair(0)+circle(108,0,33)+text(108,5,'Z'))+group(410,137,1.16,panel(three,['YZ','Xy'])));
    save('after',320,251,'事后画出的相包相斥图',group(160,125,1.08,outline([[-47,0],[47,0],[0,27],[0,-27]].map(([x,y])=>[x,y,42,42,0]))+letters([[-101,6],[101,6],[0,92],[0,-79]],'XYZW')));
    for(const [name,title,rules] of [['no-xy','X 与 Y 互斥',['XYz','XYZw','WXYZ']],['cycle','四句选言命题',['Xyz','Yzw','Zwx','Wxy']],['no-y','Y 的八种情形均已排除',['YXZ','Yxz','WYXz','WYxZ','XYwz','YZxw']]]) {
        save(name,440,391,title,group(220,206,1.72,panel(four,rules)));
    }
    // Page 15 prints a bar over the first X of premise 3. It leaves exactly one
    // part of Y unshaded. Removing that bar rules out the last survivor.
    const first=['YXZ','Yxz'], second=['WYXz','WYxZ'];
    const literal=[...first,...second,'xYwz','YZxw'];
    const corrected=[...first,...second,'XYwz','YZxw'];
    const permitted=rules=>Array.from({length:16},(_,i)=>i).filter(i=>
        !rules.some(rule=>[...rule].every(c=>!!(i & (1 << 'XYZW'.indexOf(c.toUpperCase()))) === (c===c.toUpperCase()))));
    assert.deepEqual(permitted(literal).filter(i=>i&2),[3]);
    assert.deepEqual(permitted(corrected).filter(i=>i&2),[]);
    for (const [i,rules] of [[], first, first.concat(second), literal].entries()) {
        save('test-'+i,440,391,'检查第十五页的第三个前提',group(220,206,1.72,
            panel(four,rules)+(i===3?text(-54,-33,'∗',19,red):'')));
    }
    const machine=section=>{
        let body=rect(-126,-130,252,260,pale)+rect(-119,-123,238,246,paper);
        // One retaining pin per region. Points are in the front view before rotation.
        const tips=[[-45,30],[-72,7],[-27,-10],[-54,-38],[-40,-71],[0,-95],[0,-45],[40,-71],
            [54,-38],[27,-10],[72,7],[45,30],[18,44],[0,19],[0,70],[-18,44]];
        assert.equal(new Set(tips.map(([x,y])=>four.map(e=>+member(e,x,y)).join(''))).size,16);
        for(let s=0;s<4;s++){
            let arms=rect(-55,-159,110,29,pale);
            for(let j=0;j<4;j++){
                const x=-39+26*j;
                arms+=rect(x-6,-150,12,8,paper)+path('M'+x+' -142V-130');
                if(section){
                    const [u,v]=tips[s*4+j];
                    const [a,b]=[[-v,u],[u,v],[v,-u],[-u,-v]][s];
                    arms+=path('M'+x+' -130L'+(a*.94)+' '+(b*.94),teal,1.3)+dot(a*.94,b*.94,2.1,teal);
                }
            }
            body+=group(0,0,1,arms,[270,0,90,180][s]);
        }
        return body+path('M-55 -78V-105H55V-78')+group(0,0,.94,outline(four)+letters([[-108,-51],[-85,-84],[85,-84],[108,-51]],'WZYX'));
    };
    save('machine',760,410,'逻辑图机的顶面及水平剖面',series(2,i=>group(194+372*i,219,1.05,machine(i)+text(0,-174,i?'II':'I',19))));
}
harley();
venn();

function henry(){
    const save=volume('henry-babbage');
    const wheel=(n,r,hole,angle=0,stroke=ink,fill=paper)=>circle(0,0,r,fill,stroke)
        +circle(0,0,r-4,'none',stroke,1)+circle(0,0,hole,'none',stroke)
        +series(n,i=>group(0,0,1,path('M-4 -'+r+'l4 -32 4 32',stroke,1.25,fill),angle+360*i/n));
    save('driver',454,243,'图一　间歇轮系',group(99,123,1,wheel(1,64,14,71)+text(0,-27,'A',22))
        +group(280,123,1,wheel(10,64,14,18)+text(0,-27,'B',22)));
    let ribs=rect(28,19,667,240);
    for(let i=0;i<10;i++){
        const x=64+43*i, y=219-i*20;
        ribs+=rect(x,y,4,249-y,pale)+path('M47 '+y+'H'+x,grey,1,'none',dash)+text(38,y+5,10-i,12)
            +text(x-8,y-3,'ABCDEFGHIK'[i],13)+text(x+10,250,'abcdefghik'[i],14);
    }
    ribs+=rect(571,10,13,260,pale)+rect(526,129,105,18,paper)+series(7,i=>path('M'+(532+15*i)+' 130v16',ink,.8))
        +path('M571 113H660V164H571V151H640V125H571Z',ink,1.4,'url(#shade)')+rect(660,135,17,7,pale)
        +text(678,159,'P')+text(552,144,'N',14)+text(578,36,'M',13)+text(578,251,'m',13)
        +text(14,31,'Z')+text(709,257,'O');
    save('ribs',723,280,'图二　托马算术器的原理',ribs);
    const racks=rect(45,38,602,8,pale)+text(45,29,'P')+text(647,29,'Q')+text(33,160,'x')+text(660,160,'z')
        +path('M45 156H647',ink,3)+path('M45 242H647',teal,1.2,'none',dash)+text(33,247,'p')+text(660,247,'q')
        +[3,1,4,2,3,6].map((n,i)=>group(122+i*90,156-12*n,1,rect(-7,0,14,180,paper)+series(14,j=>path('M-7 '+(12+j*12)+'h14',ink,1))
        +rect(-6,1,12,n*12-2,pale,'none')+series(n-1,j=>path('M-7 '+(12+j*12)+'h14',brass,1))
        +text(0,-10,'ABCDEF'[i],17)+text(0,201,'abcdef'[i],17))).join('');
    save('racks',692,360,'图三　归零杆和六根齿条',racks);
    const cams=path('M-80 0A80 80 0 0 1 62 -51Q92 -13 78 25Q52 118 0 88Q-80 74 -80 0Z',ink,1.7,'url(#shade)')
        +path('M-80 0C-78 -72 -14 -95 35 -73C87 -52 100 20 58 56C19 90 -39 86 -70 40Z',ink,1.7,paper)
        +path('M-80 0L-49 -63M0 79L50 56',grey,1.3,'none',dash)+circle(0,0,15,'url(#shade)')+text(28,6,'N')
        +path('M68 -74L124 -18L126 -171H148V-7L77 75L62 59L114 0L52 -57Z',ink,1.5,pale)
        +circle(64,-66,12,paper)+circle(64,-66,6)+circle(65,63,11,paper)+circle(65,63,6)
        +circle(136,0,23,paper)+circle(136,0,13,'url(#shade)')+text(172,6,'P')+text(157,-58,'J')+text(102,55,'H')
        +rect(-189,-181,334,39,paper)+path('M-183 -178H-160V-160H-21V-178H135',ink,1.4)
        +circle(135,-161,7,pale)+rect(-195,-181,6,39,'url(#shade)')+text(-211,-153,'ℬ')+text(26,-152,'E')
        +rect(-150,-181,118,18,pale)+text(-122,-167,'C',14)+rect(-139,-284,128,9,paper)+text(6,-275,'T')
        +rect(-90,-277,30,100,paper)+rect(-98,-184,46,21,pale)+text(-72,-239,'F')
        +rect(-94,-223,37,14,'url(#shade)')+text(-147,-36,'B')+text(-61,103,'D');
    const end=path('M0 0L25 110L46 105L17 -4Z',ink,1.4,pale)+circle(8,0,14,'url(#shade)')+rect(-64,48,84,10,paper)
        +circle(20,53,8,pale)+rect(27,93,11,11,paper)+text(34,5,'T')+text(33,32,'F')+text(56,108,'C')
        +rect(-6,99,9,30,'url(#shade)')+rect(3,99,11,30,paper)+text(-22,119,'ℬ')+text(24,128,'E');
    const camEnd=rect(-51,-10,102,20,paper)+rect(-16,-69,10,138,'url(#shade)')+rect(11,-69,10,153,'url(#shade)')
        +text(-35,-37,'B')+text(34,-37,'D')+text(-64,5,'N');
    save('cam',734,483,'双凸轮及可接合的链节',group(347,321,1.02,cams)
        +group(623,48,1,end)+group(95,324,1,camEnd)
        +text(620,211,'链节端视图')+text(98,448,'凸轮端视图')+text(382,448,'双凸轮和链节正视图'));
}
henry();

function torres(){
    const save=volume('torres-quevedo');
    const wire=(d,w=1.25,color=red)=>path(d,color,w);
    const coil=(x,y)=>group(x,y,1,rect(-6,-14,12,28,pale)+series(7,i=>wire('M-9 '+(-10+3*i)+'l18 2',2)));
    const contact=(x,y)=>dot(x,y,4);
    const battery=(x,y)=>group(x,y,1,series(3,i=>path('M'+i*10+' -9v18m5 -14v10',ink,1.8)));
    const lever=(x,y,a,b)=>path('M'+x+' '+y+'L'+a+' '+b,ink,7)+path('M'+x+' '+y+'L'+a+' '+b,pale,4)+circle(x,y,5,paper);
    const key=(x,y)=>group(x,y,1,contact(-17,0)+contact(17,0)+lever(-17,0,17,-14));
    save('switch',408,346,'图一　一个换接器',wire('M69 48H348V296H310M276 296H221M196 296H182V231')
        +series(4,i=>{const x=69+i*70,y=[205,165,165,205][i];
            return wire('M'+x+' 48V105L'+(x+18)+' '+y)+coil(x,91)+path('M'+(x-33)+' 67h26',ink,4)
                +circle(x-33,67,4,paper)+contact(x+18,y)+text(x+34,y+5,'ABCD'[i],17);
        })+text(229,94,'E',18)+battery(196,296)+key(293,296)+text(314,272,'k',18)+lever(182,231,227,165)+text(167,253,'M',19));
    // Fan out the two mechanically linked N switches and the six P switches.
    const branches=[];
    let tree=wire('M59 340V706H248M273 706H380M414 706H551V36')+battery(248,706)+key(397,706)
        +path('M145 190V502M304 79V620',grey,8)+text(155,345,'H',15)+text(321,347,'H′',15);
    for(let i=0;i<2;i++){
        const y=190+324*i,x=101;
        tree+=contact(x,y)+wire('M'+x+' '+y+'H145')+text(119,y-12,'AB'[i],18);
        for(let j=0;j<3;j++){
            const b=3*i+j,mid=82+b*108;
            tree+=wire('M222 '+mid+'H304')+contact(222,mid)+text(201,mid+10,'EFG'[j])
                +text(287,mid-12,['P','P′','P″','P‴','Pᴵⱽ','Pⱽ'][b]);
            for(let k=0;k<4;k++){
                const name='AB'[i]+'EFG'[j]+'RSTU'[k],yy=mid+27*k-40.5;
                branches.push(name);
                tree+=wire('M375 '+yy+'H551',name==='BGS'?3:1)+contact(375,yy)
                    +text(388,yy-5,'RSTU'[k],12)+text(449,yy-5,name,14,name==='BGS'?red:ink)
                    +group(512,yy,.65,coil(0,0),90);
            }
            tree+=lever(304,mid,375,mid-13.5);
        }
        tree+=lever(145,y,222,y+108)+text(142,y-13,i?'N′':'N');
    }
    assert.equal(new Set(branches).size,24);
    tree+=lever(59,340,101,514)+text(41,329,'M',19);
    save('choices',593,740,'图二　三组换接器与二十四种选择',tree);
    const roller=(x,y,direction)=>group(x,y,1,circle(0,0,24,paper)+circle(0,0,5,pale)
        +path('M-19 7A20 20 0 0 1 13 -15',teal,2)+path('M5 -14l11 2 -3 -11Z',teal,1,teal),direction?0:180);
    let ruler=rect(149,50,52,457,paper)+rect(163,243,24,116,red,'none')+rect(163,376,24,112,red,'none')
        +wire('M35 90H236M175 480H48V209H116V190M184 250H284V190M48 182V150H284M116 150V168M284 150V168')
        +text(43,78,'R')+text(163,142,'A')+text(178,286,'P′',16,paper)+text(175,453,'P',16,paper)
        +text(91,178,'E')+text(303,177,'E′')+coil(116,182)+coil(284,182)+text(95,269,'Q')
        +text(244,269,'Q′')+roller(118,223,true)+roller(232,223,true)+text(36,337,'α')+circle(48,182,13,paper)+text(48,187,'ω')
        +path('M130 461l18 6 -18 6ZM220 461l-18 6 18 6Z',ink,1.5,pale)+text(113,473,'B')+text(240,473,'B′')
        +path('M220 467V494l6 3 -12 4 12 4 -12 4 6 4v8h20');
    for(let i=0;i<7;i++){
        const x=277+19*i;
        ruler+=wire('M236 '+(112-i*11)+'H'+x+'V19')+contact(236,112-i*11)
            +wire('M175 '+(405-i*19)+'H'+x+'V525')+rect(233,402-i*19,8,6,ink);
    }
    save('register',460,555,'图三　记数器的写入与读出',ruler+text(417,38,'r')+text(416,512,'r′')+text(251,131,'r₁')+text(221,44,'r₇')
        +text(427,410,'r′₁')+text(427,296,'r′₇')+dot(175,367,4,teal)+text(83,372,'i = 3',17,teal));
    let products=rect(125,59,308,289)+rect(65,90,32,264,pale)+rect(120,372,315,30,pale)
        +text(81,73,'X′')+text(103,392,'X″')+text(449,73,'T')+text(271,34,'m′ × m″',18);
    const entries=new Map();
    let productLabels='';
    for(let i=0;i<6;i++){
        const x=159+i*48,y=319-i*44;
        products+=wire('M21 '+y+'H81')+wire('M'+x+' 445V386')+text(36,y-6,i+1,14)+text(x+12,443,i+1,14)
            +dot(81,y,3,ink)+dot(x,386,3,ink);
        for(let j=0;j<6;j++){
            const yy=319-j*44,v=(i+1)*(j+1);
            const points=entries.get(v)||[];points.push([x,yy]);entries.set(v,points);
            // Leave room for brush H below the selected contact in column 3.
            const dx = i===2 && j<3 ? 11 : 0;
            const dy = i===2 && j===3 ? 12 : 8;
            productLabels+=text(x+dx,yy-dy,v,13,v===12?red:ink,`paint-order="stroke" stroke="${paper}" stroke-width="2"`);
            products+=dot(x,yy,3,v===12?red:grey);
        }
    }
    for(const [v,points] of entries) if(points.length>1) {
        products+=path('M'+points.map(pair=>pair.join(' ')).join('L'),v===12?red:grey,v===12?2.4:.7);
    }
    products+=path('M81 187H125M255 387V187M255 387H462V246H491',teal,2.4)+circle(255,187,6,paper,teal,2)
        +text(240,207,'H',16,teal)+text(512,252,'M',19,teal)+text(35,206,'m′',15)+text(210,462,'m″',15)
        +wire('M399 275H451V117H514',2)+text(514,102,'m₁₂',18,red)+text(279,490,'4 × 3 = 12',20);
    save('product',557,514,'图四　触点板，同积的触点相连',products+productLabels);
    const compare=rect(136,109,36,219,pale)+rect(261,42,36,286,pale)
        +rect(267,50,24,60,red,'none')+rect(267,119,24,15,red,'none')+rect(267,143,24,53,red,'none')
        +wire('M37 128H279',2)+text(45,115,'K')+text(202,117,'H')+text(153,351,'X′')+text(280,351,'X″')
        +series(3,i=>wire('M279 '+[81,128,175][i]+'H'+(324+i*32)+'V38')
            +text(324+i*32,29,['γ','β','δ'][i])+text(245,[87,117,180][i],['P′','P','P″'][i]))
        +series(4,i=>wire('M'+(48+19*i)+' 353V'+(221+25*i)+'H153')+wire('M'+(389-19*i)+' 353V'+(221+25*i)+'H279')
            +text(48+19*i,371,4-i,14)+text(389-19*i,371,4-i,14))
        +text(77,398,'k′')+text(361,398,'k″');
    save('compare',440,417,'图五　比较器',compare);
    const slider=series(5,i=>group(42*i,0,1,rect(0,0,42,60,pale)+rect(3,0,15,60,red,'none')+path('M31 -38V15M31 45V98')
        +dot(31,15,3,ink)+dot(31,45,3,ink)))+coil(-18,30)+path('M215 30h12'+('l5 -8 10 16 5 -8').repeat(4)+'h22')+dot(329,30,3,ink);
    save('slider',476,197,'图八　滑板的触片与复位弹簧',group(64,65,1.03,slider));
    function component(x,y,label,output,inputs) {
        let body=rect(x,y,106,53,pale)+text(x+53,y+34,label,23)+text(x+117,y+22,output,14,teal);
        inputs.forEach((name,i)=>{
            const a=x+(i+.5)*106/inputs.length;
            body+=series(4,j=>wire('M'+(a-15+j*10)+' '+(y+53)+'v95',1))+rect(a-19,y+82,38,21,paper)
                +series(4,j=>rect(a-16+j*10,y+82,4,21,red,'none'))+text(a,y+75,name,16);
        });
        return body;
    }
    let desk=series(4,i=>path('M35 '+(259+i*13)+'H735',brass,1.6)+path('M35 '+(36+i*13)+'H495',brass,1.6)+path('M35 '+(36+i*13)+'V'+(259+i*13),brass,1.6));
    const devices=[['+','A',['a′','a″']],['×','M',['m′','m″']],['R','R',['r′']],['ME','',['e']]];
    devices.forEach(([label,out,inputs],i)=>{
        const x=83+i*173;
        if(i!==3) desk+=series(4,j=>wire('M'+(x+34+12*j)+' 111V'+(36+j*13))+dot(x+34+12*j,36+j*13));
        desk+=component(x,111,label,out,inputs);
        if(i!==3) desk+=wire('M'+(x+106)+' 137h27V'+(397-i*22)+'H560')+contact(560,397-i*22);
        for(let j=0;j<inputs.length;j++){
            const a=x+(j+.5)*106/inputs.length;
            desk+=text(a+24,228,['α′','α″','μ′','μ″','ρ','e'][Math.min(i*2+j,i+2)],13,teal);
            desk+=series(4,k=>wire('M'+(a-15+k*10)+' 259V'+(259+k*13))+dot(a-15+k*10,259+k*13,2));
        }
    });
    desk+=series(4,j=>wire('M'+(622+30*j)+' '+(259+j*13)+'V'+(330+j*19))+contact(622+30*j,330+j*19)+text(637+30*j,335+j*19,j+1,14))
        +text(56,150,'H')+text(60,284,'H')+text(483,25,'r')+text(314,25,'m')+text(136,25,'a')
        +path('M626 410L560 353',teal,4,'none',dash)+lever(626,410,673,434)+text(606,434,'c')+text(626,412,'⊕');
    save('desk',780,465,'图六　共用线束与手动换接',desk);
    // The two left tracks are selected by the comparator; the remaining tracks run every turn.
    const tracks=['s′','s″','s′','s″','S','M','m′','m″','R₁','r′','R₂','r″','K','k′','k″','B','e','α','φ','V'];
    const roman='I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI'.split(' ');
    const matrix=(d,dy)=>grid(0,0,20,16,d,dy,ink)+schedule.map((row,i)=>text(-27,i*dy+dy*.73,roman[i],dy*.66)
        +row.map(j=>rect(j*d+1,i*dy+(j===18?dy*.42:1),d-2,j===18?dy*.24:dy-2,red,'none')).join('')).join('')
        +[2,4].map(i=>rect(i*d-2,-1,4,dy*16+2,ink,'none')).join('')
        +tracks.map((t,i)=>text((i+.5)*d,-10,t,16)).join('')+text(d,dy*16+23,'t′')+text(3*d,dy*16+23,'t″')+text(12*d,dy*16+23,'t');
    assert.equal(schedule.filter(row=>row.includes(18)).length,3);
    assert.equal(schedule.filter(row=>row.includes(12)).length,9);
    const d=30,dy=24;
    let drum=group(85,338,1,matrix(d,dy))+text(30,505,'T',21)+text(1019,521,'P',18);
    const units=[['−','S',['s′','s″']],['×','M',['m′','m″']],['R₁','R₁',['r′']],['R₂','R₂',['r″']],['＞ ＜ ＝','K',['k′','k″']],['ME','B',['e']],['L','',[]]];
    const routes=[[0,1],[6,7],[9],[11],[13,14],[16],[]];
    units.forEach(([label,out,inputs],i)=>{
        const x=50+i*144;
        drum+=component(x,73,label,out,inputs);
        inputs.forEach((_,j)=>{
            const a=x+(j+.5)*106/inputs.length;
            const target=85+d*(routes[i][j]+.5);
            drum+=path('M'+a+' 221L'+target+' 294V304',ink,1.25)+dot(target,304,2.5,ink);
        });
        if(i<4) drum+=series(4,j=>wire('M'+(x+36+j*11)+' 73V'+(19+11*j),1)+contact(x+36+j*11,19+11*j));
        if(i<6) drum+=wire('M'+(x+106)+' 99h27v129L'+(85+d*([4,5,8,10,12,15][i]+.5))+' 304',1.25,teal);
    });
    drum+=series(4,i=>wire('M85 '+(19+i*11)+'H570',1)+wire('M50 '+(221+i*7)+'H868',1))
        +path('M160 304L125 257M190 304L112 274',ink,1.1)
        +wire('M674 73V10H14V765H115V749M696 73V5H8V774H175V749M720 73V34H813V273H972V743H678')
        +text(662,58,'γ',16)+text(685,58,'δ',16)+text(708,58,'β',16)+text(700,760,'h')+coil(744,744)+text(768,750,'E′')
        +wire('M640 304V276H775V410H807')+coil(775,343)+text(756,350,'E')
        +wire('M670 304V288H794V746H858V723')+battery(502,763)+wire('M527 763H600V749M502 763H467V789H722V744H744M133 740H117V765M163 740H175V774M445 740H600V752',1.5)+text(463,752,'τ')+text(104,756,'τ′')+text(192,756,'τ″')
        +text(598,285,'⊕',21)+path('M609 286L610 304',ink)+text(808,424,'Q')
        +group(824,337,1,grid(0,0,6,13,24,29,ink)+[1,3,2,3,1,4,0,2,2,3,1,4,5].map((n,i)=>
            rect(24*n+1,i*29+1,22,27,red,'none')+text(165,i*29+18,i===12?'终':'xyz'[i%3]+['₁','₂','₃','₄'][Math.floor(i/3)],15)).join('')
            +text(59,-14,'v',18)+text(131,-14,'π',18)+text(66,400,'V',16))
        +wire('M956 307V126')+series(5,i=>wire('M'+(836+i*24)+' 305V'+(269-i*7)+'H789',1))
        +text(820,275,'v',14);
    save('drum',1030,798,'图七　计算公式的滚筒、器具及数据板（接线简图）',drum);
}
torres();
