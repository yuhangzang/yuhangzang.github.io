// Cover plates for the lineage volumes, drawn in the 440 × 420 inset.
import { group, path, circle, rect, text, repeat, gear } from './cover-plates.mjs';
import { oval, dot, line, curve, sample, polar, n2 } from './figure-kit.mjs';
import { horse, dancer } from './figure-bodies.mjs';

const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const ink='#392f27', teal='#195b5e', red='#a53c2c', gold='#a57a3e', paper='#fff8e6', thin='#a99b80';
const hatch='url(#hatch)', brass='url(#brass)', tint='#ead6a3', blue='#196694', coral='#b14a3e', mist='#dcebee';
const it='font-style="italic"', bold='font-weight="bold"', dash='stroke-dasharray="5 6"';

function jevons() {
    const face=repeat(4,r=>rect(-168,-160+r*42,336,30,paper,ink,1.5)+repeat(16,i=>{
        const w='ABCD'.split('').map((c,j)=>i>>(3-j)&1?c.toLowerCase():c), gone=w[0]==='A'&&w[1]==='b';
        return gone?rect(-166+i*21,-158+r*42,20,26,'#d8cdb4','none'):text(-156+i*21,-138+r*42,w[r],17,ink,i>>(3-r)&1?it:bold);
    }));
    return rect(-190,-182,380,206,brass,ink,2.4,5)+face+path('M-190 24L-206 52V174H206V52L190 24Z',ink,2.4,'#c79b5c')
        +repeat(21,i=>rect(-197+i*18.8,68,16.5,84,i===0||i===20?coral:i===1||i===10||i===19?'#6c9b98':paper,ink,1.3,2));
}
function marquand() {
    const on=(c,r)=>c===0&&r<2||c===3&&r>1;
    return rect(-184,-190,368,380,brass,ink,2.4,5)+rect(-150,-172,300,268,paper,ink,1.6)
        +repeat(16,i=>{const c=i%4,r=i>>2,x=-112+c*75,y=-138+r*67;return rect(x-37.5,y-33.5,75,67,on(c,r)?hatch:'none',ink,1.2)
            +group(x,y+12,path('M-4 0L0 -34L4 0Z',on(c,r)?ink:coral,1,on(c,r)?ink:coral)+circle(0,0,5,brass,ink,1.4),on(c,r)?0:122);})
        +[...'AaBb01cCdD'].map((k,i)=>line(-153+i*34,96,-153+i*34,126,ink,1.3)+circle(-153+i*34,142,14,paper,ink,1.7)+text(-153+i*34,148,k,17,i===4||i===5?red:ink,/[a-z]/.test(k)?it:'')).join('');
}
function hollerith() {
    return path('M-184 -176H190V60H-206V-154Z',ink,2.2,tint)+repeat(8,r=>repeat(18,c=>(r*7+c*5)%11===0?circle(-184+c*21,-148+r*26,7,ink,ink,1):rect(-190+c*21,-155+r*26,12,14,'none',thin,1)))
        +repeat(3,i=>group(-130+i*130,130,circle(0,0,55,paper,ink,2.2)+repeat(20,j=>line(...polar(50,j*18),...polar(j%5?45:40,j*18),ink,1.3))
            +group(0,0,path('M-3 7L0 -38L3 7Z',coral,1,coral),[133,58,244][i])+group(0,0,path('M-4 5L0 -25L4 5Z',teal,1,teal),[43,212,101][i])+circle(0,0,5,brass,ink,1.4)))
        +path('M-130 75V60M0 75V60M130 75V60',red,2.4);
}
function ludgate() {
    const rods=[8,1,3,2,5,0,9,4,6,7];
    return circle(0,-2,188,'none',thin,1.3,).replace('/>',' '+dash+'/>')+repeat(14,i=>{const [x,y]=polar(170,i*360/14-90,0,-2);return group(x,y,path('M-20 0Q-13 -9 0 -9Q13 -9 20 0Q13 9 0 9Q-13 9 -20 0Z',ink,1.5,tint),i*360/14);})
        +path('M-130 0Q-112 -52 -72 -56H72Q112 -52 130 0Q112 52 72 56H-72Q-112 52 -130 0Z',ink,2.4,brass)
        +rods.map((d,i)=>rect(-88+i*18,-22-d*6.5,13,62+d*6.5,i%2?'#d2d9d5':paper,ink,1.4)+text(-81.5+i*18,34,d,13,red,bold)).join('')+line(-100,-22,100,-22,ink,1.4,dash);
}
function leibniz() {
    const lines=(n,x,y,s=1)=>repeat(3,i=>(n>>i&1)?rect(x-26*s,y+i*15*s,52*s,8*s,ink,'none'):rect(x-26*s,y+i*15*s,21*s,8*s,ink,'none')+rect(x+5*s,y+i*15*s,21*s,8*s,ink,'none'));
    return circle(0,0,192,'none',gold,2)+circle(0,0,104,'none',gold,1.4)+repeat(8,i=>{const a=i<4?-67.5-i*45:-22.5+(i-4)*45,n=7-i;return group(...polar(148,a),group(0,0,lines(n,0,-19,.95),a+90));})
        +['1','0'].map((d,i)=>text(i?38:-38,34,d,108,i?coral:teal,bold)).join('')+text(0,76,'0　1　10　11　100',16,ink);
}
function labour() {
    return path('M0 -190L58 -104H-58Z',ink,2.2,hatch)+path('M-63 -96H63L110 -26H-110Z',ink,2.2,tint)+path('M-115 -18H115L190 94H-190Z',ink,2.2,'#e0a98c')
        +text(0,-124,'5',30,ink,bold)+text(0,-48,'8',36,ink,bold)+text(0,56,'80',56,ink,bold)
        +repeat(7,i=>group(-165+i*55,146,line(0,-26,0,34,ink,3.2)+circle(0,-29,7,brass,ink,1.8)+path('M-1.6 34L0 42L1.6 34Z',ink,1,ink)));
}
function bridgewater() {
    const ripple=(x,y,n,c)=>repeat(n,i=>circle(x,y,18+i*21,'none',c,n2(2.3-i*.14)));
    return '<clipPath id="water"><circle r="190"/></clipPath><g clip-path="url(#water)">'+rect(-200,-200,400,400,'#e3ece4','none')+ripple(-62,-46,13,teal)+ripple(74,62,13,gold)+'</g>'+circle(0,0,190,'none',ink,2.4)
        +dot(-62,-46,6,ink)+dot(74,62,6,ink)+rect(-106,-26,212,48,paper,ink,1.8,3)+text(0,8,'1　2　3　4　5　…',21,ink);
}
function kempe() {
    // A Peaucellier cell with the pen exactly on its straight line.
    const O=[-170,0],r=75,Q=[O[0]+r,0],C=polar(r,38,...Q),long=214,short=88;
    const u=[C[0]-O[0],C[1]-O[1]],oc=Math.hypot(...u),op=(long**2-short**2)/oc,P=[O[0]+u[0]/oc*op,O[1]+u[1]/oc*op];
    const m=(oc+op)/2,h=Math.sqrt(long**2-m**2),M=[O[0]+u[0]/oc*m,O[1]+u[1]/oc*m],nn=[-u[1]/oc,u[0]/oc];
    const A=[M[0]+nn[0]*h,M[1]+nn[1]*h],B=[M[0]-nn[0]*h,M[1]-nn[1]*h],scale=.96;
    const bar=(a,b)=>path(curve([a,b]),ink,15)+path(curve([a,b]),'#d9b071',11);
    const pin=([x,y],c=brass,k=9)=>circle(n2(x),n2(y),k,c,ink,2);
    return group(26,-8,line(P[0],-190,P[0],190,coral,3,dash)+circle(...Q,r,'none',teal,2).replace('/>',' '+dash+'/>')
        +bar(O,A)+bar(O,B)+bar(A,C)+bar(C,B)+bar(B,P)+bar(P,A)+bar(Q,C)+[O,Q].map(p=>rect(p[0]-16,p[1]-16,32,32,'#8a7b62',ink,1.8,3)).join('')+[O,A,B,C,Q].map(p=>pin(p)).join('')+pin(P,coral,11),0,scale);
}
function carroll() {
    const I=(x,y,s)=>circle(x,y,17,s==='I'?coral:'#93a2a2',ink,1.8)+text(x,y+8,s,22,'#fff',bold);
    const shell=group(-112,152,path('M-46 8Q-42 -34 0 -36Q42 -34 46 8Z',ink,2,'#5e8a62')+path('M-24 6L-18 -20L0 -34L18 -20L24 6M-18 -20H18',ink,1.3)+path('M44 -2Q60 -20 72 -10Q76 4 46 8Z',ink,2,'#b9a45f')+dot(66,-8,2,ink)+path('M-32 8V20M28 8V20M-46 6L-58 10',ink,6));
    return group(0,-46,rect(-140,-140,280,280,paper,ink,2.6)+line(-140,0,140,0,ink,2)+line(0,-140,0,140,ink,2)+rect(-74,-74,148,148,'none',ink,2.4)
        +I(-107,-107,'O')+I(107,-107,'O')+I(37,-37,'O')+I(37,37,'O')+I(-37,0,'I'))+shell+repeat(5,i=>circle(8+i*36,166-i*2,n2(13-i*2.3),i%2?tint:paper,ink,1.6));
}
function brewster() {
    return path('M-112 -96H98L176 128H-176Z',blue,2.4,'#c28e55')+path('M98 -96L138 -112L206 98L176 128Z',blue,2.4,'#8f653c')+path('M-112 -96L-72 -112H138L98 -96Z',blue,2,'#dfbb88')
        +path('M-78 -42H66L98 46H-108Z',ink,1.8,'#38302b')+path('M-78 -42L-92 -86H82L66 -42Z',ink,1.8,'#e6c593')
        +[-48,56].map(x=>path(`M${x-29} -102V-152A29 11 0 0 1 ${x+29} -152V-102A29 11 0 0 1 ${x-29} -102Z`,ink,2.2,brass)+oval(x,-152,29,11,tint,ink,2)+oval(x,-152,18,6.5,mist,ink,1.6)).join('')
        +rect(-206,98,412,64,paper,ink,2,3)+[-1,1].map(s=>group(s*104,130,circle(0,0,24,'none',blue,2)+circle(-s*5,0,11,tint,coral,2))).join('')+line(0,98,0,162,thin,1.4);
}
function helmholtz() {
    const a=42,[x1,y1]=polar(150,180-a),[x2,y2]=polar(150,180+a);
    const shell=(r,c,w)=>{const [p,q]=polar(r,180-a),[u,v]=polar(r,180+a);return path(`M${p} ${q}A${r} ${r} 0 1 0 ${u} ${v}`,c,w);};
    return group(20,-2,path(`M${x1} ${y1}A150 150 0 1 0 ${x2} ${y2}Q${x2-84} 0 ${x1} ${y1}Z`,'none',0,'#eaf4f5')+path('M136 38L190 62V96L122 74Z',ink,2,'#e8cf96')+shell(150,'#ded7c6',14)+shell(158,ink,2)+shell(141,'#7b4439',5)+shell(135,'#d6a352',4)
        +path(`M${x1} ${y1}Q${x2-84} 0 ${x2} ${y2}`,ink,2.4)+path('M-103 -88L-90 -34M-103 88L-90 34',blue,10)+oval(-72,0,24,58,mist,ink,2.2)
        +[-1,1].map(s=>path(`M-224 ${s*96}L-88 ${s*16}L${n2(Math.sqrt(135**2-46**2))} ${-s*46}M-224 ${s*96}L-88 ${-s*20}L${n2(Math.sqrt(135**2-46**2))} ${-s*46}`,s>0?blue:coral,2)+dot(-224,s*96,5,s>0?blue:coral)+dot(127,-s*46,5,s>0?blue:coral)).join(''));
}
function marey() {
    return repeat(3,r=>group(0,-142+r*108,rect(-206,-48,412,96,'#20262b',ink,2)+repeat(4,i=>horse(-152+i*101,-12,(r*4+i)/12*2*Math.PI,.5,{size:.6,color:'#f2e7ca',far:'#8f958f'}))+repeat(13,i=>rect(-202+i*33,-45,9,5,paper,'none')+rect(-202+i*33,40,9,5,paper,'none'))))
        +repeat(4,r=>repeat(4,i=>rect(-198+i*102+(r===1||r===2?50:0),n2(136+r*13),48,8,r%2?hatch:coral,ink,.9)));
}
function plateau() {
    return circle(0,0,194,'#20262b',ink,2.4)+repeat(16,i=>group(0,0,rect(-4,-188,8,38,paper,'none'),i*22.5))+circle(0,0,143,paper,ink,1.6)
        +repeat(16,i=>group(0,0,line(0,-28,0,-143,thin,.8),i*22.5+11.25)+group(0,0,dancer(0,-66,i/16*2*Math.PI,{size:.78,dress:i%2?blue:coral}),i*22.5))+circle(0,0,26,mist,ink,1.8)+circle(0,0,6,brass,ink,1.6);
}
const at=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t), P=p=>p.map(n2).join(' ');
function kruppa() {
    // Two pictures of one house, meeting in the line where matching epipolar planes cross.
    const L=[[-168,-150],[0,-196],[0,128],[-168,174]], R=[[0,-196],[168,-150],[168,174],[0,128]], e1=[-128,92], e2=[128,92];
    const face=(q,c)=>path(`M${q.map(P).join('L')}Z`,ink,2.2,c);
    const house=s=>path(`M${s*112} 22V-46L${s*80} -86L${s*52} -34V38Z`,ink,2,tint)+path(`M${s*80} -86L${s*40} -78L${s*26} -36L${s*52} -34Z`,ink,2,coral)+path(`M${s*52} -34L${s*26} -36V28L${s*52} 38Z`,ink,2,'#cdb37b');
    return face(L,mist)+face(R,paper)+house(-1)+house(1)+[-128,-62,-10,46].map((y,i)=>line(...e1,0,y,i===1?red:thin,i===1?3:1.5)+line(...e2,0,y,i===1?red:thin,i===1?3:1.5)+dot(0,y,i===1?6:3.4,i===1?red:ink)).join('')
        +line(0,-196,0,128,ink,3)+line(-206,92,206,92,blue,2.2,dash)+[e1,e2].map(p=>dot(...p,7,blue)).join('')+[-206,206].map(x=>circle(x,92,8,brass,ink,1.6)).join('');
}
function lambert() {
    // A lamp, a wall at a slant, and the cosine lobe that leaves it.
    const lobe=path('M0 96'+repeat(61,i=>{const a=i*3-90,r=190*Math.cos(a*Math.PI/180),[x,y]=polar(r,a-90);return `L${n2(x)} ${n2(y+96)}`;})+'Z',gold,2,'#f7e3a5');
    return rect(-206,-190,412,366,'#232b31',ink,2.4,4)+path('M-168 -140L-46 96H46Z','none',0,'#f4d27033')+lobe+repeat(13,i=>{const a=i*13-78,r=190*Math.cos(a*Math.PI/180),[x,y]=polar(r,a-90);return line(0,96,n2(x),n2(y+96),teal,1.7);})
        +line(-150,-116,0,96,'#f5cf58',4)+circle(-158,-130,24,'#f5cf58',ink,2)+repeat(12,i=>line(...at([-158,-130],polar(31,i*30,-158,-130),1),...polar(42,i*30,-158,-130),'#f5cf58',2.2))
        +rect(-190,96,380,30,paper,ink,2)+rect(-190,126,380,34,hatch,ink,1.5)+circle(0,96,6,red,ink,1.4)+line(0,96,0,-124,paper,1.5,dash);
}
function panum() {
    const cones=(cx,on)=>`<g>`+repeat(15,r=>repeat(15,c=>{const x=(c-7)*12+(r&1?6:0),y=(r-7)*10.5;return Math.hypot(x,y)<82?circle(n2(cx+x),n2(y-92),5,on(x,y),thin,.9):'';}))+'</g>';
    return cones(-104,(x,y)=>Math.hypot(x,y)<4?red:paper)+cones(104,(x,y)=>Math.hypot(x,y)<45?'#8fc0bd':paper)+circle(104,-92,46,'none',teal,3)+circle(-104,-92,88,'none',ink,2)+circle(104,-92,88,'none',ink,2)
        +path('M-104 -92Q0 -168 58 -108',red,2.4)+[[-150,34,40],[0,34,24],[150,34,32]].map(([x,y,w],i)=>rect(x-58,y,116,132,paper,ink,2)+[-1,1].map(s=>rect(x+s*w/2-2.5,y+14,5,104,i===2?red:ink,'none')).join('')).join('')
        +text(-75,107,'+',28)+text(75,107,'=',28);
}
function hering() {
    const wheel=['#d0382e','#edc822','#259a5b','#2c62bd'],ring=(r0,r1,a,b,c)=>path(`M${P(polar(r1,a))}A${r1} ${r1} 0 0 1 ${P(polar(r1,b))}L${P(polar(r0,b))}A${r0} ${r0} 0 0 0 ${P(polar(r0,a))}Z`,c,.6,c);
    return repeat(72,i=>{const q=Math.floor(i/18);return ring(128,192,i*5-92.5,i*5-87.4,mix(wheel[q],wheel[(q+1)%4],(i%18)/18));})+circle(0,0,192,'none',ink,2.4)+circle(0,0,128,paper,ink,2.4)
        +path('M0 -104A104 104 0 0 1 0 104Z',ink,1.6,'#fffdf4')+path('M0 -104A104 104 0 0 0 0 104Z',ink,1.6,'#262a2d')+[-52,52].map(x=>rect(x-22,-22,44,44,'#8b8b88','none')).join('')
        +[0,90].map(a=>line(...polar(112,a),...polar(126,a),ink,3)+line(...polar(112,a+180),...polar(126,a+180),ink,3)).join('');
}
export const lineagePlates={kruppa,lambert,panum,'hering-kries':hering,jevons,'marquand-peirce':marquand,hollerith,ludgate,leibniz,'mental-labour':labour,bridgewater,kempe,carroll,brewster,'helmholtz-vision':helmholtz,marey,plateau};
