// Figures for Kruppa (1913), Lambert (1760), Panum (1858) and Hering–Kries (1878–1905).
// Run node scripts/lineage-light.mjs to regenerate the committed SVGs.
import assert from 'node:assert/strict';
import { volume, path, rect, circle, text, group, repeat, dot, line, arrow, oval, curve, sample, polar, n2,
    ink, paper, brass, pale, red, teal, grey, night, it, bold, left, right, dash } from './figure-kit.mjs';

const blue='#28618f', cream='#fffdf4', glass='#d3e5e8', green='#2f8a57', gold='#c99a1c', thin='#a99b80', dark='#26292b';
const add=(a,b,s=1)=>a.map((v,i)=>v+s*b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), dt=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const poly=(p,c=ink,w=1.6,f='none',attr='')=>path(curve(p)+'Z',c,w,f,attr);
const meet=(a,b,c,d)=>{const u=sub(b,a),v=sub(d,c),k=u[0]*v[1]-u[1]*v[0],t=((c[0]-a[0])*v[1]-(c[1]-a[1])*v[0])/k;return [a[0]+u[0]*t,a[1]+u[1]*t];};
const hit=(o,x,p,n)=>add(o,sub(x,o),dt(sub(p,o),n)/dt(sub(x,o),n));
const label=(p,s,dx=0,dy=0,c=ink,n=18,a=it)=>text(n2(p[0]+dx),n2(p[1]+dy),s,n,c,a);
const mid=(a,b,t=.5)=>a.map((v,i)=>v+(b[i]-v)*t);
const eye=(x,y,s='',up=-90,r=16)=>circle(x,y,r,cream,ink,2)+(()=>{const [a,b]=polar(r-4,up,x,y);return dot(a,b,5,blue)+dot(a,b,2.4,ink);})()+(s?text(x,y+r+19,s,16,ink):'');
const candle=(x,y,h=34,s=1)=>group(x,y,rect(-5,-h,10,h,cream,ink,1.3)+line(0,-h,0,-h-5,ink,1.2)+path(`M0 ${-h-24}Q9 ${-h-10} 0 ${-h-3}Q-9 ${-h-10} 0 ${-h-24}Z`,'#b8791b',1.2,'#f3c33c'),0,s);
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const gray=v=>mix('#000000','#ffffff',Math.max(0,Math.min(1,v)));

function kruppa() {
    const save=volume('kruppa');
    // Oblique view of two upright planes that meet in g12 at the back.
    const view=(ox,oy,k)=>([x,y,z])=>[ox+k*(x+.18*y),oy-k*(z+.42*y)];
    const g=[0,2.6,0], UL=[-1.7,0,0], UR=[1.7,0,0], up=[0,0,1];
    const nL=cr(sub(UL,g),up), nR=cr(sub(UR,g),up);
    const O2=[-3.7,0,.7], O1=[3.7,0,.7], X=[.2,1.5,1.8];
    const plane=(v,U,s,c)=>{const far=add(g,sub(U,g),s);return poly([[...g.slice(0,2),-.5],[...g.slice(0,2),3.3],[far[0],far[1],3.3],[far[0],far[1],-.5]].map(v),ink,1.8,c);};
    const xL=hit(O2,X,g,nL), xR=hit(O1,X,g,nR), eL=hit(O2,O1,g,nL), eR=hit(O1,O2,g,nR);
    const G=add(eL,sub(xL,eL),(0-eL[0])/(xL[0]-eL[0])), G2=add(eR,sub(xR,eR),(0-eR[0])/(xR[0]-eR[0]));
    assert(Math.abs(G[2]-G2[2])<1e-9,'epipolar lines meet on g12');
    const a=(()=>{const v=view(360,345,78),[P,Q,R,S,T,U,W,GG]=[X,O1,O2,xL,xR,eL,eR,G].map(v);
        return plane(v,UL,1.35,'#dce8e6')+plane(v,UR,1.35,'#f1e4c6')+line(...v([0,2.6,-.5]),...v([0,2.6,3.3]),ink,2.4)
            +line(...R,...Q,brass,1.6,dash)+line(...R,...P,blue,1.8)+line(...Q,...P,red,1.8)+line(...U,...GG,blue,2.2)+line(...W,...GG,red,2.2)
            +[[P,'X',0,-14],[R,'O₂',-6,26],[Q,'O₁',6,26],[S,'x″',-15,-6],[T,'x′',17,-6],[U,'o₁″',-4,25],[W,'o₂′',6,25],[GG,'G₁₂',26,-2]].map(([p,s,x,y])=>dot(...p.map(n2),4,ink)+label(p,s,x,y)).join('')
            +label(v([-2.1,-.6,3.3]),'S″',6,28)+label(v([2.1,-.6,3.3]),'S′',-6,28)+label(v([0,2.6,-.5]),'g₁₂',0,24)+text(360,470,'甲',17);})();
    const b=(()=>{const v=view(360,810,78);
        const spiral=sample(80,t=>[.42*Math.cos(5.6*t),1.35+.2*Math.sin(5.6*t),.95+.85*t]);
        const L=spiral.map(p=>v(hit(O2,p,g,nL))), R=spiral.map(p=>v(hit(O1,p,g,nR)));
        const rays=[12,32,52,72].map(i=>{const p=spiral[i],l=hit(O2,p,g,nL),r=hit(O1,p,g,nR),q=add(eL,sub(l,eL),-eL[0]/(l[0]-eL[0]));
            return line(...v(eL),...v(q),blue,1.3)+line(...v(eR),...v(q),red,1.3)+dot(...v(q).map(n2),3.4)+dot(...v(l).map(n2),3.4,blue)+dot(...v(r).map(n2),3.4,red);}).join('');
        return plane(v,UL,1.35,'#dce8e6')+plane(v,UR,1.35,'#f1e4c6')+line(...v([0,2.6,-.5]),...v([0,2.6,3.3]),ink,2.4)+rays
            +path(curve(L),blue,3)+path(curve(R),red,3)+dot(...v(eL).map(n2),4.5)+dot(...v(eR).map(n2),4.5)+label(v(eL),'o₁″',-4,25)+label(v(eR),'o₂′',6,25)+label(v([0,2.6,-.5]),'g₁₂',0,24)+text(360,930,'乙',17);})();
    save('hauck-1',720,950,'图一：两个投影平面、核点与基本截线',a+b);

    const M2=[92,322],M1=[508,322],M12=[300,62],A=[300,214],O=[300,420],C1=[556,128],C2=[44,128];
    const o1=meet(O,C1,M2,M1),oa=meet(O,C1,M1,M12),o2=meet(O,C2,M2,M1),ob=meet(O,C2,M12,M2),ea=meet(C1,C2,M1,M12),eb=meet(C1,C2,M12,M2);
    const prep=poly([M2,M1,A],ink,1.8,'#efe3c9')+poly([M1,M12,A],ink,1.8,'#f3d9cf')+poly([M12,M2,A],ink,1.8,'#dce8e6')
        +line(...O,...C1,brass,1.5,dash)+line(...O,...C2,brass,1.5,dash)+line(...C1,...C2,brass,1.5,dash)
        +[[O,'O',0,26],[C1,'O₁',20,-6],[C2,'O₂',-20,-6],[M1,'M₁',24,10],[M2,'M₂',-24,10],[M12,'M₁₂',0,-14],[A,'A',-14,-4]].map(([p,s,x,y])=>dot(...p.map(n2),4)+label(p,s,x,y)).join('')
        +[[o1,'o₁',10,24],[oa,'o′',20,10],[o2,'o₂',-10,24],[ob,'o″',-20,10],[ea,'o₂′',22,-8],[eb,'o₁″',-22,-8]].map(([p,s,x,y])=>dot(...p.map(n2),4.5,red)+label(p,s,x,y,red,17)).join('')
        +label(mid(A,M1),'g₁',2,-10,teal)+label(mid(A,M2),'g₂',-2,-10,teal)+label(mid(A,M12),'g₁₂',22,4,teal)+label([300,292],'S',0,0)+label([408,200],'S′',-20,6)+label([192,200],'S″',20,6)+text(300,470,'甲　准备图',17);
    // Transfer all six epipoles by their division ratios on the three axes.
    const B=((o1a,o2a,oa0,ob0)=>{
        const A=[330,70],m1=[490,320],m2=[170,320],ma=[620,120],mb=[40,120],x=[318,420];
        const ratio=(p,a,b)=>(p[0]-a[0])/(b[0]-a[0]);
        const o1=mid(m1,m2,ratio(o1a,M1,M2)),o2=mid(m2,m1,ratio(o2a,M2,M1));
        const oa=mid(m1,ma,ratio(oa0,M1,M12)),ob=mid(m2,mb,ratio(ob0,M2,M12));
        const ep=mid(m1,ma,ratio(ea,M1,M12)),eq=mid(m2,mb,ratio(eb,M2,M12));
        const g1=meet(o1,x,A,m1),g2=meet(o2,x,A,m2);
        const xp=mid(oa,g1,.52),gp=meet(ep,xp,A,ma);
        // The cut edge has the same length on either side of the unfolded sheet.
        const gq=mid(A,mb,ratio(gp,A,ma)),xq=meet(eq,gq,ob,g2);
        assert(Math.abs(Math.hypot(...sub(gp,A))-Math.hypot(...sub(gq,A)))<1e-8);
        assert(Math.hypot(...sub(meet(o1,meet(xp,oa,A,m1),o2,meet(xq,ob,A,m2)),x))<1e-8);
        return poly([A,m1,ma],ink,1.6,'#f3d9cf')+poly([A,m2,mb],ink,1.6,'#dce8e6')+poly([A,m2,m1],ink,1.8,'#efe3c9')
            +line(...oa,...g1,red,2)+line(...g1,...x,red,2)+line(...ob,...g2,blue,2)+line(...g2,...x,blue,2)
            +[[A,'A',0,-14],[m1,'M₁',26,10],[m2,'M₂',-26,10],[ma,'M₁₂′',28,-6],[mb,'M₁₂″',-4,-16],[g1,'G₁',-20,-4],[g2,'G₂',20,-4]].map(([p,s,x,y])=>dot(...p.map(n2),4)+label(p,s,x,y)).join('')
            +[[ep,'o₂′',28,7],[eq,'o₁″',-28,7],[o1,'o₁',24,22],[o2,'o₂',-24,22],[oa,'o′',20,14],[ob,'o″',-20,14]].map(([p,s,x,y])=>dot(...p.map(n2),4.5,red)+label(p,s,x,y,red,17)).join('')
            +dot(...xp.map(n2),5,ink)+label(xp,'x′',4,-12)+dot(...xq.map(n2),5,ink)+label(xq,'x″',-2,-12)+dot(...x,6.5,teal)+label(x,'x',18,14,teal,22)
            +label(mid(A,ma),'g₁₂′',2,-10,teal)+label(mid(A,mb),'g₁₂″',-4,-10,teal)+label(mid(A,m1,.22),'g₁',-20,8,teal)+label(mid(A,m2,.22),'g₂',20,8,teal)+text(330,470,'乙　作业图',17);
    })(o1,o2,oa,ob);
    save('hauck-2',700,980,'图二：准备图与作业图',group(50,0,prep)+group(20,490,B));

    // Finsterwalder 4: two calibrated pencils in position.
    (()=>{
        const v=view(330,380,83);
        const s1=[.85,0,.15],s2=[-.85,0,.15];           // stations O1, O2
        const p1=[-3,0,0],p2=[3,0,0],un=U=>{const w=sub(g,U),L=Math.hypot(...w);return w.map(c=>c/L);},d1=un(p1),d2=un(p2);
        // Image planes: vertical, meeting at the back, crossed by the base line.
        const n1=cr(d1,up),n2v=cr(d2,up);
        const quad=(p,d,a,b,c)=>poly([add(add(p,d,a),up,-.5),add(add(p,d,b),up,-.5),add(add(p,d,b),up,2.9),add(add(p,d,a),up,2.9)].map(v),ink,1.8,c);
        const ix=meet(p1.slice(0,2),add(p1,d1).slice(0,2),p2.slice(0,2),add(p2,d2).slice(0,2));
        const back1=dt(sub([...ix,0],p1),d1),back2=dt(sub([...ix,0],p2),d2);
        const P=[.03,5.3,1.92],q1=hit(s1,P,p1,n1),q2=hit(s2,P,p2,n2v),e1=hit(s1,s2,p1,n1),e2=hit(s2,s1,p2,n2v);
        const foot=(s,p,n)=>add(s,n,dt(sub(p,s),n)/dt(n,n)),a1=foot(s1,p1,n1),a2=foot(s2,p2,n2v);
        const cross=(a,d)=>line(...v(add(a,d,-.42)),...v(add(a,d,.42)),thin,1.3)+line(...v(add(a,up,-.6)),...v(add(a,up,.6)),thin,1.3);
        const [E1,E2,Q1,Q2,Pv,S1,S2,A1,A2]=[e1,e2,q1,q2,P,s1,s2,a1,a2].map(v);
        const arc=(c,a,b,r)=>{const u=Math.atan2(a[1]-c[1],a[0]-c[0]),w=Math.atan2(b[1]-c[1],b[0]-c[0]);return path(`M${polar(r,u*180/Math.PI,...c).join(' ')}A${r} ${r} 0 0 ${((w-u+7*Math.PI)%(2*Math.PI))>Math.PI?1:0} ${polar(r,w*180/Math.PI,...c).join(' ')}`,ink,1.2);};
        const top=meet(E1,Q1,E2,Q2);
        assert(E1[0]<S2[0] && S2[0]<S1[0] && S1[0]<E2[0]);
        assert([q1,q2].every(q=>0<q[1] && q[1]<P[1] && q[1]<g[1]+.92*d1[1]));
        save('finster-4',720,475,'图四：两个像平面和两个站点',quad(p1,d1,-.6,back1+.92,'#dce8e6')+quad(p2,d2,-.6,back2+.92,'#f1e4c6')
            +cross(a1,d1)+cross(a2,d2)+line(...E1,...E2,brass,1.4,dash)+line(...S1,...S2,brass,2)+line(...S1,...Pv,blue,1.8)+line(...S2,...Pv,red,1.8)+line(...E1,...Q1,blue,2.2)+line(...E2,...Q2,red,2.2)
            +line(...Q1,...top,blue,1.1,dash)+line(...Q2,...top,red,1.1,dash)+line(...S1,...A1,thin,1.2,dash)+line(...S2,...A2,thin,1.2,dash)
            +[[S1,'O₁',3,24],[S2,'O₂',0,25],[Pv,'P₁',0,-15],[Q1,'P₁′',20,-9],[Q2,'P₁″',-37,-6],[E1,'O₂′',-4,25],[E2,'O₁″',6,25],[A1,'a₁',-14,-8],[A2,'a₂',14,-8]].map(([p,s,x,y])=>dot(...p.map(n2),4)+label(p,s,x,y)).join('')
            +arc(E1,Q1,S1,26)+arc(E2,S2,Q2,26)+label(E1,'α₁',47,-7,ink,16)+label(E2,'α₂',-46,-7,ink,16)+label(top,'γ',0,35,ink,16)
            +label(v(add(add(p1,d1,-.6),up,2.9)),'e₁',18,24)+label(v(add(add(p2,d2,-.6),up,2.9)),'e₂',-18,24));
    })();
    save('finster-5',640,330,'图五：两个相似的竖直三角形',(()=>{const O=[60,236],P=[570,70],e=250,k=(e-60)/510,Q=[e,236-166*k];
        return line(30,276,610,276,thin,1.3)+line(60,236,570,236,ink,1.8)+line(...O,...P,blue,2)+rect(e-6,110,12,166,glass,ink,1.6)+line(e,236,...Q,red,3)+line(570,236,...P,red,3)
            +[[O,'O',-16,6],[P,'P',18,2],[Q,'P′',20,24],[[e,236],'Q′',20,20],[[570,236],'Q',18,6]].map(([p,s,x,y])=>dot(...p.map(n2),4)+label(p,s,x,y)).join('')
            +label([e,(236+Q[1])/2],'h',-18,6,red)+label([570,153],'H',18,6,red)+label([155,236],'d′',0,-8,teal)+label([420,236],'',0,0)
            +line(60,300,570,300,teal,1.2)+line(60,293,60,307,teal,1.2)+line(570,293,570,307,teal,1.2)+rect(300,288,30,22,paper,'none')+label([315,306],'D',0,0,teal)+label([e,104],'e',0,0)+label([e,236],'a',-16,20);})());

    // Finsterwalder 7: a symmetric gabled house photographed once.
    (()=>{
        const H=[]; // symmetric pairs across x = 0
        const c=[1,1.5],ht=1.5,ridge=2.25;
        const pts={A:[-1,-1.2,0],B:[1,-1.2,0],A2:[-1,1.2,0],B2:[1,1.2,0],a:[-1,-1.2,ht],b:[1,-1.2,ht],a2:[-1,1.2,ht],b2:[1,1.2,ht],r:[0,-1.2,ridge],r2:[0,1.2,ridge]};
        const S=[3.3,-4.2,1.2], aim=[-.1,-.2,1.0];
        const cam=(S,aim)=>{const f0=sub(aim,S),f=[f0[0],f0[1],0],L=Math.hypot(...f),n=f.map(v=>v/L),r=cr(n,up);return p=>{const d=sub(p,S),z=dt(d,n);return [dt(d,r)/z,-dt(d,up)/z];};};
        const pic=cam(S,aim),K=330;
        const mirror=([x,y,z])=>[-x,y,z], S2=mirror(S), ep=pic(S2);
        const at=(p,flip,ox,oy)=>{const [u,v]=pic(p);return [ox+(flip?-1:1)*u*K,oy+v*K];};
        const draw=(flip,ox,oy)=>{const q=Object.fromEntries(Object.entries(pts).map(([k,p])=>[k,at(p,flip,ox,oy)])),E=[ox+(flip?-1:1)*ep[0]*K,oy+ep[1]*K];
            const lines=[['a','b'],['A','B'],['a2','b2']].map(([m,n])=>line(...q[n],...E,flip?blue:red,1.1,dash)).join('');
            return lines+poly([q.B,q.B2,q.b2,q.b],ink,1.6,'#d9c9a4')+poly([q.A,q.B,q.b,q.r,q.a],ink,1.8,'#f3e8cc')+poly([q.b,q.b2,q.r2,q.r],ink,1.8,'#c78a62')
                +['A','B','a','b'].map(k=>dot(...q[k].map(n2),3.6)).join('')+dot(...E.map(n2),5,flip?blue:red)+label(E,flip?'O₁″':'O₂′',0,-14,flip?blue:red);};
        const m=44,px=([x,y])=>[360+x*m,150-y*m],n=(()=>{const f=sub(aim,S),L=Math.hypot(f[0],f[1]);return [f[0]/L,f[1]/L];})();
        const plate=(s)=>{const c=[s*(S[0]+n[0]*1.2),S[1]+n[1]*1.2],d=[s*n[1],-n[0]];return line(...px(add(c,d,-1.5)),...px(add(c,d,3.0)),s>0?red:blue,2.6);};
        const plan=rect(...px([-1,1.2]),2*m,2.4*m,'#f3e8cc',ink,2)+line(...px([0,1.2]),...px([0,-1.2]),ink,1.6)+line(360,40,360,372,teal,1.6,dash)
            +['A','B','A2','B2'].map(k=>{const p=pts[k];return line(...px(S),...px(p),red,.9)+line(...px(S2),...px(p),blue,.9);}).join('')+line(...px(S),...px(S2),brass,1.4,dash)+plate(1)+plate(-1)
            +dot(...px(S).map(n2),5,red)+dot(...px(S2).map(n2),5,blue)+label(px(S),'O₁',22,8,red)+label(px(S2),'O₂',-22,8,blue)+text(396,56,'对称轴',15,teal,left)+text(360,404,'俯视图',16);
        const width=ep[0]*K; // negative: epipole lies to the left of the right-hand picture
        save('finster-7',760,1010,'图七：对称的房子',group(20,0,plan)+draw(false,540,560)+text(380,730,'从 O₁ 拍的一张',16,red)+draw(true,220,850)+text(380,996,'左右翻转，就是从 O₂ 拍的一张',16,blue));
    })();

    // Two images of one ellipse and five points, computed from a common 3-D scene.
    (()=>{
        const c1=[-1.5,-5,0.2],c2=[1.7,-4.7,-.3];
        const P=[[-.9,.3,.8],[.7,-.4,1],[-.3,.8,-.9],[1,.5,-.5],[-1.05,-.1,-.25]];
        const el=sample(120,t=>{const a=2*Math.PI*t;return [.25+.62*Math.cos(a),.3+.25*Math.sin(a),.15+.55*Math.sin(a)];});
        // Wide image planes so that both epipoles stay on the paper.
        const cam=(C,yaw)=>{const f=[Math.sin(yaw),Math.cos(yaw),0],r=[f[1],-f[0],0];return p=>{const d=sub(p,C),z=dt(d,f);return [dt(d,r)/z,-d[2]/z];};};
        const u=cam(c1,.95),w=cam(c2,-.98),K=275;
        const base=sub(c2,c1),refs=cr([0,0,1],base),e2v=cr(base,refs);
        const ang=p=>{const d=sub(p,c1);return Math.atan2(dt(d,e2v)/Math.hypot(...e2v),dt(d,refs)/Math.hypot(...refs));};
        const fine=sample(4000,t=>{const a=2*Math.PI*t;return [.25+.62*Math.cos(a),.3+.25*Math.sin(a),.15+.55*Math.sin(a)];});
        const ends=[fine.reduce((m,p)=>ang(p)<ang(m)?p:m),fine.reduce((m,p)=>ang(p)>ang(m)?p:m)];
        const img=(f,C,ox,oy,s,c)=>{const at=p=>{const [a,b]=f(p);return [ox+a*K,oy+b*K];},E=at(C);
            const far=p=>{const q=at(p);return add(E,sub(q,E),1.16);};
            return P.map((p,i)=>line(...E,...far(p),c,1.1)+dot(...at(p).map(n2),4)+label(at(p),'abcde'[i]+s,s?-10:10,-9,ink,16)).join('')+ends.map(p=>line(...E,...far(p),brass,2.4)+dot(...at(p).map(n2),3.4,brass)).join('')
                +path(curve(el.map(at))+'Z',ink,2.4,'#f1ddaf88')+dot(...E.map(n2),6,red)+label(E,'o'+s,0,-14,red,20)+label(at([.25,.3,.15]),'I'+s,0,6,ink,19);};
        const L=img(u,c2,470,120,'',blue), R=img(w,c1,262,130,'′',teal);
        save('tangent',720,520,'图甲：核线与两条对应的切线',L+line(30,258,690,258,'#d6c9ab',1.2)+group(0,262,R));
    })();
    save('count',560,470,'图乙：三十六个交点的去向',(()=>{const k=66,names=[...'aaabbcc'].map(s=>[s,'#e3cf9b']).concat([...'ddddeeeepppp'].map(s=>[s+'̄','#e5b9a9']),Array(6).fill(['C','#b9d2cf']),Array(11).fill(['解','#fffdf4']));
        assert(names.length===36);
        return names.map(([s,c],i)=>rect(24+i%6*k,24+(i/6|0)*k,k-6,k-6,c,ink,1.4,3)+text(24+i%6*k+30,24+(i/6|0)*k+38,s==='解'?'':s,20,ink,it)+(s==='解'?circle(24+i%6*k+30,24+(i/6|0)*k+30,9,red,'none'):'')).join('')
            +[['7','a、b、c','#e3cf9b'],['12','d、e、p','#e5b9a9'],['6','曲线 C','#b9d2cf'],['11','剩下的','#fffdf4']].map(([n,s,c],i)=>rect(436,50+i*92,20,20,c,ink,1.2)+text(468,68+i*92,n,24,ink,left+' '+bold)+text(436,96+i*92,s,15,ink,left)).join('')+text(222,450,'36 − 7 − 12 − 6 = 11',20);})());
}

function lambert() {
    const save=volume('lambert');
    save('equal',720,250,'图一：布格的比较法',line(20,200,700,200,thin,2)
        +group(70,200,rect(-7,-66,14,66,'#8b5e3c',ink,1.5)+path('M0 -122Q24 -88 8 -66H-8Q-24 -88 0 -122Z','#b8791b',1.5,'#f0a63a')+path('M0 -104Q12 -84 4 -68H-4Q-12 -84 0 -104Z','none',0,'#fbe08a'))+candle(640,200,44)
        +path('M77 122L528 100V190Z','none',0,'#f3c33c33')+path('M640 134L552 100V190Z','none',0,'#f3c33c55')
        +rect(526,96,14,104,cream,ink,1.6)+rect(540,96,14,104,cream,ink,1.6)+line(540,72,540,200,ink,4)
        +line(70,226,540,226,teal,1.3)+line(540,226,640,226,red,1.3)+[70,540,640].map(x=>line(x,219,x,233,ink,1.3)).join('')+rect(280,214,60,22,paper,'none')+text(310,232,'4 份',16,teal)+text(590,246,'1 份',16,red)+text(70,64,'火炬',16)+text(650,118,'蜡烛',16)+text(540,62,'隔板和白纸',16));
    const row=(y,sun)=>{const w=sun?92:26,d=sun?90:270;return circle(48,y,24,sun?'#f7cf55':'#e9e4cf',ink,1.6)+(sun?repeat(12,i=>line(...polar(30,i*30,48,y),...polar(38,i*30,48,y),gold,2)):path(`M40 ${y-10}a7 7 0 1 0 1 0M56 ${y+4}a5 5 0 1 0 1 0`,'#b8b39d',1.4))
        +rect(170,y-70,8,64,ink,ink,1)+rect(170,y+6,8,64,ink,ink,1)+path(`M166 ${y-14}H182Q172 ${y} 182 ${y+14}H166Q176 ${y} 166 ${y-14}Z`,ink,1.4,glass)
        +line(76,y-4,172,y-4,gold,1.6)+line(76,y+4,172,y+4,gold,1.6)+path(`M178 ${y-4}L316 ${y-w/2}V${y+w/2}L178 ${y+4}Z`,'none',0,sun?'#f7cf5555':'#d9d6b666')
        +oval(318,y,9,w/2,sun?'#fbeaa8':'#f3efd8',ink,1.5)+rect(328,y-70,6,140,cream,ink,1.2)+text(272,y+w/2+(sun?20:24),sun?'108 分宽':'8 分宽',15)
        +candle(sun?424:676,y+30,36)+line(334,y+46,sun?424:676,y+46,red,1.3)+line(334,y+40,334,y+52,red,1.3)+line(sun?424:676,y+40,sun?424:676,y+52,red,1.3)+(sun?text(380,y+66,'16 寸',15,red):rect(474,y+34,62,24,paper,'none')+text(505,y+52,'50 尺',15,red));};
    save('sun-moon',720,360,'图二：太阳、月亮和同一支蜡烛',row(108,true)+row(268,false)+text(48,164,'太阳',15)+text(48,318,'月亮',15)+text(174,26,'凹透镜',14));
    save('extinction',720,400,'图三：光逐层减弱的两种设想',[[40,'甲　每层减去同样多',i=>32-8*i,red,4],[400,'乙　每层减去同样的一份',i=>32*2**(-i/2),teal,10]].map(([x,s,f,c,N])=>{
        const X=i=>x+i*28,Y=v=>320-v*7.6;
        return line(x,320,x+290,320,ink,1.6)+line(x,320,x,60,ink,1.6)+repeat(10,i=>rect(X(i)+10,70,8,250,i<N||N===10?glass:'#e8e4d6',i<N||N===10?'#88a5a9':'#cfc7b0',1))
            +path(curve(sample(100,t=>[X(t*10),Y(Math.max(0,f(t*10)))])),c,2.6)+sample(5,t=>t*10).filter(i=>N===10||i<=4).map(i=>dot(n2(X(i)),n2(Y(f(i))),4.5,c)+text(n2(X(i))+(i?4:-14),n2(Y(f(i)))-(i?12:-4),String(Math.round(f(i))),15)).join('')
            +text(x,342,'0',14)+text(x+280,342,'10',14)+text(x+140,350,'玻璃块数',14)+text(x+140,34,s,17);}).join('')+text(360,388,'纵轴是透过来的光，以一支蜡烛为单位',14,'#77715e'));
    save('two-kinds',720,330,'图四：走远一倍，墙照样亮',[[80,260],[245,372]].map(([y,x],i)=>{
        return rect(40,y-52,18,104,'#ecc98c',ink,1.6)+[-1,1].map(s=>line(58,y+s*52,x+(i?90:0),y,blue,1.2)).join('')+(()=>{const cx=x+(i?114:24),r=30,im=52*(26*2)/(x+(i?90:0)-58);
            return circle(cx,y,r,cream,ink,2)+oval(cx-r+8,y,5,11,glass)+[-1,1].map(s=>line(x+(i?90:0),y,cx+r-4,n2(y+s*im*.85),blue,1.2)).join('')+line(cx+r-2,n2(y-im*.85),cx+r-2,n2(y+im*.85),'#ecc98c',7)+line(cx+r-2,n2(y-im*.85),cx+r-2,n2(y+im*.85),ink,.6);})()
            +text(x+(i?114:24)+92,y-2,i?'像小到':'像大',15)+text(x+(i?114:24)+92,y+18,i?'四分之一':'',15)+text(150,y+(i?74:74),i?'远一倍':'近',15);}).join('')+text(560,26,'像的大小变了，像的明暗没有变',15,red));
    save('incidence',640,340,'图五：正着落和斜着落',(()=>{const A=[230,270],B=[540,270],th=52*Math.PI/180,d=[Math.cos(th),Math.sin(th)]; // rays travel down-right
        const L=310,n=[-d[1],d[0]];const E=add(A,[-n[0],-n[1]],L*Math.sin(th));
        assert(Math.abs(dt(sub(B,E),n))<1e-6);
        return path(curve([A,add(A,d,-230),add(B,d,-300),B])+'Z','none',0,'#f7cf5544')+repeat(9,i=>{const p=mid(A,B,i/8);const q=add(p,d,i===0?-230:i===8?-300:-230-70*i/8);return line(...q,...p,gold,1.4);})
            +line(...A,...B,ink,5)+line(...A,...E,red,3.4)+line(160,270,230,270,thin,1.6,dash)+line(540,270,610,270,thin,1.6,dash)
            +label(A,'A',-8,26)+label(B,'B',8,26)+label(E,'E',20,0,red)+label(add(A,d,-230),'C',0,-10)+label(add(B,d,-300),'D',0,-10)+label([160,270],'F',-12,6)+text(385,316,'AB 长，光摊得薄；AE 短，光落得密',16);})());
    save('exp1',720,400,'图六：实验一的俯视图',(()=>{const B=[600,130],C=[600,266],u=150,ab=u*2*Math.SQRT2,A=[B[0]-ab,B[1]],k=[C[0]-2*u,C[1]];
        const dA=B[0]-A[0];
        assert(Math.abs(dA**2/(Math.hypot(C[0]-k[0],C[1]-k[1])**2)-2)<1e-9);
        const flame=(x,y)=>circle(x,y,8,cream,ink,1.6)+circle(x,y,4,'#f0a63a','none');
        return path(curve([A,[596,40],[596,196]])+'Z','none',0,'#f7cf5533')+path(curve([k,[596,204],[596,360]])+'Z','none',0,'#f7cf5533')
            +rect(596,40,16,156,cream,ink,1.8)+rect(596,204,16,156,cream,ink,1.8)+rect(330,196,282,8,ink,ink,1)
            +line(...A,...B,blue,1.8)+line(...k,...C,red,1.8)+flame(A[0]-9,A[1])+flame(A[0]+9,A[1])+flame(...k.map(n2))
            +label(A,'A',0,-16)+label(k,'K',0,28)+label(B,'B',28,6)+label(C,'C',28,6)+label([330,200],'H',-14,6)+label([612,200],'I',16,6)+label([604,40],'G',22,6)+label([604,360],'F',22,4)
            +label(mid(A,B),'AB² = 2',10,-14,blue,16)+label(mid(k,C),'KC² = 1',0,30,red,16)+text(A[0],A[1]+30,'两支',15)+text(k[0],k[1]+46,'一支',15);})());
    save('sun-disc',640,480,'图七：太阳的每一小块和它的投影',(()=>{const cx=320,cy=250,R=220,n=11;
        return path(`M100 250A220 220 0 0 1 540 250Z`,ink,2.2,'#fbe7ae')+repeat(n,i=>{const a=180+180*i/n,b=180+180*(i+1)/n,p=polar(R,a,cx,cy),q=polar(R,b,cx,cy);
            return (i%2?path(`M${p.join(' ')}A${R} ${R} 0 0 1 ${q.join(' ')}L${q[0]} 250L${p[0]} 250Z`,'none',0,'#f0b64a66'):'')+line(...p,p[0],250,thin,1,dash)+line(...q,q[0],250,thin,1,dash);})
            +(()=>{const a=180+180*2/n,b=180+180*3/n,p=polar(R,b,cx,cy),q=polar(R,a,cx,cy);return path(`M${p.join(' ')}A${R} ${R} 0 0 0 ${q.join(' ')}`,red,6)+line(p[0],250,q[0],250,red,6)+line(320,250,...p,ink,1.2)+line(...p,p[0],q[1],ink,1.4)+line(p[0],q[1],...q,ink,1.4)+label([p[0],q[1]],'n',11,4)+label(p,'M',-7,-12)+label(q,'m',-15,-3)+label([p[0],250],'P',0,24)+label([q[0],250],'p',0,24);})()
            +dot(320,250,3.5)+label([320,250],'D',0,24)+label([100,250],'A',-14,6)+label([540,250],'B',14,6)+circle(320,376,84,'#f7cf55',ink,2)+text(480,382,'从这里看到的圆盘',16)+arrow(404,376,418,376,'none',0,0);})().replace(/<path[^>]*stroke="none" stroke-width="0"[^>]*fill="none"[^>]*\/>/g,''));
    save('pyramid',600,500,'图八：同一座棱锥，三种截面',(()=>{const P=[0,0,0],v=([x,y,z])=>[300+78*x+34*y,462-92*z-26*y],dirs=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[a*.42,b*.42,1]);
        const sc=(f)=>dirs.map(d=>v(d.map(c=>c*f(d))));
        const flat=sc(()=>4.1),tilt=sc(d=>2.9/(1+d[0]*.55)),edge=(i,r)=>sample(16,t=>{const d=mid(dirs[i],dirs[(i+1)%4],t),L=Math.hypot(...d);return v(d.map(c=>c*r/L));}),ball=[0,1,2,3].flatMap(i=>edge(i,1.75));
        return dirs.map(d=>line(...v(P),...v(d.map(c=>c*4.2)),ink,1.5)).join('')+poly(flat,ink,1.9,'#f7cf55aa')+poly(tilt,ink,1.9,'#e5b9a9bb')+poly(ball,ink,1.9,'#b9d2cfcc')+dot(...v(P),5)+label(v(P),'P',20,12)
            +text(500,104,'平面',16)+text(480,232,'斜面',16)+text(430,332,'球面',16);})());
    save('zones',720,390,'图九：一条球带变成三角形里的一条',(()=>{const cx=190,cy=320,R=150,a1=38,a2=48,p=polar(R,-a1,cx,cy),q=polar(R,-a2,cx,cy),P2=[2*cx-p[0],p[1]],Q2=[2*cx-q[0],q[1]];
        const x0=400,s=270,y=h=>cy-h/R*s,Qv=cy-p[1],qv=cy-q[1];
        const X=h=>x0+h/R*s;
        return path(`M40 320A150 150 0 0 1 340 320Z`,ink,2,'#dfeaf0')+oval(cx,cy,150,22,'#efe3c9')+path(`M${P2.join(' ')}A${R} ${R} 0 0 1 ${Q2.join(' ')}L${q.join(' ')}A${R} ${R} 0 0 1 ${p.join(' ')}Z`,red,1.5,'#e5b9a9')
            +line(cx,cy,cx,170,ink,1.3,dash)+label([cx,p[1]],'Q',-13,19)+label([cx,q[1]],'q',-12,-8)+line(cx,cy,...p,ink,1.2)+line(cx,cy,...P2,ink,1.2)+dot(cx,cy,4)+label([cx,cy],'C',0,42)+label([cx,170],'D',0,-10)+label([40,320],'A',-14,6)+label([340,320],'B',14,6)+label(P2,'M',-14,6)+label(p,'S',14,6)+label(Q2,'m',-12,-4)+label(q,'s',12,-4)
            +rect(x0,cy-s,s,s,cream,ink,2)+poly([[x0,cy],[x0,cy-s],[x0+s,cy-s]],'none',0,'#dfeaf0')+poly([[x0,y(Qv)],[x0,cy-s],[x0+s,cy-s],[X(Qv),y(Qv)]],'none',0,'#bcd3df')
            +poly([[x0,y(Qv)],[X(Qv),y(Qv)],[X(qv),y(qv)],[x0,y(qv)]],red,1.6,'#e5b9a9')+line(x0,cy,x0+s,cy-s,ink,1.8)
            +label([x0,cy],'C',-4,24)+label([x0,cy-s],'D',-14,-2)+label([x0+s,cy-s],'E',12,-4)+label([x0+s,cy],'B',10,22)+label([x0,y(Qv)],'Q',-14,10)+label([x0,y(qv)],'q',-12,0)+label([X(Qv),y(Qv)],'R',16,12)+label([X(qv),y(qv)],'r',14,6);})());
    save('moon',720,250,'图十：均匀月球的几个相位',[[60,'0.29'],[90,'0.42'],[120,'0.54'],[180,'0.67']].map(([el,v],i)=>{const cx=100+i*174,cy=106,R=66,a=el*Math.PI/180; // sunlight direction in the plane of sight
        const strips=[];const N=22;
        for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=(c+.5)/N*2-1,y=(r+.5)/N*2-1;if(x*x+y*y>1.35)continue;const k=Math.min(1,Math.hypot(x,y)*1.0001),s=Math.hypot(x,y)>1?1/Math.hypot(x,y):1,X=x*s,Y=y*s,z=Math.sqrt(Math.max(0,1-X*X-Y*Y));const I=Math.max(0,X*Math.sin(a)-z*Math.cos(a));strips.push(rect(n2(cx+(c/N*2-1)*R),n2(cy+(r/N*2-1)*R),6.4,6.4,mix('#20262b','#fff3cf',I),'none'));}
        return (i?'':'<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2"/></filter>')+`<clipPath id="moon${i}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#moon${i})">`+rect(cx-R,cy-R,2*R,2*R,'#20262b','none')+'<g filter="url(#soft)">'+strips.join('')+'</g></g>'+circle(cx,cy,R,'none',ink,1.8)+text(cx,206,el+'°',18)+text(cx,234,v,18,red);}).join(''));
    save('candle-moon',720,350,'图十一：月光和烛光各照一半',(()=>{const y=270,s=Math.tan(63*Math.PI/180),top=120,bx=340;
        const fy=y-96,cx=bx+0+300;
        return path(`M60 ${y}L${60+0} ${y}L${n2(60-(y-20)/s+0)} 20H${n2(bx-(top>0?(top-20)/s:0))}L${bx} ${top}V${y}Z`,'none',0,'#cfd9e688')+path(`M${cx} ${fy}L${bx+8} ${y-150}V${y}H620Z`,'none',0,'#f7cf5544')
            +repeat(6,i=>{const x=96+i*44;return arrow(n2(x-(y-34)/s),34,x,y-4,'#7189a4',1.4,7);})+rect(40,y,620,12,'#a57d4d',ink,1.5)+rect(60,y-5,560,6,cream,ink,1.3)+rect(bx,top,8,y-top-5,dark,ink,1)
            +path(`M${cx-4} ${fy+16}V${y+0}H${cx+8}V${fy+16}Z`,ink,1.3,cream)+path(`M${cx+2} ${fy-16}Q${cx+11} ${fy+4} ${cx+2} ${fy+14}Q${cx-7} ${fy+4} ${cx+2} ${fy-16}Z`,'#b8791b',1.2,'#f3c33c')
            +label([60,y],'A',0,36)+label([bx+4,y],'B',0,36)+label([620,y],'D',0,36)+label([bx,top],'G',4,-10)+label([cx,fy],'C',24,6)+text(54,24,'月光',16,'#526c88',left)+text(190,330,'只有月光',16)+text(490,330,'只有烛光',16);})());
}

function panum() {
    const save=volume('panum');
    const box=(x,y,w,h,b,s='',i=0)=>`<clipPath id="b${n2(x)}-${n2(y)}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`+rect(x,y,w,h,'#fff',ink,1.4)+`<g clip-path="url(#b${n2(x)}-${n2(y)})">`+group(x,y,b)+'</g>'+(s?text(x+w/2,y+h+22,s,15):'');
    const row=(y,h,b,names=['左眼','右眼','合起来看见的'])=>b.map((d,i)=>box([20,220,480][i],y,i===2?200:180,h,d,names[i])).join('')+text(440,y+h/2+8,'→',26);
    const V=(x,h,w=4,c=ink)=>rect(n2(x-w/2),12,w,h-24,c,'none');
    const ruler=(w,p=16)=>line(12,80,w-8,80,ink,2.4)+repeat(10,i=>line(18+(i+.0)*p,72,18+i*p,88,ink,2)+text(18+i*p,108,i+1,12));
    save('natural',700,200,'图一：竖线落在横尺上',row(20,150,[V(90,150),ruler(180),(()=>{const x=10+18+5*16;return group(10,0,ruler(180))+V(x,150);})()],['左眼','右眼','合起来看见的']));
    const grid=repeat(19,i=>line(i*10,0,i*10,150,'#7e8787',.9)+line(0,i*10,200,i*10,'#7e8787',.9))+line(190,0,190,150,'#7e8787',.9);
    const plus=(c=ink)=>rect(72,12,36,126,c,'none')+rect(27,57,126,36,c,'none');
    save('cross',700,420,'图二：不同轮廓的竞争',row(20,150,[line(16,62,164,62,ink,4)+line(16,88,164,88,ink,4),line(76,14,76,136,ink,4)+line(104,14,104,136,ink,4),
            group(10,0,line(76,14,76,136,ink,4)+line(104,14,104,136,ink,4)+[62,88].map(y=>line(16,y,66,y,ink,4)+line(114,y,164,y,ink,4)).join(''))])
        +row(220,150,[grid,plus(),grid+group(10,0,plus())+`<clipPath id="heart"><rect x="85" y="60" width="30" height="30"/></clipPath>`+rect(84,59,32,32,'#fff','none')+repeat(4,i=>line(85+i*10,59,85+i*10,91,'#7e8787',.9)+line(84,60+i*10,116,60+i*10,'#7e8787',.9))
            +`<g opacity=".6">`+[[78,20,4,40],[118,20,4,40],[78,92,4,40],[118,92,4,40],[34,54,46,4],[34,92,46,4],[120,54,46,4],[120,92,46,4]].map(([x,y,w,h])=>rect(x,y,w,h,'#fff','none')).join('')+'</g>']));
    const num=(x,s)=>text(x,142,s,14,red);
    save('pairs',700,420,'图三：两对间隔不同的竖线',[[20,46,36],[220,52,28]].map(([y,a,b],j)=>row(y,150,[V(90-a/2,128)+V(90+a/2,128)+num(90-a/2,4)+num(90+a/2,3),V(90-b/2,128)+V(90+b/2,128)+num(90-b/2,2)+num(90+b/2,1),
        V(100-(a+b)/4,128)+V(100+(a+b)/4,128,j?4:4)+(j?rect(97.5,14,5,100,'#b9bcba','none'):'')+text(100-(a+b)/4,142,'后',13,teal)+text(100+(a+b)/4,142,'前',13,teal)])).join(''));
    const ring=(x,y,r,w=2.6)=>circle(x,y,r,'none',ink,w);
    save('circles',700,620,'图四：圆与直线的双眼合成',row(20,150,[ring(90,75,60)+ring(90,75,44),ring(90,75,60)+ring(90,75,36),ring(100,75,60)+ring(100,75,40)])
        +row(220,150,[[62,50,36,20],[62,44,36,25],[62,47,36,22.5]].map((q,i)=>q.map(r=>ring(i===2?100:90,75,r)).join('')))
        +row(420,150,[[36,58,106,144],[36,74,120,144],[46,76,123,154]].map((q,i)=>(i===2?[46,76,123,154]:i?[36,74,122,144]:[36,58,106,144]).map(x=>V(x,150)).join(''))));
    const tick=(x,s,h=150)=>[52,72].map(y=>line(x,y,x+s*12,y,ink,3)).join('');
    save('ticks',700,200,'图五：在线上做记号',row(20,150,[V(66,150)+V(114,150)+tick(66,1)+tick(114,-1),V(72,150)+V(108,150)+tick(72,-1)+tick(108,1),V(78,150)+V(122,150)+tick(78,1)+tick(78,-1)+tick(122,1)+tick(122,-1)]));
    const mosaic=(cx,cy,R,on)=>{const out=[],a=8;for(let r=-Math.ceil(R/7);r<=Math.ceil(R/7);r++)for(let c=-Math.ceil(R/a);c<=Math.ceil(R/a);c++){const x=c*a+(r&1?a/2:0),y=r*7;if(Math.hypot(x,y)<R)out.push([x,y]);}
        return path(out.map(([x,y])=>`M${n2(cx+x-3.4)} ${n2(cy+y)}a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0`).join(''),'#b8b09a',.8,'#f4ead0');};
    save('circle',720,360,'图六：一个点对着一个圈',mosaic(170,160,130)+mosaic(550,160,130)+dot(170,160,5.5,red)+circle(550,160,70,'#1b667122',teal,2.6)+line(480,160,620,160,teal,1.4)
        +dot(526,132,5.5,red)+label([526,132],'甲',0,-10,ink,17,'')+dot(586,184,5.5,red)+label([586,184],'乙',0,-10,ink,17,'')+dot(636,104,5.5,ink)+label([636,104],'丙',0,-10,ink,17,'')
        +arrow(186,156,466,156,teal,1.8)+text(360,130,'同它合成一个的',15,teal)+text(550,214,'约 17 个视锥宽',13,teal)+text(170,322,'左眼的一个点',16)+text(550,322,'右眼的一个圈',16));
    // Projection lines from each eye through its own lines in one picture plane.
    const pl=-150;
    const shiftless=(()=>{ // parallel stereo pair: each picture sits in front of its own eye
        const e=62,A=(xl,xr)=>meet([-e,0],[-e+xl,pl],[e,0],[e+xr,pl]);
        const scene=(ls,rs,names,extra='')=>{const all=ls.flatMap(([a])=>rs.map(([b])=>A(a,b))),top=Math.min(...all.map(p=>p[1]))-34,k=top/pl;
            return line(-120,pl,120,pl,'#8a8478',2)+ls.map(([x])=>line(-e,0,-e+x*k,top,blue,1.5)).join('')+rs.map(([x])=>line(e,0,e+x*k,top,red,1.5)).join('')
                +ls.map(([x,s])=>dot(-e+x,pl,3.8)+text(-e+x+(x===Math.min(...ls.map(v=>v[0]))?-12:4),pl+18,s,15,blue)).join('')+rs.map(([x,s])=>dot(e+x,pl,3.8)+text(e+x+(rs.length>1&&x===Math.min(...rs.map(v=>v[0]))?-3:12),pl+18,s,15,red)).join('')
                +names.map(([i,j,s,dx,dy])=>{const p=A(ls[i][0],rs[j][0]);return dot(...p.map(n2),5.5,ink)+label(p,s,dx,dy,ink,18,/[a-d]/.test(s)?it:'');}).join('')+extra+eye(-e,0,'左眼')+eye(e,0,'右眼');};
        return {scene,A};})();
    const lone=shiftless.scene([[16,'3'],[34,'2']],[[-22,'1']],[[0,0,'甲',18,0],[1,0,'乙',18,6]]);
    const pair=shiftless.scene([[16,'4'],[48,'3']],[[-44,'2'],[-20,'1']],[[0,1,'a',0,-14],[1,1,'b',18,6],[0,0,'c',-18,6],[1,0,'d',0,28]]);
    {const {A}=shiftless,d=(a,b)=>-A(a,b)[1];assert(d(48,-44)<d(48,-20)&&d(48,-20)<d(16,-44)&&d(16,-44)<d(16,-20)&&d(34,-22)<d(16,-22));assert(A(48,-20)[0]>A(16,-44)[0]);}
    save('rays',720,760,'图九：投射线的交点',group(180,680,lone)+group(540,680,pair)+text(180,742,'一条配两条',16)+text(540,742,'两条配两条',16));
    save('four-cases',720,250,'图七：四种配法的前后位置',[['甲','1 配 4',[[44,34,1],[0,110,0],[72,150,0]]],['乙','2 配 3',[[44,160,1],[4,84,0],[88,72,0]]],['丙','1 配 3',[[70,128,1],[34,80,0],[6,52,0]]],['丁','2 配 4',[[20,70,1],[48,124,0],[78,150,0]]]].map(([n,s,p],i)=>group(24+i*174,20,
        rect(0,0,150,180,'#fff',ink,1.3)+p.map(([x,y,b])=>b?circle(x+18,y,9,ink,ink,1):circle(x+18,y,5,'#fff',ink,2)).join('')+text(75,204,n+'　'+s,15)+(i?'':text(140,18,'远',13,teal,right)+text(140,172,'近',13,teal,right)))).join(''));
    save('limiting',700,200,'图八：一条线配两条线',row(20,150,[V(80,128)+V(98,128)+text(76,142,'甲',14,red)+text(102,142,'乙',14,red),V(90,128)+text(90,142,'丙',14,red),V(90,128,3.4)+V(110,128,5)+text(84,142,'后',13,teal)+text(116,142,'前',13,teal)]));
    const tower=(d,x,pole)=>{const w=300,h=230,tx=128,hx=tx+d; // the house is drawn behind the tower but its disparity puts it in front
        return `<clipPath id="t${d}"><rect x="${x}" y="20" width="${w}" height="${h}"/></clipPath>`+`<g clip-path="url(#t${d})">`+group(x,20,rect(0,0,w,h,'#eaf0ee','none')+path('M0 168Q80 150 160 160T300 150V230H0Z','none',0,'#d9d3b4')+path('M20 230L120 168H176L290 230Z','none',0,'#e8dcc0')
            +group(hx+54,176,rect(-40,-52,80,52,'#d8a987',ink,1.6)+path('M-48 -52L0 -84L48 -52Z',ink,1.6,'#9e5442')+[-26,-4,18].map(z=>rect(z,-38,11,14,cream,ink,1)).join('')+rect(-4,-18,11,18,'#6d4a35',ink,1))
            +group(tx,190,[0,1,2,3,4].map(i=>path(`M${-30+i*4} ${-i*30}H${30-i*4}L${26-i*4} ${-22-i*30}H${-26+i*4}Z`,ink,1.4,'#e5cf9c')+path(`M${-36+i*4} ${-22-i*30}Q0 ${-34-i*30} ${36-i*4} ${-22-i*30}L${28-i*4} ${-30-i*30}H${-28+i*4}Z`,ink,1.3,teal)).join('')+line(0,-152,0,-176,ink,2.4)+circle(0,-172,3,brass,ink,1))
            +line(pole,214,pole,46,'#5d4632',5)+line(pole-14,58,pole+14,58,'#5d4632',4)+path('M'+(pole-14)+' 56Q160 78 300 44M'+(pole+14)+' 56Q180 82 300 54','#57534b',1.1))+'</g>'+rect(x,20,w,h,'none',ink,1.6);};
    save('tower',680,290,'图十：宝塔与房子的立体图',tower(64,26,40)+tower(50,354,30)+text(176,274,'左眼',16)+text(504,274,'右眼',16));
}

function hering() {
    const save=volume('hering-kries');
    const halo=(id,stops)=>`<radialGradient id="${id}">`+stops.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')+'</radialGradient>';
    save('halo',720,330,'图一：白圆和它的余像',rect(20,20,330,270,'#101214',ink,1.4)+circle(185,155,42,'#fffdf4','none')+dot(185,155,3,red)+halo('h',[[0,'#ece9dc'],[.3,'#ece9dc'],[.5,'#a5a69f'],[.75,'#5b5f60'],[1,'#3b3f41']])
        +rect(370,20,330,270,'#3b3f41',ink,1.4)+circle(535,155,132,'url(#h)','none')+circle(535,155,42,'#0c0e0f','none')+text(185,316,'盯住红点',16)+text(535,316,'闭上眼以后',16));
    const sq=(x,c)=>[-1,1].map(s=>rect(x+(s<0?-76:6),100,70,70,c,'none')).join('');
    save('squares',720,300,'图二：两个方块之间的亮缝',[0,1,2].map(i=>{const x=126+i*234,g=i?'#3b3f41':'#101214';return `<clipPath id="q${i}"><rect x="${x-112}" y="20" width="224" height="230"/></clipPath><g clip-path="url(#q${i})">`+rect(x-112,20,224,230,g,'none')
        +(i===1?`<filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="11"/></filter><g filter="url(#gl)">`+rect(x-86,90,172,90,'#9c9d96','none')+'</g>':'')
        +(i<2?sq(x,i?'#0c0e0f':'#fffdf4'):'')+(i?(i===1?rect(x-6,98,12,74,'#fffbe6','none'):`<filter id="gm" x="-200%" width="500%"><feGaussianBlur stdDeviation="3"/></filter><g filter="url(#gm)">`+rect(x-6,98,12,74,'#e9e6d6','none')+'</g>'):dot(x,135,2.6,red))+'</g>'+rect(x-112,20,224,230,'none',ink,1.4)+text(x,276,['甲　盯住红点','乙　刚闭上眼','丙　过一会儿'][i],16);}).join(''));
    save('ratio',720,350,'图三：灰色的标尺',(()=>{const x0=70,w=580,y=170,h=110,X=t=>x0+t*w;
        return repeat(60,i=>rect(n2(X(i/60)),y-7,n2(w/60+.4),14,gray(i/59),'none'))+rect(x0,y-7,w,14,'none',ink,1.2)+poly([[X(0),y-7],[X(1),y-7],[X(1),y-7-h]],ink,1.8,'#fffdf4')+poly([[X(0),y+7],[X(1),y+7],[X(0),y+7+h]],ink,1.8,'#4a4e50')
            +[[1/3,'1∶2'],[1/2,'1∶1'],[2/3,'2∶1']].map(([t,s])=>line(X(t),y-7,X(t),y-7-h*t,red,3)+line(X(t),y+7,X(t),y+7+h*(1-t),'#e59a86',3)+text(X(t),y-20-h*t,s,17,red)).join('')
            +text(x0,y-20,'黑',18)+text(X(1)+26,y+6,'白',18)+text(X(1)-60,y-26,'白的份量',15)+text(x0+54,y+36,'黑的份量',15,'#fffdf4')+text(360,332,'每一点：上面的线比下面的线，就是白比黑',15);})());
    save('balance',720,300,'图四：视觉物质的收支',[['看见亮色','水位下降',.35,7,2.4],['看见中灰','水位不变',.6,4.5,4.5],['看见暗色','水位上升',.85,2.4,7]].map(([s,t,l,out,inn],i)=>{const x=40+i*232,h=120,yy=80+h*(1-l);
        return rect(x,yy,170,h*l,'#8fb8c4','none')+path(`M${x} 80V200H${x+170}V80`,ink,3)+rect(x-6,34,40,14,'#b59054',ink,1.2)+path(`M${x+34} 41H${x+44}V${n2(yy)}`,teal,inn)+rect(x+126,200,14,14,'#b59054',ink,1.2)+path(`M${x+133} 214V244`,red,out)
            +line(x-10,128,x+10,128,'#5b6668',1.3)+(i===1?'':arrow(x+100,i?150:n2(yy-34),x+100,i?112:n2(yy-6),ink,2.4))+text(x+12,26,'合成',14,teal)+text(x+162,236,'分解',14,red)+text(x+85,270,s,17,ink,bold)+text(x+85,291,t,14);}).join(''));
    save('contrast',720,470,'图五：对比和相互压低',[[60,'#0f1113'],[370,'#fffef9']].map(([x,c])=>rect(x,20,290,150,c,ink,1.4)+rect(x+110,60,70,70,'#8a8a8a','none')).join('')+text(205,196,'显得亮',16)+text(515,196,'显得暗',16)
        +(()=>{const f=x=>x>-60&&x<60?64:-46*Math.exp(-(Math.abs(x)-60)/62),y=350;return line(60,y,660,y,thin,1.4,dash)+path(curve([[60,y+46*Math.exp(-(300-60)/62)],...sample(60,t=>-300+t*240).map(x=>[360+x,y-f(x-1e-6)]),[300,y-64],[420,y-64],...sample(60,t=>60+t*240).map(x=>[360+x,y-f(x+1e-6)])]),red,2.8)
            +rect(300,y+66,120,12,'#f7cf55',ink,1.2)+rect(60,y+66,240,12,'#33383a',ink,1.2)+rect(420,y+66,240,12,'#33383a',ink,1.2)+text(360,y+102,'照在视网膜上的光',15)+text(360,y-76,'分解加强',15,red)+text(190,y+44,'合成加强',15,teal)+text(530,y+44,'合成加强',15,teal)+text(640,y-8,'平时',13,'#77715e');})());
    const wheel=[[0,'#d8342c'],[90,'#f2cf1d'],[180,'#1c9d58'],[270,'#2b62c4']];
    const hue=a=>{const i=Math.floor(a/90)%4;return mix(wheel[i][1],wheel[(i+1)%4][1],a%90/90);};
    save('circle',560,520,'图六：对立色的色环',repeat(120,i=>{const a=i*3-91.6,b=a+3.3,[p,q,r,s]=[polar(190,a,280,250),polar(190,b,280,250),polar(122,b,280,250),polar(122,a,280,250)];return path(`M${p}A190 190 0 0 1 ${q}L${r}A122 122 0 0 0 ${s}Z`,'none',0,hue(i*3));})
        +circle(280,250,190,'none',ink,1.8)+circle(280,250,122,'none',ink,1.8)+line(280,140,280,360,ink,1.8,dash)+line(170,250,390,250,ink,1.8,dash)+rect(226,232,108,36,paper,'none')+text(280,257,'有你没我',19)
        +[[280,44,'红'],[500,258,'黄'],[280,474,'绿'],[60,258,'蓝']].map(([x,y,s])=>text(x,y,s,24,ink,bold)).join('')+text(446,96,'橙',17)+text(114,96,'紫',17)+text(446,418,'黄绿',17)+text(112,418,'蓝绿',17));
    save('triangle',560,440,'图七：一种绿的全部浓淡',(()=>{const G=[430-188*Math.sqrt(3),220],W=[430,32],K=[430,408],N=16,at=(g,w)=>G.map((v,i)=>v*g+W[i]*w+K[i]*(1-g-w));const cells=[];
        for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){const t=[[i,j],[i+1,j],[i,j+1]],u=[[i+1,j],[i+1,j+1],[i,j+1]];for(const c of i+j<N-1?[t,u]:[t]){const g=c.reduce((s,p)=>s+p[0],0)/3/N,w=c.reduce((s,p)=>s+p[1],0)/3/N,k=1-g-w;const rgb=[20*g+255*w+12*k,165*g+255*w+12*k,90*g+255*w+12*k].map(v=>Math.round(Math.min(255,v)).toString(16).padStart(2,'0')).join('');cells.push(poly(c.map(([a,b])=>at(a/N,b/N)),'#'+rgb,.8,'#'+rgb));}}
        return cells.join('')+poly([G,W,K],ink,2)+[.25,.5,.75].map(t=>line(...at(t,0),...at(t,1-t),'#fff8',1.2)+line(...at(0,t),...at(1-t,t),'#fff8',1.2)+line(...at(0,1-t),...at(1-t,0),'#fff8',1.2)).join('')+label(G,'绿',-22,6,ink,20,'')+label(W,'白',26,8,ink,20,'')+label(K,'黑',26,4,ink,20,'')+text(470,226,'灰',17)+text(200,86,'越往上越白',15)+text(200,372,'越往下越黑',15)+text(40,300,'越往左越纯',15,ink,left);})());
    save('spectra',720,560,'图八：三种物质各自看到的光谱',(()=>{const X=n=>60+(700-n)/300*600,w=[[700,'#c4281f'],[620,'#e8571c'],[578,'#f2d21f'],[505,'#1f9f58'],[470,'#2a5fc6'],[400,'#6b3aa0']];
        const col=n=>{const i=w.findIndex((v,j)=>j<5&&n<=v[0]&&n>=w[j+1][0]);return mix(w[i][1],w[i+1][1],(w[i][0]-n)/(w[i][0]-w[i+1][0]));};
        const g=(n,m,s)=>Math.exp(-((n-m)**2)/2/s/s);
        const curves=[['黑白物质',n=>g(n,570,46),()=>'#fffdf4'],['蓝黄物质',n=>n>505?.85*g(n,585,38)*Math.min(1,(n-505)/25):-.8*g(n,455,26)*Math.min(1,(505-n)/22),n=>n>505?'#f2d21f':'#2a5fc6'],['红绿物质',n=>n>578?.8*g(n,628,28)*Math.min(1,(n-578)/22):n>470?-.75*g(n,526,24)*Math.min(1,(578-n)/24,(n-470)/18):.35*g(n,430,18)*Math.min(1,(470-n)/20),n=>n>578||n<470?'#d8342c':'#1c9d58']];
        const base=[150,290,430];
        return repeat(60,i=>rect(n2(60+i*10),20,10.5,22,col(699-i*5),'none'))+curves.map(([s,f,c],k)=>{const y=base[k];return (k===0?[[400,700]]:k===1?[[505,700],[400,505]]:[[578,700],[470,578],[400,470]]).map(([a,b])=>path(curve([[X(b),y],...sample(60,t=>b+(a-b)*t).map(n=>[X(n),y-f(n)*88]),[X(a),y]])+'Z',ink,1.6,c((a+b)/2))).join('')+line(60,y,660,y,ink,1.4)+text(656,y-60,s,16,ink,right);}).join('')
            +[[578,'纯黄'],[505,'纯绿'],[470,'纯蓝']].map(([n,s])=>line(X(n),46,X(n),500,ink,1.2,dash)+text(X(n),522,s,16)).join('')+text(270,272,'黄',16)+text(552,318,'蓝',16,'#fff')+text(204,408,'红',16,'#fff')+text(408,462,'绿',16,'#fff')+text(600,425,'红',15,'#fff')+text(60,548,'长波',14,'#77715e')+text(660,548,'短波',14,'#77715e');})());
    save('gaslight',720,280,'图九：黄和蓝的推力渐渐相等',[['刚进屋',16,'看着发黄'],['过一会儿',7,'黄淡了'],['适应以后',0,'没有颜色了']].map(([s,a,t],i)=>{const x=125+i*235,rad=a*Math.PI/180,l=[x-72*Math.cos(rad),90+72*Math.sin(rad)],r=[x+72*Math.cos(rad),90-72*Math.sin(rad)],Y=[22,17,12.5][i];
        return path(`M${x-26} 196H${x+26}L${x+5} 90H${x-5}Z`,ink,1.6,brass)+line(...l,...r,ink,5)+dot(x,90,6)+[[l,'#f2cf1d','黄',Y],[r,'#2b62c4','蓝',12.5]].map(([p,c,n,q])=>line(...p,p[0]-24,p[1]+46,ink,1)+line(...p,p[0]+24,p[1]+46,ink,1)+path(`M${n2(p[0]-30)} ${n2(p[1]+46)}H${n2(p[0]+30)}Q${n2(p[0])} ${n2(p[1]+62)} ${n2(p[0]-30)} ${n2(p[1]+46)}Z`,ink,1.4,cream)+circle(n2(p[0]),n2(p[1]+45-q),q,c,ink,1.2)+text(p[0],p[1]+82,n,15)).join('')+text(x,234,s,17,ink,bold)+text(x,258,t,15);}).join(''));
    save('patch',640,300,'图十：试光和对照光',path('M320 30A110 110 0 0 0 320 250Z','none',0,'#c9c3a6')+path('M320 30A110 110 0 0 1 320 250Z','none',0,'#8fb1d8')+circle(320,140,110,'none',ink,2.4)+line(320,30,320,250,ink,1.4,dash)+circle(320,140,17,paper,ink,1.6)+text(320,147,'=',22)
        +text(262,146,'试光',17)+text(378,146,'对照光',17)+text(100,120,'先照过黄光',17)+text(100,146,'改过调',17)+text(546,134,'先前没照过',17)+text(320,282,'左边实际是白光，右边实际是淡蓝光，感觉却一样',15));
    save('disc',480,440,'图十一：转盘',(()=>{const c=[240,200],wedge=(r,a,b,f)=>{const p=polar(r,a,...c),q=polar(r,b,...c);return path(`M${c}L${p}A${r} ${r} 0 ${b-a>180?1:0} 1 ${q}Z`,ink,1.4,f);};
        return wedge(170,-150,30,'#26292b')+wedge(170,30,210,'#fffdf4')+wedge(118,-150,-20,'#2b62c4')+wedge(118,-20,90,'#fffdf4')+wedge(118,90,210,'#26292b')+circle(...c,7,brass,ink,1.6)+dot(...polar(118,-85,...c),6,red)
            +line(...polar(118,-85,...c),392,50,red,1.3)+text(396,44,'盯住这里',15,red,left)+path('M408 270A184 184 0 0 1 330 362',ink,2)+arrow(340,355,329,363,ink,2)+text(240,408,'先盯三十到六十秒，再转',16);})());
    const T=[[320,26],[70,440],[570,440]]; // S, L, M corners
    save('tafel',640,500,'图十二：颜色图上的改调',(()=>{const at=([s,l,m])=>{const k=s+l+m;return [0,1].map(i=>(T[0][i]*s+T[1][i]*l+T[2][i]*m)/k);},kf=[1,.6,.6];
        const locus=[[.02,.86,.12],[.02,.72,.26],[.03,.6,.37],[.05,.5,.45],[.12,.41,.47],[.3,.32,.38],[.55,.22,.23],[.78,.13,.09],[.88,.09,.03]];
        const inner=[];for(const v of [[.1,.62,.28],[.1,.48,.42],[.25,.5,.25],[.28,.4,.32],[.45,.34,.21],[.6,.24,.16],[.42,.42,.16]])inner.push(v);
        return poly(T,ink,1.8,cream)+path(curve(locus.map(at))+'Z',ink,2.2,'#efe7cf')+inner.map(v=>{const p=at(v),q=at(v.map((c,i)=>c*kf[i]));return arrow(...p.map(n2),...q.map(n2),blue,2,8)+dot(...p.map(n2),4.2,ink);}).join('')
            +line(...T[1],...T[2],red,4)+T.map(p=>circle(...p,9,red,ink,1.6)).join('')+text(346,30,'蓝的成分',16,ink,left)+text(70,474,'红的成分',16)+text(570,474,'绿的成分',16)+text(320,474,'红点、红线上的点都不动',16,red)+text(412,300,'弯线里是',14,'#77715e')+text(412,320,'真实的光',14,'#77715e');})());
    save('white-fatigue',640,300,'图十三：白疲劳以后需要的色光',[['蓝',270,97,'#2b62c4'],['红',270,84,'#d8342c'],['黄',270,97,'#f2cf1d']].map(([s,a,b,c],i)=>{const y=24+i*84,k=1.5;return text(36,y+36,s,22,ink,bold)+rect(134,y,a*k,26,c,ink,1.2)+rect(134,y+32,b*k,26,c,ink,1.2)+text(124,y+19,'疲劳处',14,ink,right)+text(124,y+51,'旁边',14,ink,right)+text(144+a*k,y+19,a+'°',16,ink,left)+text(144+b*k,y+51,b+'°',16,ink,left);}).join('')+text(330,290,'彩色扇形的角度，两处看着一样浓',15));
    save('drift',720,220,'图十四：盯久了颜色朝哪边变',(()=>{const X=n=>40+(700-n)/300*640,w=[[700,'#a81d18'],[620,'#e8571c'],[578,'#f2d21f'],[505,'#1f9f58'],[470,'#2a5fc6'],[400,'#6b3aa0']];
        const col=n=>{const i=w.findIndex((v,j)=>j<5&&n<=v[0]&&n>=w[j+1][0]);return mix(w[i][1],w[i+1][1],(w[i][0]-n)/(w[i][0]-w[i+1][0]));};
        return repeat(75,i=>rect(n2(40+i*640/75),84,9,46,col(699-i*4),'none'))+rect(40,84,640,46,'none',ink,1.4)+[[560,'黄'],[500,'绿'],[460,'蓝']].map(([n,s])=>line(X(n),70,X(n),144,ink,2.6)+text(X(n),166,n,17)+text(X(n),188,s,16)).join('')
            +[[690,572],[508,552],[492,468],[404,452]].map(([a,b])=>arrow(n2(X(a)),50,n2(X(b)),50,red,2.4,10)).join('')+text(40,150,'700',14)+text(680,150,'400',14);})());
}
for (const draw of [kruppa,lambert,panum,hering]) draw();
