// Figures for Plateau (1833), Brewster (1856), Helmholtz (1868) and Marey (1894).
// Run node scripts/lineage-vision.mjs to regenerate the committed SVGs.
import assert from 'node:assert/strict';
import { volume, path, rect, circle, text, group, repeat, gear, dot, line, arrow, oval, curve, sample, polar, n2,
    ink, paper, brass, pale, red, teal, grey, night, it, bold, left, right, dash, bar, shade } from './figure-kit.mjs';
import { runner, horse, gull, dancer } from './figure-bodies.mjs';

const TAU=2*Math.PI, blue='#28618f', glass='#d3e5e8', cream='#fffdf4';
const eye=(x,y,label='',up=-90,r=17)=>circle(x,y,r,cream,ink,2)+(()=>{const [a,b]=polar(r-4,up,x,y);return dot(a,b,5,blue)+dot(a,b,2.4,ink);})()+(label?text(x,y+r+20,label,17,ink,it):'');
const box=(x,y,w,h,s,n=17)=>rect(x,y,w,h,cream,ink,1.6,4)+text(x+w/2,y+h/2+6,s,n);

function brewster() {
    const save=volume('brewster');
    const L=[250,330],R=[390,330];
    save('book',640,390,'俯视图，一本书竖在两眼中间',rect(306,60,28,150,'#c78f59',ink,2)+rect(306,196,28,18,brass,ink,2)
        +repeat(5,i=>line(311+i*4.6,60,311+i*4.6,196,'#77593a',.8))
        +line(...L,304,64,blue,2)+line(...L,304,212,blue,2)+line(...L,334,214,blue,1.2,dash)+line(...R,336,64,red,2)+line(...R,336,212,red,2)+line(...R,306,214,red,1.2,dash)
        +eye(...L,'左眼',-72)+eye(...R,'右眼',-108)+text(200,140,'左眼看见左面',17,blue)+text(446,140,'右眼看见右面',17,red)+text(320,46,'书口',15)+text(320,302,'书脊',15)+line(320,286,320,218,ink,1));
    const A=[220,56],B=[460,56],C=[340,190],r=54;
    // Outer and inner tangent directions from each eye to the ball.
    const tangent=(p,s)=>{const dx=C[0]-p[0],dy=C[1]-p[1],d=Math.hypot(dx,dy),a=Math.atan2(dy,dx)+s*Math.asin(r/d);return t=>[p[0]+Math.cos(a)*t,p[1]+Math.sin(a)*t];};
    const touch=(p,s)=>tangent(p,s)(Math.sqrt((C[0]-p[0])**2+(C[1]-p[1])**2-r*r));
    const ends=(p,s,y=438)=>{const f=tangent(p,s),k=(y-p[1])/(f(1)[1]-p[1]);return f(k);};
    const al=ends(A,1),ar=ends(A,-1),bl=ends(B,1),br=ends(B,-1);
    const cross=(p,a,q,b)=>{const u=[a[0]-p[0],a[1]-p[1]],v=[b[0]-q[0],b[1]-q[1]],d=u[0]*v[1]-u[1]*v[0],t=((q[0]-p[0])*v[1]-(q[1]-p[1])*v[0])/d;return [p[0]+u[0]*t,p[1]+u[1]*t];};
    const D=cross(A,al,B,br);
    save('leonardo',680,460,'达·芬奇的图，球后只有一小块两眼都看不见',
        path(curve([touch(A,1),al,ar,touch(A,-1)])+'Z','none',0,'#28618f22')+path(curve([touch(B,1),bl,br,touch(B,-1)])+'Z','none',0,'#a6342622')
        +path(curve([touch(A,1),D,touch(B,-1)])+'Z',ink,1.6,'#6a6d6c')
        +line(...A,...al,blue,1.7)+line(...A,...ar,blue,1.7)+line(...B,...bl,red,1.7)+line(...B,...br,red,1.7)
        +circle(...C,r,brass,ink,2)+text(C[0],C[1]+7,'C',22,ink,it)+eye(...A,'',68)+eye(...B,'',112)+text(188,62,'A',20,blue,it)+text(492,62,'B',20,red,it)
        +dot(...D.map(n2),4,ink)+text(D[0]+18,D[1]+10,'D',20,ink,it)+text(340,454,'两眼都看不见的，只有灰色这一块',16));
    const night2=(x,side)=>{
        const cr=x+(side?89:109), bx=x+(side?146:206);
        return `<clipPath id="n${side}"><rect x="${x}" y="24" width="270" height="250"/></clipPath><g clip-path="url(#n${side})">`+rect(x,24,270,250,'#24384a','none')+circle(x+140,82,30,'#f4ecc9','none')
            +path(`M${x} 168Q${x+60} 128 ${x+130} 164T${x+270} 150V274H${x}Z`,'none',0,'#1c2a35')+path(`M${x} 214H${x+270}`,'#7893a0',1)+[0,1,2].map(i=>line(x+126-i*8,222+i*12,x+158+i*8,222+i*12,'#c9c8a5',1.6)).join('')
            +path(`M${cr-6} 236V70h12V236Z M${cr-28} 96h56v12h-56Z M${cr-20} 236h40v16h-40Z`,'#0f171d',1,'#8b8674')
            +path(`M${bx+66} 274Q${bx+44} 190 ${bx+10} 146M${bx+48} 214Q${bx+20} 208 ${bx-8} 184M${bx+34} 184Q${bx+38} 150 ${bx+58} 128`,'#0c1013',6)+'</g>'+rect(x,24,270,250,'none',ink,2);
    };
    save('elliot',640,316,'左右两幅夜景，三种远近的东西相对位置不同',night2(30,0)+night2(340,1)+text(165,302,'左眼',17)+text(475,302,'右眼',17));
    const lens=(x,y,w,h,side=0)=>side===0?path(`M${x-w} ${y}Q${x} ${y-h} ${x+w} ${y}Q${x} ${y+h} ${x-w} ${y}Z`,ink,1.8,glass)
        :path(side<0?`M${x} ${y}Q${x+w*.62} ${y-h*.62} ${x+w} ${y-h*.5}V${y+h*.5}Q${x+w*.62} ${y+h*.62} ${x} ${y}Z`:`M${x+w} ${y}Q${x+w*.38} ${y-h*.62} ${x} ${y-h*.5}V${y+h*.5}Q${x+w*.38} ${y+h*.62} ${x+w} ${y}Z`,ink,1.8,glass);
    const face=(x,y,c)=>oval(x,y,15,19,cream,c,1.6)+path(`M${x-15} ${y-6}Q${x} ${y-32} ${x+15} ${y-6}Q${x} ${y-15} ${x-15} ${y-6}`,c,1,c)+dot(x-5,y,1.8,c)+dot(x+5,y,1.8,c)+line(x-4,y+9,x+4,y+9,c,1.4);
    save('halflens',700,560,'透镜移动时像随之移动；两个半片把两幅肖像推到中间',
        [[-1,130],[0,350],[1,570]].map(([s,x])=>rect(x-60,34,120,10,brass,ink,1)+face(x,62,'#c0b59a')+face(n2(x-s*36),62,ink)+line(x,82,n2(x-s*16.3),150,blue,1.6)+line(n2(x-s*36),82,n2(x-s*16.3),150,blue,1.2,dash)+line(n2(x-s*16.3),150,x,206,blue,1.6)
            +lens(x+s*24,150,46,18)+eye(x,222,'',-90,14)+(s?arrow(x+s*24,178,x+s*50,178,red,1.8,7):'')+text(x,262,['透镜左移，像往右移','正中，像不动','透镜右移，像往左移'][s+1],15)).join('')
        +line(24,280,676,280,'#c8bda3',1.2)
        +rect(150,306,400,10,brass,ink,1)+face(240,336,blue)+face(460,336,red)+face(350,336,ink)+text(240,298,'A',18,blue,it)+text(460,298,'B',18,red,it)+text(350,298,'C',18,ink,it)
        +line(240,358,300.9,450,blue,1.8)+line(300.9,450,270,508,blue,1.8)+line(350,358,300.9,450,blue,1.4,dash)+line(460,358,399.1,450,red,1.8)+line(399.1,450,430,508,red,1.8)+line(350,358,399.1,450,red,1.4,dash)
        +lens(270,450,54,34,1)+lens(376,450,54,34,-1)+eye(270,526,'',-90,14)+eye(430,526,'',-90,14)+text(222,456,'右半片',15)+text(478,456,'左半片',15)+text(210,532,'左眼',15)+text(490,532,'右眼',15));
    save('box',560,420,'布儒斯特的透镜立体镜',
        path('M176 118L372 118L474 346L104 346Z',ink,2.4,'#c18b52')+path('M372 118L418 98L520 312L474 346Z',ink,2.4,'#95673a')+path('M176 118L224 98H418L372 118Z',ink,2.2,'#ddb581')
        +path('M206 176H342L374 260H176Z',ink,1.8,'#4a3928')+path('M206 176L190 128L362 128L342 176Z',ink,1.8,'#e3c08e')+text(190,170,'C',18,ink,it)+text(360,170,'D',18,ink,it)
        +[[244,96],[352,96]].map(([x,y],i)=>path(`M${x-24} ${y}V56A24 9 0 0 1 ${x+24} 56V${y}A24 9 0 0 1 ${x-24} ${y}Z`,ink,2,brass)+oval(x,56,24,9,'#e9d3a2')+oval(x,56,15,5.5,glass)+text(x,34,'LR'[i],19,ink,it)).join('')
        +path('M120 318H462',ink,5)+rect(18,300,152,8,cream,ink,1.5)+arrow(176,304,206,310,red,2)+text(94,290,'双眼图',15)+text(300,338,'S',18,ink,it));
    const circles=(x,s)=>circle(x,150,78,cream,ink,2)+circle(x+s*15,150,36,pale,ink,2)+dot(x,150,2,red);
    save('cone',720,320,'圆台的截面和两眼各自看见的两个圆',
        path('M96 48L132 104H204L240 48Z',ink,2.2,pale)+text(82,54,'A',16,ink,it)+text(254,54,'B',16,ink,it)+text(168,98,'顶',14)+text(168,42,'底',14)+text(148,98,'C',16,ink,it)+text(188,98,'D',16,ink,it)
        +[[124,blue],[212,red]].map(([x,c])=>[96,132,204,240].map((a,i)=>line(x,262,a,i%3?104:48,c,1.1)).join('')).join('')+eye(124,262,'L',-80)+eye(212,262,'R',-100)
        +circles(400,1)+circles(606,-1)+text(400,262,'左眼看见的',16,blue)+text(606,262,'右眼看见的',16,red));
    const wx=i=>70+i*80,hit=(e,wy,f)=>0;
    const l=[320,390],R2=[400,390],wallY=50,gap=80;
    // Each eye looks at the flower on the other side: the lines cross half way.
    const X=(a,b)=>{const t=(R2[0]-l[0])/((R2[0]-l[0])+(a-b));return [l[0]+(a-l[0])*t,l[1]+(wallY-l[1])*t];};
    const flowers=repeat(8,i=>group(wx(i)+10,wallY-14,repeat(5,j=>{const [a,b]=polar(7,j*72);return circle(a,b,5,'#d98a76',ink,.8);})+dot(0,0,4,brass)));
    const pts=[1,2,3,4,5].map(i=>X(wx(i+1)+10,wx(i)+10));
    assert(new Set(pts.map(p=>Math.round(p[1]))).size===1);
    save('wall',720,440,'两眼各看相邻的一朵花，视线在半路相交，墙就悬在那里',
        line(20,wallY,700,wallY,ink,4)+flowers+pts.map((p,i)=>i===2?'':line(...l,...p,blue,.8,dash)+line(...R2,...p,red,.8,dash)).join('')
        +line(...l,wx(4)+10,wallY,blue,2.2)+line(...R2,wx(3)+10,wallY,red,2.2)+line(150,n2(pts[0][1]),570,n2(pts[0][1]),teal,3,dash)
        +pts.map(p=>group(...p.map(n2),repeat(5,j=>{const [a,b]=polar(4.5,j*72);return circle(a,b,3.4,'#e6b0a2',teal,.8);}))).join('')
        +text(628,n2(pts[0][1])+6,'看见的墙',17,teal)+text(640,86,'真的墙',17)+eye(...l,'左眼')+eye(...R2,'右眼'));
    const el=[270,370],er=[410,370],my=190,m2=110;
    const hx=(e,x)=>e[0]+(x-e[0])*(370-my)/(370-m2);
    const targets=[-2,-1,0,1,2].map(i=>340+i*62);
    save('chair',680,420,'真藤座在 MN，看见的在它背后 mn',
        targets.map(x=>line(...el,x,m2,blue,1.4)+line(...er,x,m2,red,1.4)).join('')+line(110,my,570,my,ink,9)
        +targets.flatMap(x=>[hx(el,x),hx(er,x)]).map(x=>line(x-5,my,x+5,my,paper,9)).join('')+line(150,m2,530,m2,teal,3,dash)+targets.map(x=>dot(x,m2,4.5,teal)).join('')
        +text(94,196,'M',19,ink,it)+text(588,196,'N',19,ink,it)+text(134,116,'m',19,teal,it)+text(548,116,'n',19,teal,it)+text(340,78,'眼睛说在这里',17,teal)+text(94,226,'手摸到的',15)+eye(...el,'左眼')+eye(...er,'右眼'));
    save('ghost',700,360,'女子只在曝光末尾走进来，照片上便半透明',
        rect(40,30,390,250,'#e5dac0',ink,2)+line(40,220,430,220,'#a99a78',1.4)
        +group(300,112,circle(0,0,16,'#7d8b8d','none')+path('M-14 20Q0 12 14 20L22 72L46 160H-46L-22 72Z','none',0,'#7d8b8d')+path('M-14 26L-44 78M14 26L38 80','#7d8b8d',7),0,1).replace('<g ','<g opacity=".42" ')
        +rect(120,186,230,12,brass,ink,1.8)+line(140,198,128,266,ink,5)+line(330,198,342,266,ink,5)+[[92,'#655447'],[378,'#544c5b']].map(([x,c])=>circle(x,132,17,c,ink,1)+path(`M${x-24} 226Q${x-28} 158 ${x} 154Q${x+28} 158 ${x+24} 226Z`,ink,1,c)).join('')
        +[190,215,250].map((x,i)=>group(x,181,rect(-8,-5,16,10,cream,ink,1),i*14-12)).join('')
        +text(570,72,'一张照片里的时间',16)+text(570,110,'牌桌和客人',15)+rect(464,120,212,20,teal,'none')+text(570,176,'白衣女子',15)+rect(464,186,212,20,'none',ink,1)+rect(636,186,40,20,red,'none')+text(464,232,'打开',14,ink,left)+text(676,232,'关上',14,ink,right)+text(235,316,'站的时间短，后面的东西就透了出来',16));
}

function helmholtz() {
    const save=volume('helmholtz-vision');
    const tree=(x,y,s,flip=1)=>group(x,y,path(`M-4 0L-2 -${34}H2L4 0Z`,ink,1,'#77593a')+circle(0,-48,19,'#6f9a72',ink,1.2)+circle(-12,-36,12,'#6f9a72',ink,1)+circle(13,-37,12,'#6f9a72',ink,1),0,s).replace(/scale\(([^)]+)\)/,`scale(${s} ${s*flip})`);
    save('camera',720,330,'照相师暗箱的剖面',
        tree(56,246,1.7)+path('M196 84H410V96H208V230H410V242H196Z',ink,1.8,'#a57d4d')+path('M340 66H610V78H352V84H340Z M340 260H610V248H352V242H340Z',ink,1.8,'#c59b63')+line(610,66,610,260,ink,2)
        +path('M140 128H208V136H140ZM140 190H208V198H140Z',ink,1.4,brass)+path('M160 136Q148 163 160 190Q172 163 160 136Z',ink,1.6,glass)+path('M192 136Q182 163 192 190Q202 163 192 136Z',ink,1.6,glass)
        +rect(548,84,9,158,glass,ink,1.6)+tree(544,122,.86,-1)
        +[[56,130,548,206],[56,246,548,122]].map(([a,b,c,d])=>line(a,b,176,163,blue,1.2,dash)+line(176,163,c,d,blue,1.2,dash)).join('')
        +circle(178,214,8,brass,ink,1.4)+line(178,206,178,198,ink,2)+text(178,240,'r',18,ink,it)+text(130,120,'h',18,ink,it)+text(214,120,'i',18,ink,it)+text(270,72,'a',18,ink,it)+text(470,54,'b',18,ink,it)+text(574,170,'g',18,ink,it)+text(552,290,'毛玻璃',15)+text(168,292,'透镜',15));
    const cx=330,cy=190,R=138;
    save('eye',680,380,'人眼的水平剖面图',
        (()=>{ const a=40,[x1,y1]=polar(R,180-a,cx,cy),[x2,y2]=polar(R,180+a,cx,cy);
            const ball=(r,c,w)=>{const [p,q]=polar(r,180-a,cx,cy),[u,v]=polar(r,180+a,cx,cy);return path(`M${p} ${q}A${r} ${r} 0 1 0 ${u} ${v}`,c,w);};
            return path(`M${x1} ${y1}A${R} ${R} 0 1 0 ${x2} ${y2}Q${x2-68} ${cy} ${x1} ${y1}Z`,'none',0,'#eef4f2')+path('M452 208L520 236V262L440 232Z',ink,1.6,'#e5cd96')
                +ball(R,'#d9d0ba',13)+ball(R+7,ink,1.6)+ball(R-8,'#6b3c31',5)+ball(R-14,'#d8a24c',4)
                +path(`M${x1} ${y1}Q${x2-68} ${cy} ${x2} ${y2}`,ink,2)+path(`M${x1+10} ${y1}Q${x2-52} ${cy} ${x2+10} ${y2}`,ink,1.6); })()
        +path('M234 116L243 162M234 264L243 218',blue,8)+path('M228 110Q250 108 258 128L240 134ZM228 270Q250 272 258 252L240 246Z',ink,1.4,'#b56b56')+oval(262,190,20,46,glass)+repeat(3,i=>oval(262,190,15-i*4,38-i*9,'none','#8ba9ad',1))
        +path('M252 128L262 144M252 252L262 236',ink,1.6)+line(150,190,468,190,'#978e79',1,dash)
        +[['C','角膜',120,92,198,160],['I','虹膜',120,56,236,136],['L','晶状体',330,120,276,174],['Cc','睫状肌',196,34,246,114],['S','巩膜',520,70,443,103],['Ch','脉络膜',566,136,456,148],['O','视神经',574,270,512,250]].map(([a,b,x,y,u,v])=>text(x,y,a,18,red,it)+text(x+(a.length>1?34:30),y,b,14,ink,left)+line(x+8,y+6,u,v,'#77715e',1)).join('')
        +text(300,300,'**',18,red,it)+text(312,298,'睫状小带',14,ink,left)+line(292,288,259,246,'#77715e',1)+text(120,300,'光从这边来',15)+arrow(70,190,136,190,teal,2)+text(484,186,'中央凹',14,ink,left)+text(360,226,'玻璃体',15,'#6d8584'));
    const pit=(y,d)=>`M40 ${y}C200 ${y} 240 ${y} 300 ${y+d*.7}Q340 ${y+d} 380 ${y+d*.7}C440 ${y} 480 ${y} 640 ${y}`;
    save('fovea',680,320,'中央凹的切面',
        [[60,120,'#ecd7a3'],[92,96,'#dcb983'],[124,69,'#c8d8cf'],[156,42,'#d7b2a0']].map(([y,d,c])=>path(pit(y,d)+'V204H40Z',ink,1.1,c)).join('')
        +repeat(76,i=>{const x=44+i*8,q=Math.abs(x-340)<74;return q?rect(x,202,2.7,54,blue,'none')+rect(x+4,202,2.7,54,blue,'none'):i%4===0?path(`M${x} 256V220Q${x+3} 206 ${x+6} 220V256Z`,blue,.8,blue):line(x+3,206,x+3,256,'#8a8478',2.6);})
        +rect(40,257,600,18,'#4a342c','none')+[290,340,390].map(x=>arrow(x,16,x,x===340?168:148,brass,2.2)).join('')+text(484,42,'光',18,brass)+text(100,50,'神经纤维和血管',15,ink,left)+text(340,302,'细密的视锥',17,blue)+text(118,302,'视杆与视锥相间',15));
    const eyeball=(x,y,r)=>circle(x,y,r,'#eef4f2',ink,2.2)+path(`M${x-r*.82} ${y-r*.57}Q${x-r*1.42} ${y} ${x-r*.82} ${y+r*.57}`,ink,2,'#eef4f2')+oval(x-r*.62,y,r*.15,r*.42,glass);
    save('rays',720,330,'两个物点分别会聚在视网膜的两点',eyeball(540,165,118)
        +[['A',52,84,blue,'a',222],['B',52,246,red,'b',108]].map(([s,x,y,c,e,ey])=>{const ex=540+Math.sqrt(118**2-(ey-165)**2);return [-32,0,32].map(d=>path(`M${x} ${y}L${466} ${165+d}L${n2(ex)} ${ey}`,c,1.7)).join('')+dot(x,y,6,c)+text(x-20,y+6,s,21,c,it)+dot(n2(ex),ey,5,c)+text(ex+18,ey+7,e,21,c,it);}).join(''));
    save('lens-star',360,360,'晶状体正面，纤维沿六条射线排列',circle(180,180,142,glass,ink,2.4)
        +repeat(6,i=>group(180,180,repeat(11,j=>{const q=12+j*11.4;const [a,b]=polar(q,-60),[c,d]=polar(q,0);return path(`M${a} ${b}Q${n2((q+13)*Math.cos(-Math.PI/6)*1.06)} ${n2((q+13)*Math.sin(-Math.PI/6)*1.06)} ${c} ${d}`,'#7ea1a6',1.1);})+line(0,0,126,0,ink,2.6),i*60)));
    const branch=(x,y,a,len,w,n)=>{const [u,v]=polar(len,a,x,y),[p,q]=polar(len*.5,a+(n%2?16:-16),x,y);return path(`M${n2(x)} ${n2(y)}Q${p} ${q} ${u} ${v}`,'#a63426',n2(w))+(n?branch(u,v,a-24,len*.72,w*.66,n-1)+branch(u,v,a+22,len*.66,w*.66,n-1):'');};
    save('fundus',420,400,'从里面看眼底',`<clipPath id="fund"><circle cx="210" cy="190" r="158"/></clipPath>`+circle(210,190,164,'#e8a878',ink,2.4)+'<g clip-path="url(#fund)">'
        +[-104,-62,58,108,-150,152].map((a,i)=>branch(268,186,a,i>3?46:62,i>3?3.6:6,4)).join('')+'</g>'+circle(154,192,17,'#c97945','none')+circle(154,192,5,'#8d4928','none')+circle(268,186,22,'#fae9bb',ink,1.6)+text(96,196,'黄斑',15)+line(114,192,136,192,ink,1)+text(268,376,'视神经入口，盲点',15)+line(268,360,268,210,ink,1));
    save('mixing',640,360,'平板玻璃把两种色光合到一起',rect(40,280,560,10,brass,ink,1.2)+rect(316,90,8,190,glass,ink,1.8)+oval(208,274,52,8,'#e2bc33',ink,1.4)+oval(432,274,52,8,'#36659e',ink,1.4)
        +arrow(208,268,316,170,'#c49a18',3)+path('M432 268L324 176',blue,3)+arrow(316,170,170,46,'#c49a18',3)+path('M316 180L164 52',blue,2.4)+eye(148,34,'',38)+text(110,42,'o',19,ink,it)+text(338,84,'p',19,ink,it)+text(208,314,'g　黄',17)+text(432,314,'b　蓝',17)+line(316,170,436,268,'#b7a981',1.1,dash)+text(500,120,'两束光走到',16)+text(500,144,'同一条路上',16));
    const V=[[320,30],[108,376],[532,376]],[T,Bl,Br]=V;
    save('triangle',640,420,'圆角的颜色图套在三种基本感觉的三角形里',path(curve(V)+'Z',ink,1.6,'none',dash)
        +path('M174 330C196 262 262 124 308 92Q326 82 342 104C382 172 440 268 466 326Q470 344 448 344L196 350Q170 350 174 330Z',ink,2.4,'#f0ead6')
        +[[190,334,'#7a3f98','紫',30,-14],[318,96,'#3b9150','绿',2,28],[456,334,'#c33b2c','红',-30,-14],[238,214,'#3275b4','蓝',28,0],[402,212,'#e0c12f','黄',-28,0],[322,348,'#a93585','紫红',0,-26]].map(([x,y,c,s,a,b])=>circle(x,y,13,c,ink,1.2)+text(x+a,y+b+5,s,17)).join('')
        +circle(322,254,16,'#fff',ink,1.8)+text(322,290,'白',16)+text(320,22,'绿的感觉',14,teal)+text(98,398,'紫的感觉',14,teal)+text(540,398,'红的感觉',14,teal));
    const ex=[148,212];
    save('stereoscopes',760,370,'两种立体镜',
        rect(24,60,8,190,cream,ink,2)+rect(328,60,8,190,cream,ink,2)+line(180,120,112,188,ink,6)+line(180,120,248,188,ink,6)
        +path(`M32 154H146V318`,blue,2.2)+path(`M328 154H214V318`,red,2.2)+line(146,154,146,34,blue,1.4,dash)+line(214,154,214,34,red,1.4,dash)+rect(118,26,124,8,'none',teal,1.8)+eye(146,326,'',-90,14)+eye(214,326,'',-90,14)
        +text(50,80,'g',18,ink,it)+text(310,80,'l',18,ink,it)+text(104,206,'a',18,ink,it)+text(258,206,'b',18,ink,it)+text(180,364,'惠斯通',17)
        +path('M452 48H708L650 292H510Z',ink,2.2,'#e4c797')+rect(456,48,248,8,cream,ink,1.6)+line(580,56,580,226,ink,3)+text(594,140,'S',18,ink,it)
        +path('M566 262H518V280Q544 286 566 266Z',ink,1.6,glass)+path('M594 262H642V280Q616 286 594 266Z',ink,1.6,glass)+text(494,282,'L',18,ink,it)+text(668,282,'R',18,ink,it)
        +path('M516 56L546.5 271L540 316',blue,2.2)+path('M644 56L613.5 271L620 316',red,2.2)+line(546.5,271,580,40,blue,1.3,dash)+line(613.5,271,580,40,red,1.3,dash)+dot(580,36,6,teal)+eye(540,326,'',-90,14)+eye(620,326,'',-90,14)+text(580,364,'布儒斯特',17));
}

const white='#f7f0dc';
const rowBars=(x,y,w,rows,h=13,gap=20)=>rows.map(([segs,hatched],i)=>segs.map(([a,b])=>rect(n2(x+a*w),y+i*gap,n2((b-a)*w),h,hatched?bar:white,white,.7)).join('')).join('');
const cyc=(start,len,n)=>[...Array(n+1)].map((_,i)=>[(i+start-(start+0>0?1:0))/n,(i+start-(start>0?1:0)+len)/n]).map(([a,b])=>[Math.max(0,a),Math.min(1,b)]).filter(([a,b])=>b>a);

function marey() {
    const save=volume('marey');
    const px=t=>70+t*50;
    save('lines',700,200,'三件事的长短和先后',[['甲',2,10,teal],['乙',6,11,red],['丙',5,8.25,brass]].map(([s,a,b,c],i)=>line(px(a),40+i*32,px(b),40+i*32,c,7)+text(px(a)-24,46+i*32,s,18)).join('')
        +line(px(0),142,px(11),142,ink,2)+repeat(12,i=>line(px(i),130,px(i),142,ink,1.8)+text(px(i),164,i,16))+text(660,164,'时',16)+text(px(5.5),190,'时刻的尺子',15));
    const zig=[];
    save('walker',720,300,'气囊鞋、空气管和记录器',
        path('M60 176Q70 126 118 120L138 60H190L184 128Q240 150 274 168Q292 180 286 194H62Q54 190 60 176Z',ink,2,'#f1dfc0')+path('M52 194H292Q300 222 280 226H64Q46 220 52 194Z',ink,2,'#5b5a57')+path('M84 202H262V216H84Z',ink,1,'#e7eef0')
        +path('M84 210C20 212 24 110 80 80S330 40 392 150',teal,5)+path('M84 210C20 212 24 110 80 80S330 40 392 150','#d6ebeb',2)+text(172,250,'橡皮鞋底，里面是空的',16)+text(300,60,'空气管',16,teal)
        +path('M384 150H466V176H384Z',ink,2,brass)+path('M384 150Q425 136 466 150',ink,2.6)+line(425,143,425,118,ink,2.4)+line(392,120,596,112,ink,3)+dot(392,120,4)+text(425,200,'杠杆鼓',16)
        +rect(588,60,88,160,night,ink,2,6)+oval(632,60,44,10,'#39434a',ink,2)+repeat(5,i=>rect(600,84+i*26,64,6,i%2?'#4a5559':white,'none'))+text(632,248,'转动的滚筒',16)+arrow(654,40,610,40,red,2)+arrow(172,286,172,262,'#77715e',1.5));
    const panel=(x,y,w,h)=>rect(x,y,w,h,night,ink,1.6);
    const gaits2=[['平地走',.52,3],['上楼梯',.64,3],['跑　步',.36,4],['快　跑',.26,4]];
    save('steps',700,290,'人的四种步法',panel(116,16,560,250)+gaits2.map(([s,d,n],i)=>text(60,48+i*62,s,18)+rowBars(128,30+i*62,536,[[cyc(0,d,n),false],[cyc(.5,d,n),true]],14,18)).join(''));
    const phases={溜蹄:0,慢步:.25,快步:.5};
    save('gaits',720,360,'马的三种步态',panel(110,14,590,300)+Object.entries(phases).map(([s,lead],i)=>text(54,66+i*98,s,20)+rowBars(150,28+i*98,536,[[cyc(0,.54,3),false],[cyc(.5,.54,3),true],[cyc((1-lead)%1,.54,3),false],[cyc((1.5-lead)%1,.54,3),true]],13,18)
        +text(130,46+i*98,'前',14,white)+text(130,82+i*98,'后',14,white)).join('')+rect(230,328,36,14,white,ink,1)+text(290,341,'右蹄',15,ink)+rect(360,328,36,14,bar,ink,1)+text(420,341,'左蹄',15,ink));
    const G={后左:[0,.38],前左:[.2,.62],后右:[.2,.62],前右:[.4,.8]}, order=['前右','前左','后右','后左'];
    const count=t=>order.filter(k=>G[k][0]<=t&&t<G[k][1]).length, cuts=[0,.2,.38,.4,.62,.8,1];
    const states=cuts.slice(0,-1).map((a,i)=>[a,cuts[i+1],count((a+cuts[i+1])/2)]).filter(([a,b])=>b-a>.03);
    // The first two contacts overlap, so three feet carry the body before the leading foot lands.
    const g3=[[0,.36],[.18,.62],[.18,.62],[.46,.8]], hoof=['左后','左前','右后','右前'];
    const cut=[0,.18,.36,.46,.62,.8,1], load=cut.slice(0,-1).map((a,i)=>g3.filter(([p,q])=>p<=a+.01&&a+.01<q).length);
    assert.deepEqual(load,[1,3,2,3,1,0]);
    const gx=t=>140+t*520;
    save('gallop',700,280,'三拍跑步一步里蹄子的着地与支撑数',panel(130,16,540,158)+g3.map(([a,b],i)=>text(82,52+i*34,hoof[i],17)+rect(gx(a),36+i*34,(b-a)*520,20,i===0||i===1?bar:white,white,.8)).join('')
        +cut.map(t=>line(gx(t),16,gx(t),232,'#b9a77d',1,dash)).join('')+load.map((n,i)=>text(gx((cut[i]+cut[i+1])/2),208,n,26,n?ink:red,bold)).join('')+text(82,206,'撑着的',15)+text(gx(.9),232,'腾空',15,red)
        +[['第一声',0],['第二声',.18],['第三声',.46]].map(([s,t])=>text(gx(t)+30,260,s,15,teal)+line(gx(t),250,gx(t),236,teal,3)).join(''));
    const notes=[[0,.07,4],[.08,.04,5,1],[.13,.04,6],[.18,.1,7],[.18,.1,2],[.3,.05,6],[.36,.05,5,1],[.42,.12,4],[.42,.12,0],[.56,.04,3],[.61,.04,4],[.66,.04,5,1],[.71,.14,8],[.71,.14,4],[.87,.12,6],[.87,.12,2]];
    save('organ',700,210,'键盘自己写下的乐谱',panel(20,18,660,150)+repeat(5,i=>line(20,60+i*18,680,60+i*18,'#c9c0a4',1))+notes.map(([t,d,p,half])=>{const y=141-p*9,x=36+t*620,w=d*620;return half?rect(n2(x),y-4,n2(w),2.5,white,'none')+rect(n2(x),y+2,n2(w),2.5,white,'none'):rect(n2(x),y-4,n2(w),8,white,'none');}).join('')+arrow(280,192,420,192,teal,2)+text(470,198,'时间',16));
    save('dial',400,400,'计时钟面，指针的一串位置',rect(10,10,380,380,'#c8b893',ink,1.6)+circle(200,200,178,night,ink,2)+repeat(18,i=>{const [a,b]=polar(172,i*20-90,200,200),[c,d]=polar(150,i*20-90,200,200);return line(a,b,c,d,white,4);})
        +repeat(12,i=>group(200,200,path('M-2 0L-4 -96L-9 -100L0 -132L9 -100L4 -96L2 0Z',white,.6,white),i*24-20))+circle(200,200,11,white,ink,1));
    const arc=t=>[60+t*580,130-420*t*(1-t)*.24*4*.62];
    const arc2=(t,y)=>[60+t*580,y-90*4*t*(1-t)];
    save('ball',700,290,'发亮的球的轨迹，一条连续，一条断续',rect(20,16,660,258,night,ink,2)+path(curve(sample(80,t=>arc2(t,136))),white,4)+sample(26,t=>dot(...arc2(t,244).map(n2),5,white)).join(''));
    save('tradeoff',720,470,'球、人、马各能拍下多少个像',rect(20,14,680,112,night,ink,1.6)+sample(24,t=>dot(n2(52+t*616),n2(104-68*4*t*(1-t)),5,white)).join('')
        +rect(20,140,680,146,night,ink,1.6)+[0,1,2,3].map(i=>runner(122+i*158,208,i*1.35+.4,{color:white,stride:22,lean:3,size:.98})).join('')
        +rect(20,300,680,156,night,ink,1.6)+repeat(9,i=>'<g opacity=".42">'+horse(200+i*42,374,i*.8,.3,{size:1.18,color:white,far:'#8d938f'})+'</g>'));
    const cyc2=30, stick=i=>{
        const x=64+i*19,y=96-5*Math.cos(i*TAU/12*2),f=i*TAU/13, a=38*Math.sin(f)+5,b=8+48*Math.max(0,Math.cos(f-.35))**1.5;
        const at=(p,g,r)=>polar(r,90-g,...p), knee=at([x,y],a,46), foot=at(knee,a-b,46), toe=at(foot,a-b+78,13), sh=at([x,y],172,52), arm=36*Math.sin(f+Math.PI)-4, el=at(sh,arm,26), ha=at(el,arm+68,24);
        return path(curve([[x,y],knee,foot,toe]),white,1.7)+path(curve([sh,el,ha]),'#d9b76d',1.4)+dot(...at([x,y],172,72),3,white);
    };
    save('velvet',720,250,'黑丝绒上的亮线连拍成一把折扇',rect(16,10,688,230,night,ink,1.6)+repeat(cyc2,i=>stick(i))+repeat(8,i=>rect(56+i*76,222,38,6,white,'none')));
    save('stanford',720,340,'马踢断电线，打开对应的快门（俯视图）',rect(20,60,680,120,'#dbc79b',ink,1.6)+rect(20,24,680,20,cream,ink,1.6)+text(360,16,'白色斜屏',14)+repeat(10,i=>{const x=90+i*60,broken=i<5;
        return (broken?line(x,60,x,92,red,2)+line(x,180,x,150,red,2)+line(x,92,x+8,100,red,2)+line(x,150,x+8,140,red,2):line(x,60,x,180,ink,1.8))+line(x,180,x,240,broken?red:ink,1.8)+rect(x-17,240,34,30,broken?pale:'#7c6b56',ink,1.6)+path(`M${x-9} 240V230H${x+9}V240Z`,ink,1.4,brass)+(broken?circle(x,255,6,cream,red,2):line(x-7,255,x+7,255,cream,3))+text(x,290,i+1,14);})
        +oval(290,120,52,15,'#6b4a30',ink,1.4)+path('M336 112Q360 112 378 116L388 120L378 124Q360 128 336 128Z',ink,1.4,'#6b4a30')+path('M238 120Q220 116 212 124',ink,3)+arrow(410,120,450,120,red,2.4)+text(230,322,'线断了，快门已开',16,red)+text(536,322,'线还在，快门关着',16));
    const plate=(x,y,r)=>circle(x,y,r,'#3b4043',ink,2)+repeat(12,i=>{const [a,b]=polar(r*.76,i*30-90,x,y);return group(a,b,rect(-13,-11,26,22,white,ink,.8),i*30)+gull(a,b,i/12*TAU,{size:.24,color:ink,fill:'#555'});})+circle(x,y,r*.24,brass,ink,1.6)+dot(x,y,4);
    save('gun',740,340,'照相枪的侧面和里面的感光板',path('M20 86H280V116H20Z',ink,2.2,'#6b7378')+rect(14,80,26,42,brass,ink,2)+line(280,101,300,101,ink,10)+rect(296,58,92,92,'#4d5559',ink,2.4,8)+circle(342,104,36,'#6b7378',ink,1.8)+repeat(6,i=>line(342,104,...polar(32,i*60,342,104),ink,1.2))
        +path('M386 92L440 96Q470 100 520 134L528 190L488 200Q466 148 424 136L386 134Z',ink,2.2,'#9b6a3c')+path('M352 150Q356 178 378 176Q394 170 390 140',ink,2.4)+path('M368 146L362 166',ink,4)+text(150,70,'枪管，内有镜头',16)+text(342,42,'枪膛',16)+text(376,204,'扳机',16)
        +plate(638,206,88)+line(388,104,612,122,'#8c8060',1.2,dash)+text(638,326,'感光板，一秒停十二次',16));
    save('film',700,350,'胶片从供片轴走到收片轴，在窗口后面停一停',rect(60,20,580,170,'#ead9b1',ink,2.2,6)
        +[[150,80,46],[550,80,34]].map(([x,y,r])=>circle(x,y,r,'#5a5f60',ink,2)+repeat(Math.floor(r/8),i=>circle(x,y,r-6-i*7,'none','#aeb4b2',1))+circle(x,y,9,brass,ink,1.6)).join('')
        +path('M104 88V150Q106 166 126 166H574Q584 164 584 150V84',red,3)+rect(322,150,56,10,brass,ink,1.6)+line(350,150,350,122,ink,3)+text(350,112,'压板',15)+rect(60,186,262,8,ink,'none')+rect(378,186,262,8,ink,'none')
        +rect(236,218,228,9,grey,ink,1.6)+rect(334,216,32,13,paper,'none')+circle(236,222,5,brass,ink,1.4)+text(180,228,'圆盘快门',15)+path('M322 250Q350 238 378 250Q350 262 322 250Z',ink,1.8,glass)+path('M310 238V286M390 238V286',ink,3)+text(424,258,'镜头',15)
        +path('M334 330L326 252L346 170M366 330L374 252L354 170',brass,1.8)+text(150,146,'满轴',14)+text(530,140,'收片轴',14)+arrow(196,176,250,176,red,1.8)+text(350,346,'光',16,brass));
    save('blur',640,300,'左格胶片未停，右格胶片停了',rect(30,20,270,240,'#d9d2bd',ink,2)+rect(340,20,270,240,'#d9d2bd',ink,2)+repeat(9,i=>'<g opacity=".13">'+runner(130+i*8,140,.9,{size:1.25,color:'#33363a'})+'</g>')+runner(470,140,.9,{size:1.25,color:'#33363a'})+text(165,286,'没有停',17)+text(475,286,'停了一下',17));
    const body=(x,y,leg1,leg2,lean)=>{const at=(p,g,r)=>polar(r,90-g,...p),hip=[x,y],sh=at(hip,180-lean,78),hd=at(hip,180-lean,108),k1=at(hip,leg1[0],58),f1=at(k1,leg1[1],58),k2=at(hip,leg2[0],58),f2=at(k2,leg2[1],56);
        const L=(p,w,c=ink)=>path(curve(p),c,w); return [L([hip,k2,f2,at(f2,leg2[1]+80,18)],9,'#7d756a')+L([hip,sh],16)+L([hip,k1,f1,at(f1,leg1[1]+84,18)],10)+L([sh,at(sh,-52,38),at(at(sh,-52,38),30,34)],7)+L([sh,at(sh,46,38),at(at(sh,46,38),132,34)],7,'#7d756a')+circle(...hd,17,ink,ink),f1];};
    const [sa,fa]=body(170,190,[1,-1],[-28,-100],4),[sb,fb]=body(480,190,[-42,-62],[62,-26],24);
    save('runners',680,370,'雕像上的跑步和照片里的跑步',line(30,316,320,316,'#a18f68',2)+line(356,316,650,316,'#a18f68',2)+sa+sb+line(172,120,172,330,red,1.8,dash)+line(500,120,500,330,red,1.8,dash)+circle(172,176,8,red,cream,1.5)+circle(500,176,8,red,cream,1.5)+text(175,354,'站得稳稳当当',17)+text(503,354,'重心已在脚的前面',17));
    const armOf=(x,up,low,s)=>group(x,82,path(`M6 6Q62 ${-10-up} 108 26L150 -48L170 -38L132 58Q122 70 104 62Q52 ${66+low} 6 48Z`,ink,2,'#e8c39c')+(up?path(`M24 6Q62 ${-6-up} 96 24Q60 30 24 6Z`,red,1.6,'#d98a76'):'')+(low?path(`M24 48Q60 ${62+low} 98 54Q60 38 24 48Z`,blue,1.6,'#9fbbd0'):'')+circle(166,-52,17,'#e8c39c',ink,2)+text(80,142,s,17));
    save('arms',720,240,'同样弯着的手臂，三种打算',armOf(24,24,0,'正在弯')+armOf(260,0,22,'正在伸')+armOf(496,24,22,'伸出去就要收回'));
    const lem=(cx2,cy2,a,b,rot=0)=>sample(90,t=>{const u=t*TAU,x=a*Math.sin(u),y=b*Math.sin(2*u),r=rot*Math.PI/180;return [cx2+x*Math.cos(r)-y*Math.sin(r),cy2+x*Math.sin(r)+y*Math.cos(r)];});
    const wasp=(x,y,s=1)=>group(x,y,oval(0,46,21,38,'#d9a433',ink,2)+[24,40,56,70].map(v=>path(`M${-Math.sqrt(Math.max(0,1-((v-46)/38)**2))*21} ${v}Q0 ${v+7} ${Math.sqrt(Math.max(0,1-((v-46)/38)**2))*21} ${v}`,ink,6)).join('')+oval(0,-4,19,17,'#54402c',ink,2)+oval(0,-28,16,12,'#d9a433',ink,2)+oval(-10,-30,5,8,ink)+oval(10,-30,5,8,ink)+path('M-6 -38Q-14 -56 -28 -58M6 -38Q14 -56 28 -58',white,2)+path('M-14 8L-44 34L-50 62M14 8L44 34L50 62M-12 14L-28 58M12 14L28 58',white,2),0,s);
    save('wasp',560,330,'翅尖贴金的黄蜂画出两个 8 字',rect(14,12,532,306,night,ink,2)+[-1,1].map(s=>'<g opacity=".3">'+repeat(11,i=>{const p=lem(280+s*150,140,98,30,s*76)[i*8];return path(`M${280+s*16} 146Q${n2((280+p[0])/2)} ${n2((p[1]+146)/2-22)} ${n2(p[0])} ${n2(p[1])}Q${n2((280+p[0])/2)} ${n2((p[1]+146)/2+20)} ${280+s*16} 146Z`,white,.9,'#9cb1b066');})+'</g>'+path(curve(lem(280+s*150,140,98,30,s*76)),'#ffd66b',4)).join('')+wasp(280,150,1.05));
    const L8=lem(290,170,120,56,90), arrows=[8,30,54,76].map(i=>arrow(...L8[i],...L8[i+2],red,2.4,11)).join('');
    save('rod',560,340,'熏黑的玻璃丝伸进 8 字',path(curve(L8),teal,3)+arrows+(()=>{const [x,y]=L8[16];return line(520,y,x-6,y,'#22282b',10)+rect(n2(x-6),n2(y-5),36,4.5,cream,ink,.8)+arrow(x+14,y-46,x+14,y-12,red,2)+text(470,y-18,'熏黑的玻璃丝',16)+text(x+70,y+32,'这一面的烟擦掉了',15,red,left);})());
    const foil=(x,y,s)=>path(`M${x} ${y}Q${x-s*46} ${y+18} ${x-s*104} ${y+62}`,'#5a8c93',7)+circle(x,y,9,brass,ink,2)+arrow(x+s*20,y-4,x+s*86,y-4,ink,2.2)+[0,1,2].map(i=>arrow(x-s*(34+i*26)+s*18,y+38+i*17,x-s*(34+i*26)-s*2,y+76+i*17,'#8fa6a8',1.5,6)).join('');
    save('scull',700,270,'翅膀朝两边扇时软膜都拖在后面',foil(190,76,1)+foil(500,76,-1)+text(190,40,'往右扇',17)+text(500,40,'往左扇',17)+arrow(345,204,345,120,red,4,14)+text(345,232,'两次都得到同一方向的推力',17,red)+text(236,112,'硬脉',14,ink)+text(56,170,'软膜',14,'#3f7279'));
    save('carousel',440,440,'蜻蜓拖着麦秆转圈，翅尖画出波浪',rect(12,12,416,416,'#d6c49a',ink,2)+circle(220,220,184,night,ink,2)+circle(220,220,128,'#d6c49a',ink,2)+path(curve(sample(720,t=>polar(156+17*Math.sin(t*28*TAU),t*330-150,220,220))),'#ffd66b',2.6)
        +(()=>{const [a,b]=polar(152,-168,220,220),[c,d]=polar(96,12,220,220);return line(a,b,c,d,brass,5)+circle(c,d,12,grey,ink,1.6)+circle(220,220,7,cream,ink,2)+group(a,b,oval(0,0,7,30,'#4c8d86',white,1.2)+circle(0,-34,7,'#4c8d86',white,1.2)+[-1,1].map(s=>oval(s*22,-14,20,5,'#dbe8e6aa',white,1,s*-12)+oval(s*22,0,19,5,'#dbe8e6aa',white,1,s*12)).join(''),10);})()+arrow(...polar(112,-150,220,220),...polar(112,-108,220,220),red,2.4));
    save('zootrope',600,400,'走马盘',oval(300,250,212,64,'#4b4038',ink,2.4)+path('M88 128V250A212 64 0 0 0 512 250V128',ink,2.4,'#5d5046')+oval(300,128,212,64,'#e6d3a7',ink,2.4)+'<clipPath id="in"><ellipse cx="300" cy="128" rx="210" ry="62"/></clipPath><g clip-path="url(#in)">'
        +path('M88 128A212 64 0 0 1 512 128V196A212 64 0 0 0 88 196Z',ink,1.4,cream)+repeat(9,i=>{const a=198+i*18,[c,s]=[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];return gull(n2(300+c*192),n2(150+s*54),i/9*TAU,{size:.52,color:ink,fill:'#c9d8da'});})+'</g>'+oval(300,128,212,64,'none',ink,2.4)
        +repeat(9,i=>{const a=162-i*18,c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return path(`M${n2(300+c*212)} ${n2(142+s*64)}v44`,'#e9dcb8',n2(1.6+3.4*s));})
        +rect(290,314,20,42,brass,ink,2)+rect(214,356,172,18,brass,ink,2,5)+path('M424 330Q360 350 300 350',red,0)+arrow(196,346,120,316,red,2.6)+text(530,214,'竖缝',16)+line(510,208,456,200,'#77715e',1));
    const strip=(y,part,shift)=>rect(40,y,640,110,cream,ink,1.8)+repeat(5,i=>{const x=112+i*124;const f=i/5*TAU;return horse(x,y+44,f,0,{size:.68,part,color:part==='front'?'#5b4632':red,far:part==='front'?'#b3a088':'#dba294'})+(part==='front'?rect(x-50,y+8,48,94,'#ded6c4',ink,1.2):'');});
    save('cut-horse',720,290,'前半身的纸带和后半身的纸带',strip(18,'front')+strip(154,'hind')+text(20,78,'上',16)+text(20,214,'下',16)+arrow(300,280,420,280,red,2.6)+text(500,286,'往前推一格',16,red));
}

function plateau() {
    const save=volume('plateau');
    const ring=(n,r1,r2)=>repeat(n,i=>{const a=i*360/n,b=a+180/n;const [p,q]=polar(r1,a,210,210),[u,v]=polar(r2,a,210,210),[s,t]=polar(r2,b,210,210),[w,z]=polar(r1,b,210,210);return path(`M${p} ${q}L${u} ${v}A${r2} ${r2} 0 0 1 ${s} ${t}L${w} ${z}A${r1} ${r1} 0 0 0 ${p} ${q}Z`,ink,.5,ink);});
    const turn=(r,a,b,c)=>{const [x,y]=polar(r,a,210,210),[u,v]=polar(r,b,210,210),s=b>a?1:0;const [p,q]=polar(r,b-(b>a?3:-3),210,210);return path(`M${x} ${y}A${r} ${r} 0 0 ${s} ${u} ${v}`,c,3.4)+arrow(p,q,u,v,c,3.4,12);};
    save('bands',420,420,'法拉第的圆盘',circle(210,210,196,cream,ink,2.2)+repeat(16,i=>group(210,210,rect(-3,-190,6,30,ink,'none'),i*22.5))+ring(18,108,142)+ring(14,58,90)+circle(210,210,5,brass,ink,1.4)
        +turn(152,-150,-108,red)+turn(98,-108,-150,teal));
    const G='#4d9a5a',Rr='#c4402f';
    save('two-colours',700,230,'红绿两半叠出三格',rect(20,20,300,140,night,ink,1.6)+rect(70,45,100,90,Rr,'none')+rect(170,45,100,90,G,'none')+dot(120,90,6)+dot(220,90,6)+path('M132 76Q170 52 208 76',white,2)+arrow(202,71,210,78,white,2,9)+arrow(138,71,130,78,white,2,9)+text(170,194,'看着纸，目光来回',17)
        +rect(380,20,300,140,'#17191a',ink,1.6)+rect(395,45,90,90,G,'none')+rect(485,45,90,90,'#000','#565c5e',1.2)+rect(575,45,90,90,Rr,'none')+text(530,194,'蒙上眼睛以后',17)+text(350,98,'→',28));
    const f=t=>150*(1.42*Math.exp(-t*7)-.42*Math.exp(-t*1.35)*1)*1;
    const zero=(()=>{let a=0,b=1;for(let i=0;i<60;i++){const m=(a+b)/2;f(m)>0?a=m:b=m;}return a;})();
    let low=0; for(let t=0;t<3;t+=.002) if(f(t)<f(low)) low=t;
    const graph=(x,s,axis)=>group(x,0,line(0,176,300,176,ink,1.8)+line(0,20,0,244,ink,1.6)+path(curve(sample(200,t=>[t*290,176-f(t*2.6)])),s,3)
        +line(n2(low/2.6*290),176,n2(low/2.6*290),n2(176-f(low)),ink,1.2,dash)+[['a',-14,182],['b',-14,30],['c',zero/2.6*290+10,168],['d',low/2.6*290+8,168],['f',low/2.6*290+2,196-f(low)]].map(([l,p,q])=>text(n2(p),n2(q),l,18,ink,it)).join('')+text(300,166,axis,17,s));
    save('curves',720,276,'时间上的退潮和空间上的退潮',graph(40,teal,'时间')+graph(396,red,'空间')+text(190,268,'撤去光以后',16)+text(546,268,'离开边缘以后',16));
    save('ripple',560,150,'负印象起伏着变淡',line(30,40,530,40,ink,1.8)+path(curve(sample(240,t=>[30+t*490,40+64*Math.exp(-t*1.9)*(1-Math.cos(t*6.2*Math.PI)*.62)*Math.min(1,t*11)])),teal,3)+text(520,30,'时间',16));
}
brewster(); helmholtz(); marey(); plateau();
// Sprite sheets for the web demonstrations: the two paper strips and the dancers' disc.
{
    const strips=volume('marey'), disc=volume('plateau');
    for (const part of ['front','hind']) strips('strip-'+part,1920,130,'十二格纸带',repeat(12,i=>`<svg x="${i*160}" width="160" height="130">`+horse(74,56,i/12*2*Math.PI,0,{size:.88,part,color:part==='front'?'#5b4632':'#8a4a38',far:'#b3a088'})+'</svg>'),'');
    disc('disc',420,420,'十六个舞者的圆盘',circle(210,210,204,'#20262b',ink,2)+repeat(16,i=>group(210,210,rect(-4,-198,8,38,paper,'none'),i*22.5))+circle(210,210,151,'#fffdf4',ink,1.4)
        +repeat(16,i=>group(210,210,line(0,-34,0,-151,'#cdbf9f',.8),i*22.5+11.25)+group(210,210,line(-12,-66,12,-66,'#b0a07c',1.4)+dancer(0,-68,i/16*2*Math.PI,{size:.84,dress:'#b14a3e'}),i*22.5))+circle(210,210,6,ink,ink),'');
}
