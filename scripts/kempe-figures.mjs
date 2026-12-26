// The thirty-four figures of Kempe's How to Draw a Straight Line (1877), redrawn from rod lengths.
// Run node scripts/kempe-figures.mjs to regenerate the committed SVGs.
import assert from 'node:assert/strict';
import { volume, path, rect, circle, text, repeat, dot, line, arrow, curve, sample, n2,
    ink, brass, pale, red, teal, grey, it, left, dash } from './figure-kit.mjs';

const save=volume('kempe'), blue='#28618f', glass='#c9dcda', dark='#6f6a60', cream='#fffdf4', dots='stroke-dasharray="2 5"';
const fig=(n,w,h,title,...parts)=>save('fig-'+String(n).padStart(2,'0'),w,h,title,parts.flat(9).join(''));

// Geometry. The y axis points down, so angles run clockwise.
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k], sub=(a,b)=>add(a,b,-1), len=v=>Math.hypot(...v), gap=(a,b)=>len(sub(a,b));
const at=(p,r,deg)=>add(p,[Math.cos(deg*Math.PI/180),Math.sin(deg*Math.PI/180)],r), dir=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
const lerp=(a,b,t=.5)=>add(a,sub(b,a),t), mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]], div=(a,b)=>{const d=b[0]**2+b[1]**2;return [(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d];};
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const same=(a,b,why)=>assert(Math.abs(a-b)<1e-6,why+': '+a+' and '+b);
const inLine=(why,a,b,...more)=>more.forEach(c=>same(cross(a,b,c)/gap(a,b),0,why));
// Where the circles about p and q meet; side 1 is to the right, going from p to q.
function meet(p,r,q,s,side) {
    const v=sub(q,p), d=len(v), a=(d*d+r*r-s*s)/(2*d), h2=r*r-a*a;
    assert(h2>-1e-9,'The rods do not reach');
    const h=Math.sqrt(Math.max(0,h2))*side;
    return [p[0]+(v[0]*a-v[1]*h)/d,p[1]+(v[1]*a+v[0]*h)/d];
}
const mirror=(p,a,b)=>{const u=sub(b,a),t=((p[0]-a[0])*u[0]+(p[1]-a[1])*u[1])/(u[0]**2+u[1]**2);return sub(add(add(a,u,t),add(a,u,t)),p);};
function solve(f,a,b) { assert(f(a)*f(b)<0,'No root'); for(let i=0;i<80;i++){const m=(a+b)/2;f(a)*f(m)<=0?b=m:a=m;} return a; }
// The crossed branch of a four-bar: d at r from a and s from c, not the parallelogram a + c - b.
const crossed=(b,a,r,c,s)=>[1,-1].map(k=>meet(a,r,c,s,k)).find(d=>gap(d,sub(add(a,c),b))>1e-6);

// Drawing.
const seg=(a,b,c=ink,w=1.4,attr='')=>line(...a,...b,c,w,attr);
const rod=(pts,fill=pale,w=11)=>path(curve(pts),ink,w+3)+path(curve(pts),fill,w);
const pin=(p,r=8.5,fill=brass)=>circle(n2(p[0]),n2(p[1]),r,fill,ink,1.8)+circle(n2(p[0]),n2(p[1]),r*.48,cream,ink,1.2);
const pins=(...p)=>p.map(q=>pin(q)).join('');
const base=(p,s=22)=>rect(n2(p[0]-s),n2(p[1]-s),2*s,2*s,dark,ink,1.6,2)+[[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,j])=>circle(n2(p[0]+i*s*.7),n2(p[1]+j*s*.7),2.6,cream,ink,1)).join('');
const pen=(p,r=6)=>circle(n2(p[0]),n2(p[1]),r,red,ink,1.6);
const tag=(p,s,dx=0,dy=0,c=ink)=>text(n2(p[0]+dx),n2(p[1]+dy),s,20,c,it);
const hole=p=>circle(n2(p[0]),n2(p[1]),3.4,cream,ink,1.4);
const thin=(...p)=>path(curve(p),blue,1.4)+p.map(q=>dot(n2(q[0]),n2(q[1]),3.4,blue)).join('');
// A rod sharpened at its far end.
const spike=(a,b,fill=pale,w=11)=>{const u=sub(b,a),L=len(u),e=[u[0]/L,u[1]/L],f=[-e[1],e[0]],h=w/2+1.5,q=add(b,e,-34);return path('M'+[add(a,f,h),add(q,f,h),b,add(q,f,-h),add(a,f,-h)].map(p=>p.map(n2).join(' ')).join('L')+'Z',ink,1.5,fill);};
const arc=(c,r,a,b,color=ink,w=1.6,attr='')=>{const [p,q]=[at(c,r,a),at(c,r,b)];return path(`M${p.map(n2).join(' ')}A${r} ${r} 0 ${Math.abs(b-a)>180?1:0} ${b>a?1:0} ${q.map(n2).join(' ')}`,color,w,'none',attr);};
const turn=(c,r,a,b)=>{const q=at(c,r,b),t=b+(b>a?90:-90);return arc(c,r,a,b,teal,2)+path(curve([at(q,9,t+152),q,at(q,9,t-152)]),teal,2);};
const square=(p,a,b,s=11)=>{const u=at(p,s,dir(p,a)),v=at(p,s,dir(p,b));return path(curve([u,sub(add(u,v),p),v]),ink,1.2);};

// 1. Three plates of any shape, seen in perspective.
{
    const slab=d=>path(d,ink,1.6,dark).replace('<path','<path transform="translate(0 9)"')+path(d,ink,1.8,pale);
    const nail=(x,y,h)=>line(x,y,x,y-h,ink,3)+circle(x,y-h-4,5,brass,ink,1.6);
    fig(1,700,330,'底板上三片不规则的薄片依次铰接，中间一片带着描针',
        path('M246 60L672 60L508 250L30 250Z',ink,2,'#eadfc4')+path('M30 250H508V282H30ZM508 250L672 60V90L508 282Z',ink,2,'#cdbb95'),
        path('M300 214Q352 250 420 212',red,2.6),
        slab('M172 176C168 154 186 146 208 148C236 150 246 126 276 116C304 106 326 112 322 130C318 146 292 146 272 160C250 176 236 170 216 184C196 196 176 194 172 176Z'),
        slab('M468 140C462 122 482 116 504 118C522 118 524 98 548 86C566 78 584 84 582 102C580 118 560 118 550 134C538 152 524 144 508 156C490 168 472 158 468 140Z'),
        slab('M292 122C294 106 312 102 336 104L432 104C448 122 494 114 500 138C504 160 476 168 462 180C446 196 420 184 400 196C382 206 336 206 330 194C326 182 350 180 344 162C338 146 288 146 292 122Z'),
        nail(196,172,34),nail(562,100,34),circle(308,124,6,brass,ink,1.6),circle(484,136,6,brass,ink,1.6),line(362,186,362,146,ink,6),line(362,196,362,222,ink,3),dot(362,226,3.4,red),
        text(196,122,'固定',15),text(562,48,'固定',15),text(388,142,'描针',15,red,left));
}

// 2. Watt.
{
    const A=[60,190], B=[640,330], r=290, P=[350,190], Q=[350,330], p=at(A,r,-26), q=meet(p,140,B,r,1);
    const trace=sample(80,t=>{const u=at(A,r,-26+52*t);return lerp(u,meet(u,140,B,r,1));});
    same(gap(meet(P,140,B,r,1),Q),0,'Watt');
    fig(2,700,390,'瓦特的机构，两根水平长杆由一根短竖杆连接',line(350,40,350,380,grey,1.3,dash),thin(A,p,q,B),path(curve(trace),red,2.4),dot(...lerp(p,q).map(n2),4,red),
        base(A),base(B),rod([A,P]),rod([B,Q]),rod([P,Q],glass),pins(A,B,P,Q),pen(lerp(P,Q)));
}

// 3. Roberts.
{
    const A=[70,370], B=[326,370], r=318, J=[134,370-Math.sqrt(r*r-64*64)], K=[262,J[1]], T=[198,370];
    same(gap(J,T),r,'Roberts');
    const pose=a=>{const p=at(A,r,a),q=meet(p,128,B,r,-1);return [p,q,meet(p,r,q,r,1)];};
    const start=dir(A,J), check=pose(start); same(gap(check[2],T),0,'Roberts branch');
    const [p,q,t]=pose(-69.5), trace=sample(60,u=>pose(start-9+(18)*u)[2]);
    fig(3,400,420,'罗伯茨的机构，倒三角形的尖端沿两个固定点的连线走',seg(A,B,grey,1.3,dash),thin(A,p,t,q,B),seg(p,q,blue),path(curve(trace),red,2.2),base(A),base(B),rod([A,J]),rod([B,K]),
        path(curve([J,K,T])+'Z',ink,14)+path(curve([J,K,T])+'Z',glass,11),pins(A,B,J,K),pen(T));
}

// 4. Tchebicheff: 4, 5 and 2 inches.
const cheb=(A,u,a)=>{const B=add(A,[4*u,0]),p=at(A,5*u,a),q=meet(p,2*u,B,5*u,1);return {B,p,q,m:lerp(p,q)};};
{
    const A=[80,370], u=64, mid=cheb(A,u,dir([0,0],[3,-4])), far=dir([0,0],[4,-3]), e=cheb(A,u,far), trace=sample(60,t=>cheb(A,u,far+(-90-far)*t).m);
    same(mid.q[1],mid.p[1],'Tchebicheff'); assert(gap(e.m,[mid.B[0],mid.m[1]])<1e-3,'Tchebicheff end');
    fig(4,440,420,'切比雪夫的机构，两根长杆交叉，上端由短杆相连',line(40,mid.m[1],400,mid.m[1],grey,1.3,dash),line(A[0],A[1],A[0],mid.m[1],grey,1.3,dots),line(mid.B[0],A[1],mid.B[0],mid.m[1],grey,1.3,dots),thin(A,e.p,e.q,mid.B),path(curve(trace),red,2.4),
        base(A),base(mid.B),rod([A,mid.p]),rod([mid.B,mid.q]),rod([mid.p,mid.q],glass),pins(A,mid.B,mid.p,mid.q),pen(mid.m));
}

// 5 and 7. Peaucellier's cell.
const cell=(O,C,L,s)=>{const d=gap(O,C),p=(L*L-s*s)/d,P=lerp(O,C,p/d),m=lerp(C,P),h=Math.sqrt(L*L-gap(O,m)**2),n=dir(O,C);return {P,A:at(m,h,n-90),B:at(m,h,n+90),m};};
{
    const O=[70,300], Q=[214,300], C=at(Q,144,-43), {P,A,B}=cell(O,C,372,134), x=O[0]+(372**2-134**2)/288;
    same(P[0],x,'Peaucellier');
    fig(5,580,350,'波塞利耶的机构，描点沿右边的竖线走',line(x,40,x,340,red,2.4,dash),base(O),base(Q),rod([O,A]),rod([O,B]),[[A,P],[P,B],[B,C],[C,A]].map(b=>rod(b,glass)),rod([Q,C],'#e6b9a4'),pins(O,Q,A,B,C),pen(P));
}
{
    const O=[210,230], Q=[318,230], r=108, C=at(Q,r,-43), R=[426,230], M=[590,230], P=lerp(O,C,(M[0]-O[0])/(C[0]-O[0])), N=[56,230], P1=lerp(O,C,(N[0]-O[0])/(C[0]-O[0]));
    same(gap(O,C)*gap(O,P),gap(O,M)*gap(O,R),'OC.OP');
    fig(6,660,430,'C 在圆上，P 在右边的竖线上，P′ 在左边的竖线上',line(M[0],30,M[0],400,red,2.4),line(N[0],30,N[0],400,red,2.4),seg(N,M),seg(P1,P,blue,1.6),circle(...Q,r,'none',ink,1.6),seg(C,R),square(C,O,R),square(M,O,P),square(N,O,P1),
        base(O,18),base(Q,18),rod([Q,C],'#e6b9a4',7),dot(...O,6),dot(...Q,6),dot(...C.map(n2),6),dot(...R,4),pen(P,5),pen(P1,5),
        tag(O,'O',-4,40),tag(Q,'Q',0,40),tag(C,'C',2,-14),tag(R,'R',16,20),tag(M,'M',20,6),tag(P,'P',20,4),tag(N,'M′',-26,6),tag(P1,'P′',-26,8));
}
{
    const O=[70,150], C=[330,150], {P,A,B,m}=cell(O,C,372,134);
    fig(7,640,310,'波塞利耶单元的骨架',seg(O,P,ink,1.4,dash),seg(A,m,blue),square(m,A,P),base(O),[[O,A],[O,B]].map(b=>rod(b,pale,7)),[[A,P],[P,B],[B,C],[C,A]].map(b=>rod(b,glass,7)),[O,A,B,C,P].map(p=>dot(...p.map(n2),6.5)),
        tag(O,'O',-36,7),tag(A,'A',0,-14),tag(B,'B',0,30),tag(C,'C',-18,-10),tag(P,'P',20,7),tag(m,'n',0,24));
}
const X=(x,y,k=1)=>[[x,y-k*83],[x,y+k*83]];
{
    const kite=(x,up)=>{const l=[x-76,130],r=[x+76,130],t=[x,130+(up?-80:80)],b=[x,345];return [seg(t,b,grey,1.4,dash),[[l,b],[r,b]].map(q=>rod(q)),[[l,t],[r,t]].map(q=>rod(q,glass)),pins(l,r,t,b)];};
    fig(8,600,400,'左为风筝，右为矛头',kite(150,true),kite(450,false),text(150,388,'风筝',17),text(450,388,'矛头',17));
}
{
    const [t,b]=X(300,130), a=[63,130], c=[537,130], i=[388,130];
    same(gap(a,t),gap(c,t),'Fig. 9');
    fig(9,600,260,'四根长杆围成菱形，里面两根短杆在右侧相交',seg(a,c,grey,1.4,dash),[[a,t],[a,b],[c,t],[c,b]].map(q=>rod(q)),[[i,t],[i,b]].map(q=>rod(q,glass)),pins(a,b,c,t,i));
}
{
    const [t,b]=X(300,130), a=[63,130], i=[388,130], u=lerp(t,i,1.5), v=lerp(b,i,1.5), w=[u[0]-118.5,130];
    same(gap(w,u)*2,gap(a,t),'Half spear-head');
    fig(10,500,260,'大风筝的短杆越过铰链，接上一个小一半的矛头',seg(a,i,grey,1.4,dash),[[a,t],[a,b]].map(q=>rod(q)),[[w,u],[w,v]].map(q=>rod(q,'#e6b9a4')),[[t,u],[b,v]].map(q=>rod(q,glass)),pins(a,b,t,i,u,v,w));
}
{
    const [t,b]=X(300,140), a=[63,140], d=[537,140], c=[212,140], p=[388,140];
    fig(11,600,280,'双单元，O、C、P、O′ 四点在一条直线上',seg(a,d,grey,1.4,dash),[[a,t],[a,b],[d,t],[d,b]].map(q=>rod(q)),[[c,t],[c,b],[p,t],[p,b]].map(q=>rod(q,glass)),pins(a,b,c,d,t,p),tag(a,'O',-30,7),tag(d,'O′',32,7),tag(c,'C',-22,-14),tag(p,'P',22,-14));
}
{
    const b=[60,210], d=[600,210], a=[213,64], c=[447,64], [O,C,P,O1]=[lerp(a,b),lerp(b,c),lerp(a,d),lerp(c,d)];
    same(gap(a,b),gap(c,d),'Hart'); same(gap(a,d),gap(b,c),'Hart'); inLine('Hart foci',O,O1,C,P); same(gap(O,C)*gap(O,P)*4,gap(a,d)**2-gap(a,b)**2,'Hart product');
    fig(12,660,260,'反平行四边形，O、C、P、O′ 四点共线',rod([a,b],glass),rod([c,d],glass),rod([a,d]),rod([b,c]),seg(O,O1,red,1.8,dash),pins(a,b,c,d),[O,C,P,O1].map(hole),
        tag(a,'a',0,-16),tag(c,'c',0,-16),tag(b,'b',-6,34),tag(d,'d',6,34),tag(O,'O',-20,-6),tag(C,'C',2,28),tag(P,'P',-2,28),tag(O1,'O′',24,-6));
}
{
    const C=[80,440], D=[186,262], A=[442,202], E=sub(add(C,A),D), B=[458,440], P=lerp(D,A,.56), P1=lerp(E,A,1/.56), end=lerp(E,A,2.05);
    inLine('Fig. 13',C,P,P1); same(gap(C,P1)/gap(C,P),gap(P1,E)/gap(E,A),'Fig. 13 ratio');
    fig(13,620,500,'平行四边形 CDAE，C、P、P′ 在一条直线上',seg(C,P1,red,1.8,dash),base(C),base(B),[[C,D],[D,A],[A,B]].map(q=>rod(q,pale,8)),[[C,E],[E,end]].map(q=>rod(q,glass,8)),[C,D,A,E,B].map(p=>dot(...p.map(n2),7)),pen(P),pen(P1),
        tag(C,'C',-38,8),tag(D,'D',-20,-6),tag(A,'A',24,10),tag(E,'E',20,20),tag(B,'B',38,8),tag(P,'P',-4,-18),tag(P1,'P′',26,8));
}
{
    const C=[80,440], D=[186,256], A=[442,194], E=sub(add(C,A),D), B=[458,440], P=[408,48], k=div(sub(A,D),sub(P,D)), P1=add(E,mul(sub(A,E),k));
    same(gap(P1,E)/gap(E,A),gap(A,D)/gap(D,P),'Fig. 14'); same(len(sub(sub(P1,C),mul(sub(P,C),k))),0,'Skew pantograph');
    const tri=(a,b,c)=>path(curve([a,b,c])+'Z',ink,2,glass);
    fig(14,600,500,'两块相似的三角片，C 到 P 和 P′ 的连线夹角不变',tri(D,A,P),tri(A,E,P1),seg(C,P,red,1.8,dash),seg(C,P1,red,1.8,dash),arc(C,92,dir(C,P),dir(C,P1),red,1.8),base(C),base(B),[[C,D],[D,A],[A,B]].map(q=>rod(q,pale,8)),[[C,E],[E,A]].map(q=>rod(q,'#e6b9a4',8)),[C,D,A,E,B].map(p=>dot(...p.map(n2),7)),pen(P),pen(P1),
        tag(C,'C',34,26),tag(D,'D',-22,2),tag(A,'A',24,2),tag(E,'E',0,32),tag(B,'B',-38,8),tag(P,'P',22,4),tag(P1,'P′',26,8));
}
// 15. The model of the skew pantograph. C fixed, D and E carry protractors.
{
    const C=[330,60], s=160, D=at(C,s,138), E=at(C,s,42), A=sub(add(D,E),C), turnBy=57, near=80, P=at(D,near,dir(D,A)+turnBy), P1=at(E,s*s/near,dir(E,A)-turnBy), k=div(sub(A,D),sub(P,D));
    same(len(sub(sub(P1,C),mul(sub(P,C),k))),0,'Skew pantograph model');
    const dial=(c,a,b)=>arc(c,s,a,b,ink,20)+arc(c,s,a,b,pale,17)+repeat(19,i=>{const t=a+(b-a)*i/18;return seg(at(c,s-8,t),at(c,s+(i%3?0:8),t),ink,1);});
    const slider=p=>rect(n2(p[0]-11),n2(p[1]-9),22,18,brass,ink,1.6,2)+rect(n2(p[0]+11),n2(p[1]-4),8,8,dark,ink,1.2);
    const slot=(c,p,far)=>{const q=at(c,far,dir(c,p));return rod([c,q],glass,12)+seg(at(c,22,dir(c,p)),at(c,far-8,dir(c,p)),ink,2);};
    fig(15,660,540,'斜缩放仪的模型，两只半圆分度盘定出同样的角度',base(C,26),dial(D,dir(D,A),dir(D,A)+180),dial(E,dir(E,A),dir(E,A)-180),slot(D,P,s+22),slot(E,P1,s*s/near+22),rod([A,lerp(A,D,2)]),rod([A,lerp(A,E,2)]),rod([C,D]),rod([C,E]),slider(at(D,s,dir(D,P))),slider(at(E,s,dir(E,P1))),slider(P),slider(P1),pins(C,D,E,A),pen(P,4.5),pen(P1,4.5),tag(P,'P',34,8,red),tag(P1,'P′',38,8,red));
}
// 16. Hart's cell with every rod bent to a right angle at its middle.
const quarter=([x,y])=>[-y,x], back=([x,y])=>[y,-x];
{
    const m=124, n=250, O=[150,170], P=[483,170], C=[150,170+(n*n-m*m)/333], O1=[483,C[1]], a=meet(O,m,P,n,-1), b=add(O,back(sub(a,O))), c=meet(C,n,O1,m,-1), d=add(O1,quarter(sub(c,O1)).map(v=>-v));
    same(gap(b,C),n,'Fig. 16'); same(gap(d,P),n,'Fig. 16'); same((b[0]-C[0])*(c[0]-C[0])+(b[1]-C[1])*(c[1]-C[1]),0,'Right angle at C'); same((a[0]-P[0])*(d[0]-P[0])+(a[1]-P[1])*(d[1]-P[1]),0,'Right angle at P');
    fig(16,560,470,'四根弯成直角的杆，四个弯角落在长方形的四角',rod([b,C,c]),rod([c,O1,d],glass),rod([a,P,d]),rod([a,O,b],glass),path(curve([O,P,O1,C])+'Z',red,1.8,'none',dash),pins(a,b,c,d),[O,P,O1,C].map(hole),
        tag(a,'a',4,-16),tag(b,'b',-4,-16),tag(c,'c',0,-18),tag(d,'d',0,32),tag(O,'O',0,-20),tag(P,'P',24,4),tag(O1,'O′',26,8),tag(C,'C',-10,32));
}
{
    const O=[34,190], k=2.28, Q=[254,190], r=58, Q1=[O[0]+220*k,190], R=r*k, a=-10.5, h=220*Math.cos(a*Math.PI/180), g=Math.sqrt(r*r-(220*Math.sin(a*Math.PI/180))**2), D=at(O,h-g,a), C=at(O,h+g,a), P=at(O,k*(h-g),a), S=at(O,k*(h+g),a);
    same(gap(Q1,P),R,'Fig. 17'); same(gap(Q,C),r,'Fig. 17'); same(dir(Q,D),dir(Q1,P),'DQ parallel to PQ′');
    fig(17,700,350,'大小两圆，直线 ODCPS 穿过两圆',line(...O,690,190),seg(O,at(S,24,a)),circle(...Q,r,'none',blue,2),circle(n2(Q1[0]),190,n2(R),'none',red,2),seg(Q,D),seg(Q,C),seg(Q1,P),seg(Q1,S),[O,Q,Q1,D,C,P,S].map(p=>dot(...p.map(n2),3.6)),
        tag(O,'O',-6,26),tag(Q,'Q',0,26),tag(Q1,'Q′',0,26),tag(D,'D',-10,-12),tag(C,'C',8,-12),tag(P,'P',-14,-10),tag(S,'S',10,-16));
}
// Kempe's double kite: LM = 4s, MC = 2s, MN = s; P and P' are the reflections of M.
const kites=(L,M,a)=>{const s=gap(L,M)/4,C=at(M,2*s,a),N=lerp(M,L,.25),P=mirror(M,L,C),P1=mirror(M,C,N);same((P[0]-P1[0])*(M[0]-L[0])+(P[1]-P1[1])*(M[1]-L[1]),0,'PP′ square to LM');return {C,N,P,P1};};
{
    const L=[60,230], M=[330,230], {C,N,P,P1}=kites(L,M,-60);
    fig(18,480,290,'大风筝里套着小风筝',seg(P,[P[0],230],red,1.8,dash),rod([L,P]),rod([P,C]),rod([C,M]),rod([L,M]),rod([C,P1],glass),rod([P1,N],glass),pins(L,M,N,C,P,P1),tag(L,'L',-6,34),tag(M,'M',6,34),tag(P,'P',24,-6),tag(P1,'P′',-28,-4));
    const L1=[90,260], M1=[360,260], k=kites(L1,M1,-60), S=add(L1,sub(k.P1,k.N));
    same(gap(S,k.P1),gap(L1,k.N),'Fig. 19');
    fig(19,500,320,'固定 P′，加一根短杆 SL，P 上下走直线',line(n2(k.P[0]),20,n2(k.P[0]),n2(k.P1[1]),red,2.2,dash),base(S),base(k.P1),rod([S,L1],'#e6b9a4'),rod([L1,k.P]),rod([k.P,k.C]),rod([k.C,M1]),rod([L1,M1]),rod([k.C,k.P1],glass),rod([k.P1,k.N],glass),pins(L1,M1,k.N,k.C,k.P1,S),pen(k.P),
        tag(S,'S',-36,8),tag(L1,'L',-4,36),tag(M1,'M',4,34),tag(k.C,'C',24,6),tag(k.P,'P',-20,0),tag(k.P1,'P′',-40,8));
}
// 20. Every hole at PC from C runs along a line through P'.
{
    const O=[270,270], R=124, a=-49.3, C=at(O,R,a), H=[0,1,2,3,4,5,6,7].map(i=>at(O,2*R*Math.cos((-22.5*i-a)*Math.PI/180),-22.5*i));
    H.forEach(h=>same(gap(h,C),R,'Hole'));
    fig(20,540,540,'小圆板在大圆里滚动，每个小孔沿大圆的一条直径走',circle(...O,2*R,cream,ink,1.6).replace('/>',` ${dash}/>`),circle(...C.map(n2),148,glass,ink,2.2),repeat(16,i=>seg(O,at(O,2*R,i*22.5),grey,1.3)),circle(...C.map(n2),R,'none',blue,1.6).replace('/>',` ${dash}/>`),seg(O,H[4],red,2.2),seg(O,H[1],red,2.2),
        base(O,18),rod([O,C]),pins(O,C),H.map(hole),pen(H[4]),pen(H[1],5),tag(H[4],'P',-22,4),tag(H[1],'H',4,-14),tag(C,'C',22,8),tag(O,'P′',-34,34));
}
{
    const L=[60,210], M=[276,210], {C,N,P,P1}=kites(L,M,-62), f=p=>[2*C[0]-p[0],p[1]];
    inLine('Straight through C',P,C,f(P1));
    fig(21,740,260,'两副双风筝左右对称，右下的水平杆左右滑动',line(n2(M[0]),210,725,210,red,2,dash),base(L),base(M),base(N),rod([L,P]),rod([f(L),f(P)]),rod([M,C]),rod([f(M),C]),rod([N,P1],glass),rod([f(N),f(P1)],glass),rod([P,f(P1)]),rod([f(P),P1]),rod([f(M),f(L)],'#e6b9a4'),pins(L,M,N,P,P1,C,f(L),f(M),f(N),f(P),f(P1)),arrow(626,238,694,238,red,2),arrow(626,238,558,238,red,2));
}
// 22 and 23. The same pair of kites with the bases upright.
{
    const M=[70,280], L=[70,536], {C,N,P,P1}=kites(L,M,-28), f=p=>[2*C[0]-p[0],p[1]], x=f(M)[0];
    same(gap(f(P),P1),0,'The kites share two joints');
    const y=f(M)[1], b=f(L)[1], X=n2(x), go=d=>`<g transform="translate(${X} 0)">${d}</g>`;
    fig(22,500,690,'右边的竖杆横着平移，杆头是蜡烛，杆脚是刨刀',
        go(path('M-8 278L-13 222Q-16 200 -7 184L-9 168H9L7 184Q16 200 13 222L8 278Z',ink,1.8,brass)+path('M-46 158Q-40 172 -9 174H9Q40 172 46 158Z',ink,1.8,brass)+rect(-13,128,26,30,brass,ink,1.8)+rect(-9,78,18,52,cream,ink,1.8)+line(0,78,0,68,ink,2)+path('M0 24Q14 50 6 64Q0 72 -6 64Q-14 50 0 24Z',red,1.6,'#f0b84c')
            +path(`M-8 ${b}H8L14 ${b+70}H-14Z`,ink,1.8,brass)+path(`M-9 ${b+70}H9V${b+112}L-9 ${b+98}Z`,ink,1.8,glass)+path(`M9 ${b+110}Q14 ${b+90} 28 ${b+94}Q36 ${b+104} 24 ${b+106}`,ink,1.8)),
        rect(n2(x-110),b+112,230,24,'#e3c08e',ink,1.8),line(30,b+136,480,b+136,ink,2),
        base(M),base(N),base(L),rod([M,C]),rod([C,f(M)]),rod([N,P1],glass),rod([f(N),P],glass),rod([P1,C]),rod([P,C]),rod([L,P]),rod([f(L),P1]),rod([f(M),f(L)],'#e6b9a4'),pins(M,N,L,C,P,P1,f(M),f(N),f(L)),arrow(X+34,420,X+92,420,red,2.2),arrow(X+92,452,X+34,452,red,2.2));
    const Z=add(L,sub(C,M)), sh=p=>[p[0]+10,p[1]-190], [m,l,n,c,p,q,z,m1,l1,n1]=[M,L,N,C,P,P1,Z,f(M),f(L),f(N)].map(sh), r=(a,b)=>rod([a,b],pale,7), d=(a,b)=>seg(a,b,teal,6,'stroke-dasharray="7 9"'), t=(a,b)=>seg(a,b,red,2);
    same(gap(C,Z),gap(M,L),'Double parallel ruler');
    fig(23,376,390,'骨架图，虚线杆和细线杆可以互换',t(c,z),t(l,z),t(l1,z),d(c,p),d(p,n1),d(p,l),r(m,c),r(c,m1),r(c,q),r(q,n),r(q,l1),r(m,l),r(m1,l1),[m,l,n,c,p,q,z,m1,l1,n1].map(v=>dot(...v.map(n2),7)));
}
{
    const M=[400,60], L=[164,60], s=59, a=Math.asin(76/118)*180/Math.PI, {C,N,P1}=kites(L,M,a), low=p=>[p[0],2*C[1]-p[1]], L1=low(L);
    same(gap(P1,L1),4*s,'Fig. 24');
    const link=(p,q)=>{const u=sub(q,p),d=len(u),e=[u[0]/d,u[1]/d],g=[-e[1],e[0]],w=t=>{const v=Math.min(t,1-t)*d;const z=Math.min(26,d*.3);return v<z?12-6*(v/z)**2:6+4.5*Math.exp(-((((t-.5)*d)/Math.min(9,d/12))**2));},side=k=>sample(60,t=>add(add(p,u,t),g,k*w(t)));
        const A=side(1),B=side(-1).reverse();return path(`${curve(A)}A12 12 0 0 0 ${B[0].map(n2).join(' ')}L${curve(B).slice(1)}A12 12 0 0 0 ${A[0].map(n2).join(' ')}Z`,ink,1.8,cream)+hole(p)+hole(q);};
    const ruler=(x,y,h,label)=>rect(x,y-h/2,640,h,'#d9b071',ink,1.8,2)+repeat(31,i=>line(x+20+i*20,y-h/2,x+20+i*20,y-h/2+(i%5?5:9),ink,1));
    const pair=x=>{const u=[x,60],v=add(u,sub(C,M));return link(low(u),v)+link(u,v);};
    fig(24,700,280,'三根平行的长尺，由弯形连杆连接',ruler(34,60,58),ruler(14,C[1],40),ruler(34,2*C[1]-60,58),pair(80),pair(500),link(P1,C),link(N,P1),link(L1,P1),arrow(686,76,686,28,red,2.2));
}
// Moving tables.
const foot=(p,y)=>path(`M${n2(p[0]-44)} ${y}V${y-12}H${n2(p[0]-28)}Q${n2(p[0]-12)} ${y-14} ${n2(p[0]-11)} ${n2(p[1])}H${n2(p[0]+11)}Q${n2(p[0]+12)} ${y-14} ${n2(p[0]+28)} ${y-12}H${n2(p[0]+44)}V${y}Z`,ink,1.6,dark);
const slabs=(x,y,w,h,c=brass)=>rect(x,y,w,h,c,ink,1.8,2);
{
    const A=[180,580], u=60, {B,p,q,m}=cheb(A,u,-44.3), sym=v=>sub(add(p,q),v), S1=sym(B), S2=sym(A), e=48, along=(o,t,k)=>add(o,sub(t,o),k/gap(o,t));
    const four=[[q,B,p,1],[q,B,p,-1],[q,S2,p,1],[q,S2,p,-1]].map(([o,t,o1,k])=>{const v=sub(along(o,t,k*e),o);return [add(o,v),add(o1,v)];});
    same(S1[1],S2[1],'The seat is level'); inLine('Fig. 25',S1,p,four[0][1],four[1][1]); inLine('Fig. 25',A,p,four[2][1],four[3][1]);
    const cap=v=>`<g transform="translate(0 ${n2(2*v[1])}) scale(1 -1)">${foot(v,v[1]+32)}</g>`;
    fig(25,620,680,'上下两副交叉腿，托着一块水平的凳面',slabs(170,n2(S1[1]-56),430,24),cap(S1),cap(S2),slabs(30,612,520,34),foot(A,612),foot(B,612),line(n2(m[0]),n2(S1[1]-32),n2(m[0]),612,grey,1.4,dash),
        rod([A,four[3][1],four[2][1]].sort((a,b)=>b[1]-a[1])),rod([B,four[1][0]]),rod([S1,four[0][1]]),rod([S2,four[3][0]]),four.map(b=>rod(b,glass)),rod([S1,four[0][1]]),seg(p,q,red,2.2),pins(A,B,S1,S2,p,q,...four.flat()),dot(...m.map(n2),4,red));
}
{
    const A=[180,400], u=61, {B,p,q,m}=cheb(A,u,-43), R=add(m,[2*u,0]), h=lerp(B,q);
    same(gap(R,h),2.5*u,'Fig. 26');
    const top=70, leg=v=>`M${n2(v[0]-13)} ${n2(v[1])}V${top+66}Q${n2(v[0]-14)} ${top+4} ${n2(v[0]-58)} ${top}H${n2(v[0]+58)}Q${n2(v[0]+14)} ${top+4} ${n2(v[0]+13)} ${top+66}V${n2(v[1])}Z`;
    fig(26,600,480,'切比雪夫机构加一根杆，托着一块移动的桌面',slabs(n2(m[0]-90),46,300,24),path(leg(m)+leg(R),ink,1.8,dark),slabs(24,432,552,32),foot(A,432),foot(B,432),rod([B,q]),rod([A,p]),rod([h,R],'#e6b9a4'),rod([p,q],glass),pins(A,B,p,q,m,R,h));
}
{
    const O=[262,400], d=182, Q=[262+d,400], C=at(Q,d,-71), n=226, m=110, w=gap(O,C), P=add(O,back(sub(C,O)),(n*n-m*m)/(w*w)), O1=sub(add(C,P),O), R=add(P,[d,0]);
    const e1=meet(O,n,P,m,-1), h=add(O,quarter(sub(e1,O))), e2=add(P,quarter(sub(e1,P))), e3=add(O1,back(sub(e2,O1)));
    same(gap(h,C),m,'Fig. 27'); same(gap(e2,O1),n,'Fig. 27'); same(gap(e3,C),m,'Fig. 27'); same(gap(R,O1),d,'Fig. 27'); same(P[1],400-(n*n-m*m)/(2*d),'P keeps its level');
    const top=66, leg=v=>`M${n2(v[0]-15)} ${n2(v[1])}V${top+80}Q${n2(v[0]-16)} ${top+4} ${n2(v[0]-84)} ${top}H${n2(v[0]+84)}Q${n2(v[0]+16)} ${top+4} ${n2(v[0]+15)} ${top+80}V${n2(v[1])}Z`;
    fig(27,640,490,'四块弯成直角的板带着桌面水平移动',slabs(n2(P[0]-150),40,490,26),slabs(110,432,510,32),foot(O,432),foot(Q,432),rod([e2,O1,e3]),rod([Q,C],'#e6b9a4'),rod([R,O1],'#e6b9a4'),rod([h,C,e3],glass),rod([e1,O,h]),rod([e1,P,e2],glass),path(leg(P)+leg(R),ink,1.8,dark),path(curve([O,P,O1,C])+'Z',red,1.8,'none',dash),pins(e1,e2,e3,h,O,Q,P,R,O1,C),
        tag(O,'O',34,4),tag(Q,'Q',34,4),tag(P,'P',30,20),tag(R,'R',30,20),tag(O1,'O′',32,2),tag(C,'C',26,6));
}
// 28 and 29. Contrary rotation.
{
    const T=[120,60], a=[T[0]-63,126], b=[T[0]+63,126], e=[120,126+Math.sqrt((2*gap(T,a))**2-63*63)], s=gap(T,a), F=[370,60], G=[570,60], f=[304,124], g=[636,124], S=gap(F,f), v=[470,124+Math.sqrt((2*S)**2-166*166)];
    fig(28,700,360,'两根短杆等速反转，尖端走直线',seg(T,e,grey,1.4,dash),line(470,40,470,v[1],grey,1.4,dash),base(T,20),base(F,20),base(G,20),[[a,e],[b,e],[f,v],[g,v]].map(q=>rod(q)),[[T,a],[T,b],[F,f],[G,g]].map(q=>rod(q,glass)),pins(T,a,b,F,G,f,g),pen(e),pen(v),arrow(120,n2(e[1]+42),120,n2(e[1]+12),red,2.2),arrow(470,n2(v[1]+62),470,n2(v[1]+14),red,2.2),
        turn(T,104,152,190),turn(T,104,28,-10),turn(F,104,152,190),turn(G,104,28,-10));
    assert(s&&S);
}
{
    const A=[80,150], B=[270,150], c=92, up=at(A,c,-70), vp=at(B,c,-70), D=[420,130], E=[610,130], J=at(D,c,-54), K=crossed(D,J,190,E,c);
    same(gap(J,K),190,'Fig. 29');
    fig(29,680,270,'左为平行四边形，右为反平行四边形',base(A,20),base(B,20),base(D,20),base(E,20),rod([up,vp]),rod([A,up],glass),rod([B,vp],glass),rod([J,K]),rod([D,J],glass),rod([E,K],glass),pins(A,B,up,vp,D,E,J,K),turn(A,50,-165,-100),turn(B,50,-165,-100),turn(D,46,-165,-100),turn(E,46,-20,-85));
}
// 30 to 32. Contra-parallelograms, each half the size of the last.
{
    const T=[320,60], S=[320,188], K=at(T,256,128), J=crossed(T,K,128,S,256), N=lerp(S,J,.25), E=crossed(S,T,64,N,128);
    same(gap(J,S),256,'Fig. 30'); same(dir(T,S)-dir(T,E),dir(T,K)-dir(T,S),'Equal and contrary');
    const far=at(T,410,dir(T,K)), near=at(T,410,dir(T,E));
    fig(30,640,430,'两根尖头杆等速反转',line(320,60,320,420,red,2,dash),base(T),base(S),spike(T,far),spike(T,near),rod([S,J],glass),rod([J,K],glass),rod([N,E],'#e6b9a4'),pins(T,S,K,J,N,E));
}
{
    const u=48, S=[220,130], N=[220+u,130], J=[220+4*u,130], T=at(S,2*u,87), K=crossed(S,T,4*u,J,2*u), E=crossed(S,T,u,N,2*u), mid=(N[0]+J[0])/2;
    same(Math.abs(dir(K,J))+Math.abs(dir(N,E)),180,'Fig. 31');
    fig(31,680,370,'固定另一根杆，两根尖头杆分向两边',line(S[0],130,J[0],130,ink,1.4),line(mid,130,mid,350,red,2,dash),base(S,20),base(N,20),base(J,20),spike(N,at(N,300,dir(N,E))),spike(K,at(J,300,dir(K,J))),rod([K,T],glass),rod([S,T],glass),rod([T,E],'#e6b9a4'),pins(S,N,J,T,K,E));
}
{
    const T=[340,56], th=34, first=141, s=[256,128,64,32], [K,S,E,F]=s.map((r,i)=>at(T,r,first-th*i)), J=crossed(T,K,128,S,256), N=lerp(S,J,.25), W=lerp(E,N,.25);
    same(gap(J,S),256,'Fig. 32'); same(gap(N,E),128,'Trisector'); same(gap(W,F),64,'Trisector'); inLine('Fig. 32',crossed(S,T,64,N,128),T,E); inLine('Fig. 32',crossed(E,T,32,W,64),T,F);
    const ends=[0,1,2,3].map(i=>at(T,390,first-th*i));
    fig(32,680,470,'四根尖头杆从一点散开，相邻的夹角相等',[0,1,2].map(i=>arc(T,300,first-th*i-4,first-th*(i+1)+4,red,1.8)+circle(...at(T,300,first-th*(i+.5)).map(n2),4,red,'none')),ends.map((e,i)=>spike(T,e,i%3?'#e6b9a4':pale)),rod([S,J],glass),rod([J,K],glass),rod([N,E],glass),rod([W,F],glass,8),pins(T,K,S,J,N,E),[W,F].map(p=>pin(p,7)));
}
// 33. Sylvester's isoklinostat: equal spokes joined by a zigzag of equal short rods pivoted at their middles.
{
    const T=[340,56], L=236, s=60, open=b=>[1,-1].map(k=>Math.atan(s*Math.sin(b)/(L+k*s*Math.cos(b)))*180/Math.PI), b=solve(v=>open(v)[0]+open(v)[1]-17,.1,1.2), [out,inn]=open(b);
    const a=[142]; for(let i=0;i<6;i++) a.push(a[i]-2*(i%2?inn:out));
    const A=a.map(t=>at(T,L,t)), V=a.slice(0,6).map((t,i)=>{const f=i%2?inn:out;return at(T,L*Math.cos(f*Math.PI/180)+(i%2?-1:1)*Math.sqrt(s*s-(L*Math.sin(f*Math.PI/180))**2),t-f);});
    for(let i=1;i<6;i++) inLine('Fig. 33',V[i-1],V[i],A[i]); same(a[0]-a[2],34,'Fig. 33');
    fig(33,680,460,'一圈短杆把散开的长杆等分',[1,3,5].map(i=>rod([T,A[i]],pale,8)),[0,2,4,6].map(i=>spike(T,at(T,384,a[i]))),rod([A[0],V[0]],glass),[1,2,3,4,5].map(i=>rod([V[i-1],V[i]],glass)),rod([V[5],A[6]],glass),pins(T,...A,...V));
}
{
    const O=[50,300], r=270, wedge=(a,b)=>`M${O}L${at(O,r,a).join(' ')}A${r} ${r} 0 0 0 ${at(O,r,b).join(' ')}Z`.replace(/\d+\.\d+/g,v=>n2(+v)), [A,A1,B,B1]=[0,-13,-50,-63].map(t=>at(O,r,t));
    fig(34,380,350,'两块相等的扇形板，以 O 为公共顶点',path(wedge(0,-13),ink,1.6,glass),path(wedge(-50,-63),ink,1.6,glass),seg(O,A,ink,4),seg(O,B,ink,4),arc(O,96,0,-50,blue,1.8),arc(O,122,-13,-63,red,1.8),dot(...O,7),text(...at(O,74,-30).map((v,i)=>n2(v+i*6)),'D',18,blue,it),text(...at(O,142,-32).map((v,i)=>n2(v+i*6)),'D',18,red,it),tag(O,'O',-4,32),tag(A,'A',14,26),tag(A1,'A′',24,2),tag(B,'B',20,6),tag(B1,'B′',4,-12));
}
