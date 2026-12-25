// Small, self-contained engravings. Coordinates are in the plate's own frame.
// Only the cover uses these stylised views. Full working diagrams live in the chapters.
import { five, hole, label5, schedule } from './logic-data.mjs';

const ink='#392f27', teal='#195b5e', red='#a53c2c', gold='#a57a3e', paper='#fff8e6';
const hatch='url(#hatch)', brass='url(#brass)', tint='#ead6a3', thin='#a99b80';
const it='font-style="italic"', bold='font-weight="bold"', dash='stroke-dasharray="5 6"';
const round=n=>Math.round(n*100)/100;
export const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
export const group=(x,y,art,a=0,k=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${art}</g>`;
export const path=(d,c=ink,w=2,fill='none',attr='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${attr}/>`;
export const circle=(x,y,r,fill=paper,c=ink,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
export const rect=(x,y,b,h,fill='none',c=ink,w=2,r=0)=>`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
export const text=(x,y,s,n=20,c=ink,attr='')=>`<text x="${x}" y="${y}" font-size="${n}" fill="${c}" ${attr}>${escape(s)}</text>`;
const oval=(x,y,a,b,fill='none',c=ink,w=2,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
const dot=(x,y,r=3,c=ink)=>circle(x,y,r,c,'none');
const bolt=(x,y,r=5)=>circle(x,y,r,brass,ink,1.6)+path(`M${x-r/2} ${y+r/2}l${r} -${r}`,ink,1.2);
const grid=(x,y,n,m,w,h,c=thin,l=1)=>group(x,y,
    path(repeat(n+1,i=>`M${i*w} 0v${m*h}`)+repeat(m+1,i=>`M0 ${i*h}h${n*w}`),c,l));

export function gear(x,y,r,n,fill=brass,c=ink,small=false) {
    const points=repeat(n,i=>[[-.34,.84],[-.2,1],[.2,1],[.34,.84]].map(([u,v])=>{
        const a=2*Math.PI*(i+u)/n;
        return `${round(r*v*Math.cos(a))} ${round(r*v*Math.sin(a))}`;
    }).join(' ')+' ');
    const rim=path('M'+points+'Z',c,small?0:2,fill);
    if (small) return group(x,y,rim+circle(0,0,11,c,'none')+dot(0,0,5,fill));
    return group(x,y,rim+circle(0,0,r*.71,paper,c,2)+circle(0,0,r*.78,'none',c,1)
        +repeat(6,i=>group(0,0,path(`M-7 0L-4 -${r*.71}h8L7 0Z`,c,1.8,fill),i*60))
        +circle(0,0,r*.22,fill,c)+bolt(0,0,r*.11));
}

function flute() {
    // The flute, follower arms and an unrolled selection of brass tabs.
    let body=rect(-203,-167,406,42,brass,ink,2.5,16)
        +path('M-194 -135H192M-193 -130H188',gold,1.3)
        +[-183,-127,-114,-53,71,157,181].map(x=>rect(x,-169,6,46,tint,ink,1.25,2)).join('')
        +oval(-88,-146,12,8,ink)+[-28,3,34,90,116,142].map(x=>circle(x,-146,6.5,teal)).join('')
        +path('M-182 55H195',ink,10)+path('M-202 55H206',gold,5)
        +path('M-163 -39C-191 -39 -191 151 -163 151H158V-39Z',ink,2.5,brass)
        +repeat(12,j=>path(`M-170 ${116+2.7*j}H160`,ink,.9,'none','opacity=".36"'))
        +oval(158,56,28,95,tint)+oval(158,56,21,82,hatch)+oval(158,56,9,22,brass)
        +rect(158,51,49,10,brass,ink,1.7)+oval(207,56,2.7,5,gold,ink,1.2);
    const tabs=[[8,55],[44,22],[87,49],[23,64],[112,27],[44,32],[4,21],[80,69],[36,57],[116,28],[16,61],[82,36],[26,27],[107,44],[69,26]];
    body+=rect(-183,-96,352,12,brass,ink,2,2);
    body+=tabs.map(([top,len],i)=>{
        const x=-163+i*20;
        return group(x,0,path('M0 -82V-42',ink,3)+bolt(0,-90,4)+dot(0,-42,3.3)
            +rect(-4,-38+top,8,len,i%4===0?red:teal,ink,1,2));
    }).join('');
    return body+path('M-146 173H140M-146 168v10M140 168v10',gold,1.3)
        +repeat(15,i=>path(`M${-143+20*i} 171v4`,gold,1));
}

function chess() {
    // The visible player and the hidden operator are picked out in different inks.
    const player=path('M-124 -19L-117 -81Q-114 -101 -86 -106L-57 -117L-20 -105Q1 -102 9 -83L21 -32H-22L-27 -59V-10Z',ink,2.8,hatch)
        +path('M-85 -109L-64 -70L-43 -105M-65 -71V-28M-104 -61L-80 -33H-111',ink,2)
        +path('M-87 -163Q-92 -132 -72 -119L-74 -105L-54 -93L-41 -110L-43 -119L-28 -121L-26 -138L-19 -141L-26 -152L-27 -164Z',ink,2.2,tint)
        +path('M-87 -154Q-112 -186 -74 -188Q-48 -206 -21 -176L-23 -160Q-57 -156 -87 -154Z',ink,2.5,hatch)
        +path('M-92 -157Q-38 -183 -19 -167L-23 -153L-88 -150Z',ink,2,brass)
        +path('M-53 -177Q-82 -196 -54 -207Q-39 -202 -53 -177Z',ink,1.6,red)
        +path('M-82 -149Q-71 -131 -52 -136Q-39 -127 -27 -131Q-28 -110 -51 -111L-77 -129Z',ink,1.5,ink)
        +dot(-36,-146,2.6)+path('M-35 -139l-7 4M-79 -87l21 12',ink,2)
        +path('M-14 -84L20 -46L78 -48L83 -32L11 -22L-29 -49',ink,2.6,hatch)
        +path('M79 -48Q96 -56 112 -44L100 -37L82 -32Z',ink,2,brass)
        +path('M115 -22h24l-5 -6h-14Z M121 -28l3 -16h6l3 16Z',ink,1.8,ink)+circle(127,-46,5,ink)
        +repeat(8,i=>rect(27+i*16,-19,16,8,i%2?ink:tint,ink,1));
    const box=rect(-195,-12,390,20,brass,ink,2.6,2)+rect(-182,8,364,160,tint,ink,2.5)
        +rect(-170,18,113,107,paper)+rect(-46,18,215,107,paper)
        +rect(-170,135,339,24,hatch)+[-145,-25,135].map(x=>circle(x,148,5,brass)).join('')
        +rect(-190,168,380,10,brass)+[-156,156].map(x=>rect(x-13,179,26,14,brass,ink,2,4)).join('')
        +gear(-135,53,30,14)+gear(-89,85,28,14)+gear(-145,101,20,10)
        +path('M-30 109L-4 97 24 61Q29 53 41 61L87 84Q96 69 121 51L129 46L144 60Q138 79 107 103Q96 109 81 103L37 78 6 109Z',red,2,red)
        +path('M117 70L80 54L52 31M93 99L37 109H5',red,9)
        +path('M12 113H128',ink,2)+circle(145,43,14,red,red)+dot(136,43,2,paper);
    return player+box;
}

function notation() {
    const x=i=>-165+i*55;
    let s=repeat(7,i=>path(`M${x(i)} -184V182`,ink,1.6)) + path('M-204 -103H204',ink,2.5);
    s+=repeat(7,i=>path(`M-194 ${-85+i*43}H186`,thin,.95,'none',dash)+text(202,-79+i*43,i,15));
    s+=repeat(6,i=>group(-165,-85+i*43,path('M0 0C26 6 26 16 0 21.5S-26 37 0 43',teal,4)));
    s+=path('M-46 -85V173M-9 -85V173M64 -85V31M64 87V173M156 -85V173',ink,4)
        +path('M46 44V76M119 6V36M99 45V173',red,5)+path('M101 -85V6',teal,4,'none','stroke-dasharray="2 8"')
        +path('M-196 44H185',red,1.5,'none',dash);
    return s+[[1,0,-154],[2,1,-123],[2,4,-169],[6,5,-137]].map(([a,b,y])=>{
        const d=Math.sign(b-a);
        return path(`M${x(a)} ${y}H${x(b)}l${-d*12} -6m${d*12} 6l${-d*12} 6`,ink,2.6);
    }).join('');
}

function differences() {
    // At the start of Lardner's first stroke, row k holds Δ^k f(6−⌊k/2⌋).
    const delta=(n,k)=>k?delta(n+1,k-1)-delta(n,k-1):n**5;
    const dial=(digit,active)=>circle(0,0,27,active?tint:paper,ink,1.7)
        +circle(0,0,21,'none',gold,1.2)+repeat(10,i=>group(0,0,path('M0 -26v3',ink,1.5),36*i))
        +path('M-4 -28H4L0 -21Z',red,1,red)+text(0,10,digit,27,active?red:ink,bold);
    return repeat(6,i=>{
        const digits=String(delta(6-Math.floor(i/2),i)).padStart(6,'0');
        const row=text(-191,8,['T','D¹','D²','D³','D⁴','D⁵'][i],21,i%2?teal:red,it)
            +path('M-166 0H200',gold,4)+repeat(6,j=>group(-140+62*j,0,dial(digits[j],i===0)));
        return group(0,i*64-160,row);
    });
}

function cards() {
    const wheel=(digit)=>oval(0,6,42,13,tint)+rect(-42,-5,84,13,tint,'none')
        +path('M-42 -6v13M42 -6v13',ink,2)+oval(0,-5,42,13,brass)
        +repeat(13,j=>path(`M${j*6-36} ${4-Math.abs(j-6)*.65}v8`,ink,1))
        +rect(-12,0,24,22,paper,ink,1.3,2)+text(0,17,digit,18,ink,bold);
    // V₁ ÷ V₄ = V₇, the example of 84 ÷ 7 in chapter 3.
    const column=(n)=>text(0,-166,['V₁','V₄','V₇'][n],23,teal,it)+rect(-6,-145,12,165,brass)
        +repeat(4,i=>group(0,-117+35*i,wheel(['0084','0007','0012'][n][i])))
        +oval(0,-145,6,3,tint)+rect(-11,11,22,9,brass);
    const card=(n)=>rect(-56,54,112,117,n===1?tint:paper,ink,2.3,4)
        +repeat(30,i=>{
            const x=(i%5-2)*17,y=72+Math.floor(i/5)*16;
            return (([3,9,12,21,28,23][Math.floor(i/5)]>>((i+n)%5))&1)?dot(x,y,5,teal):dot(x,y,1.6,thin);
        })+repeat(2,i=>path(`M55 ${78+63*i}h25`,ink,3.7));
    return repeat(3,i=>group(-137+137*i,0,column(i)))+rect(-200,20,400,10,brass)
        +text(-68,-51,'÷',30,red)+text(68,-51,'=',30,red)
        +group(0,0,repeat(3,i=>group(-137+i*137,0,card(i))),-4)
        +path('M-207 154l18 -1M-207 91l14 -1',ink,3.7);
}

function boole() {
    const regions=[[-64,-62,teal],[64,-62,red],[0,21,gold]];
    let art=rect(-190,-186,380,330,'none',ink,2.7)+rect(-183,-179,366,316,'none',thin,1)
        +text(-156,-143,'1',24,ink,it);
    for(const [x,y,c] of regions) art+=circle(x,y,102,c+'32',c,3.4);
    return art+text(-113,-76,'x',39,teal,it)+text(113,-76,'y',39,red,it)
        +text(0,104,'z',39,ink,it)+text(0,-20,'xyz',25,ink,it)
        +text(0,191,'x² = x      ·      x (1 − x) = 0',32,ink,it);
}

function relations() {
    let connectors='',nodes='';
    const xpos=(n,i)=>-208+(i+.5)*416/n;
    for(let d=0;d<5;d++) {
        const n=2**d,y=-162+81*d,r=[22,21,18,14,10][d];
        for(let i=0;i<n;i++) {
            const x=xpos(n,i),marked=i===[0,0,1,2,5][d],c=marked?red:teal;
            if(d) {
                const prev=xpos(n/2,Math.floor(i/2));
                connectors+=path(`M${prev} ${y-81}v40H${x}V${y}`,marked?red:ink,marked?4.4:2.1);
            }
            nodes+=circle(x,y,r,marked?tint:paper,c,2.8)+dot(x,y,r*.47,c);
        }
    }
    return connectors+nodes;
}

function memoir() {
    // A detail of a wheel train, with pitch diameters in proportion to tooth counts.
    const dial=(x,y,r)=>group(x,y,circle(0,0,r+17,paper,thin,1.7)
        +circle(0,0,r+13,'none',gold,1)
        +repeat(60,i=>group(0,0,path(`M0 -${r+13}v${i%5===0?11:5}`,ink,i%5?1:2),i*6)));
    return dial(-44,13,129)+path('M-185 13H185M-44 -185V192',gold,1.3,'none',dash)
        +group(-44,13,gear(0,0,121,36),5)
        +group(100,-97,gear(0,0,76,22,hatch),2)
        +group(91,128,gear(0,0,69,20,tint),4)
        +group(-149,-124,gear(0,0,66,19,hatch),6)
        +path('M-55 4L88 -106A15 15 0 0 1 111 -85L-32 25Z',ink,2,brass)
        +path('M-29 2L84 -85',ink,2)+bolt(-44,13,14)+bolt(100,-97,11);
}

function demonstrator() {
    // Seven grey columns, six red columns. The three shared columns are dark red.
    const body = rect(-136,-136,272,272,brass,ink,2.5,3)
        +rect(-112,-112,224,224,paper)+rect(-110,-110,154,220,'#879c9b','none')
        +rect(-22,-110,220,220,'#cf785b','none')+rect(-22,-110,66,220,'#86352e','none')
        +grid(-110,-110,10,10,22,22,paper,1.1)+grid(-22,-110,10,10,22,22,paper,1.1)
        +rect(-22,-110,220,220,'none',ink,1.6)+rect(-111,-111,222,222)
        +rect(-22,112,220,24,tint,ink,1)
        +repeat(11,i=>text(-110+22*i,-118,i,14)+text(-124,-105+i*22,i,14)+text(-22+22*i,130,i,14))
        +bolt(-124,-124,4)+bolt(-124,124,4)+bolt(124,-124,4);
    return group(-39,-27,body,0,1.16)+text(0,187,'7 + 6 − 10 = 3',31,ink,it);
}

function venn() {
    const inks=[teal,red,ink,red,teal];
    let out='';
    for(const [i,[x,y,rx,ry,r]] of five.entries()) {
        const c=inks[i], [tx,ty]=label5[i];
        out+=oval(x,y,rx,ry,c+'10',c,1.92,r)+text(tx,ty,'XYZWV'[i],15,c,it);
    }
    return group(0,4,out+oval(...hole.slice(0,4),'none',ink,1.92),0,1.55);
}

function cams() {
    const outline = path('M-80 0A80 80 0 0 1 62 -51Q92 -13 78 25Q52 118 0 88Q-80 74 -80 0Z',ink,2.7,hatch)
        +path('M-80 0C-78 -72 -14 -95 35 -73C87 -52 100 20 58 56C19 90 -39 86 -70 40Z',ink,2.5,brass)
        +path('M-80 0L-49 -63M0 79L50 56M-100 0H124M0 82V-101',ink,1.3,'none',dash)+circle(0,0,15,hatch)+bolt(0,0,7)
        +path('M68 -74L124 -18L126 -171H148V-7L77 75L62 59L114 0L52 -57Z',ink,2.6,hatch)
        +circle(64,-66,12,paper)+bolt(64,-66,6)+circle(65,63,11,paper)+bolt(65,63,6)
        +circle(136,0,23,brass)+circle(136,0,13,paper)+bolt(136,0,6)
        +rect(-189,-181,334,39,paper)+path('M-183 -178H-160V-160H-21V-178H135',ink,2)
        +bolt(135,-161,7)+rect(-195,-181,6,39,hatch)
        +rect(-150,-181,118,18,brass)+rect(-139,-284,128,9,hatch)+rect(-90,-277,30,100,brass)
        +rect(-98,-184,46,21,tint)+rect(-94,-223,37,14,hatch)
        +text(-108,-236,'F',19,teal,it)+text(-133,-39,'B',20,teal,it)
        +text(101,64,'H',20,teal,it)+text(41,-150,'E',20,teal,it)+text(169,-50,'J',20,teal,it)
        +text(179,7,'P',20,teal,it)+text(30,26,'N',20,teal,it);
    return group(9,101,outline,0,1.02);
}

function drum() {
    const x=18,y=18;
    const rows=schedule.map((row,i)=>text(-19,i*y+14,i+1,14)
        +row.map(j=>rect(j*x+1,i*y+(j===18?7:1),16,j===18?4:16,j<4?teal:red,'none')).join('')).join('');
    return text(0,-162,'α = ax (y − z)²',30,ink,it)
        +group(-167,-127,rect(0,0,360,288,paper,ink,2)+grid(0,0,20,16,x,y,ink,1.15)+rows
            +path('M36 0V288M72 0V288',ink,3.4)+text(18,313,'t′',20,teal,it)+text(54,313,'t″',20,teal,it));
}

function stereo() {
    // The two perspective views have the same focal plane and opposite eye offsets.
    const blue='#196694', coral='#b14a3e';
    const cube=(eye,c)=>{
        const face=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{
            const x=eye+(.72*u-eye)*12/z, y=1.6+(.72*v-1.6)*12/z;
            return [round(93*x),round(-93*y)].join(' ');
        });
        const a=face(11.28), b=face(12.72);
        return path('M'+b.join('L')+'Z',c,2.1,'none',dash)+path('M'+a.join('L')+'Z',c,3.3)
            +path(a.map((p,i)=>'M'+p+'L'+b[i]).join(''),c,2.2);
    };
    const scale=30, hit=1.25*(1-1.85/6.8)*scale;
    const optics=[-1,1].map(s=>{
        const c=s<0?blue:coral,h=round(s*hit);
        return group(s*109,-125,cube(s*1.25,c))
            +group(0,132,path(`M${s*186} 0L${h} -${round(hit)}L${s*37.5} 18`,c,3.4)
            +path(`M${h} -${round(hit)}L0 -186`,c,2.4,'none',dash)
            +path(`M0 0L${s*80} -80`,ink,7)+path(`M${s*189} -45v90`,ink,9)
            +circle(s*37.5,18,12,paper,c,2.5)+dot(s*37.5,18,5,c));
    }).join('');
    return optics+path('M-21 -54H21',ink,3)+path('M0 -40V110',thin,1.3,'none',dash);
}

export const plates={
    vaucanson:flute, willis:chess, 'mechanical-notation':notation, lardner:differences,
    'analytical-engine':cards, boole, smee:relations, babbage:memoir, harley:demonstrator,
    venn, 'henry-babbage':cams, 'torres-quevedo':drum, wheatstone:stereo
};
