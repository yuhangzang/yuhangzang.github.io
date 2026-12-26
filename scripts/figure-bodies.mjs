// Jointed runners, horses, gulls and dancers shared by the Marey and Plateau figures.
import { path, circle, n2, polar } from './figure-kit.mjs';

const limb=(points,c,w)=>path('M'+points.map(p=>p.map(n2).join(' ')).join('L'),c,w);
// Angles are degrees from straight down, positive forwards (to the right).
const joint=(p,angle,r)=>polar(r,90-angle,...p);
export function runner(x,y,phase,{size=1,color='#302e28',width=6,stride=34,lean=9,arms=true,head=true}={}) {
    const s=size, hip=[x,y], shoulder=joint(hip,180-lean,38*s);
    const leg=f=>{
        const a=stride*Math.sin(f)+4, bend=8+stride*1.35*Math.max(0,Math.cos(f-.35))**1.5;
        const knee=joint(hip,a,30*s), foot=joint(knee,a-bend,30*s);
        return [hip,knee,foot,joint(foot,a-bend+78,10*s)];
    };
    const arm=f=>{const a=stride*.9*Math.sin(f)-lean/2,elbow=joint(shoulder,a,19*s);return [shoulder,elbow,joint(elbow,a+(stride>25?72:18),17*s)];};
    const [hx,hy]=joint(hip,180-lean,53*s);
    return limb(leg(phase+Math.PI),color,width*s*.85)+(arms?limb(arm(phase),color,width*s*.7):'')
        +limb([hip,shoulder],color,width*s*1.8)+limb(leg(phase),color,width*s)+(arms?limb(arm(phase+Math.PI),color,width*s*.75):'')
        +(head?circle(n2(hx),n2(hy),n2(9*s),color,color,1):'');
}
// phase is the front pair's phase; lag is how far the hind pair runs ahead of it.
export function horse(x,y,phase,lead=0,{size=1,color='#5b4632',far='#a8927a',part='all'}={}) {
    const at=(a,b)=>[x+a*size,y+b*size];
    const leg=(root,f,hind,c)=>{
        const swing=20*Math.sin(f), lift=Math.max(0,Math.cos(f));
        const knee=joint(root,swing+(hind?-6:4),24*size), foot=joint(knee,swing+(hind?8:-3)-(hind?34:44)*lift,25*size);
        return limb([root,knee,foot],c,5*size)+limb([foot,joint(foot,60-20*lift,6*size)],c,5.5*size);
    };
    const front=part!=='hind', hind=part!=='front', tau=2*Math.PI, h=phase+lead*tau;
    const F=at(33,8),H=at(-35,8);
    let art=(front?leg(F,phase+Math.PI,false,far):'')+(hind?leg(H,h+Math.PI,true,far):'');
    const p=(d)=>d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(_,a,b)=>at(+a,+b).map(n2).join(' '));
    if(hind) art+=path(p('M0,-14C-14,-19 -30,-21 -42,-13C-51,-6 -48,9 -40,13C-26,17 -12,15 0,14Z'),color,1,color)+path(p('M-45,-11C-61,-9 -60,10 -65,21'),color,4*size);
    if(front) art+=path(p('M0,-14C12,-16 20,-18 27,-23C38,-33 44,-44 50,-53L53,-60L57,-53C64,-48 71,-41 75,-34L70,-29L59,-35C54,-26 50,-14 44,-1C40,11 28,15 0,14Z'),color,1,color);
    art+=(front?leg(F,phase,false,color):'')+(hind?leg(H,h,true,color):'');
    return art;
}
export function gull(x,y,phase,{size=1,color='#302e28',fill='#fffdf4'}={}) {
    const w=Math.sin(phase), q=Math.sin(phase-.9), P=(a,b)=>n2(x+a*size)+' '+n2(y+b*size);
    return path(`M${P(0,0)}Q${P(-13,-17*w-5)} ${P(-24,-13*w)}Q${P(-34,-20*q)} ${P(-45,-25*q+3)}Q${P(-31,-13*q+5)} ${P(-22,-9*w+6)}Q${P(-10,-5*w+6)} ${P(0,7)}Q${P(10,-5*w+6)} ${P(22,-9*w+6)}Q${P(31,-13*q+5)} ${P(45,-25*q+3)}Q${P(34,-20*q)} ${P(24,-13*w)}Q${P(13,-17*w-5)} ${P(0,0)}Z`,color,1.3,fill)
        +path(`M${P(-4,-3)}Q${P(0,-10)} ${P(4,-3)}L${P(3,12)}L${P(6,18)}H${n2(x-6*size)}L${P(-3,12)}Z`,color,1.3,fill);
}
export function dancer(x,y,turn,{size=1,ink='#302e28',dress='#a63426',skin='#f1ddaf'}={}) {
    // A plan view of the body is turned by the angle `turn` and seen from the side.
    const P=(a,b)=>n2(x+a*size)+' '+n2(y+b*size), c=Math.cos(turn), s=Math.sin(turn);
    const leg=`M${P(0,-34)}Q${P(-19*s-3*c,-27)} ${P(-15*s*1.2-15*c,-20)}L${P(-4*s-6*c,-14)}`;
    const arm=(side)=>{const u=side*c*15+s*8;return `M${P(side*c*6,-60)}Q${P(u*1.35,-66)} ${P(u*1.25,-52)}`;};
    return path(leg,ink,4.4*size)+path(`M${P(0,-34)}L${P(0,-3)}L${P(1.6,0)}`,ink,4.4*size)
        +(c<0?path(arm(1),ink,3*size)+path(arm(-1),ink,3*size):'')
        +path(`M${P(-3-3*Math.abs(c),-62)}L${P(3+3*Math.abs(c),-62)}L${P(4,-46)}Q${P(18,-37)} ${P(17,-30)}Q${P(0,-25)} ${P(-17,-30)}Q${P(-18,-37)} ${P(-4,-46)}Z`,ink,1.2,dress)
        +(c>=0?path(arm(1),ink,3*size)+path(arm(-1),ink,3*size):'')
        +circle(n2(x),n2(y-71*size),n2(7*size),c>-.2?skin:'#4a3426',ink,1.1)
        +(c>-.2?path(`M${P(-6.8,-71)}Q${P(-6,-80)} ${P(1,-79)}Q${P(8,-78)} ${P(6.8,-71)}Q${P(4+4*s,-77)} ${P(-6.8,-71)}Z`,'#4a3426',1,'#4a3426')+circle(n2(x+(4*s+2*c)*size),n2(y-71*size),n2(size*.95),ink,'none'):'')
        +circle(n2(x-5*s*size),n2(y-79*size),n2(3.2*size),'#4a3426',ink,1);
}
