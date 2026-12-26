// Shared drawing kit for the 1703–1914 lineage volumes.
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { path, rect, text, repeat } from './cover-plates.mjs';

export { path, rect, circle, text, group, repeat, gear, escape } from './cover-plates.mjs';
export const ink='#302e28', paper='#fbf8ef', brass='#b59054', pale='#f1ddaf', red='#a63426', teal='#1b6671', grey='#8c9d9b', night='#1d2226';
export const it='font-style="italic"', bold='font-weight="bold"', left='text-anchor="start"', right='text-anchor="end"', dash='stroke-dasharray="5 5"';
export const dot=(x,y,r=3,c=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
export const oval=(x,y,a,b,fill='none',c=ink,w=1.6,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
export const line=(a,b,c,d,s=ink,w=1.6,attr='')=>path(`M${n2(a)} ${n2(b)}L${n2(c)} ${n2(d)}`,s,w,'none',attr);
export const n2=n=>Math.round(n*100)/100;
export const curve=points=>'M'+points.map(([x,y])=>n2(x)+' '+n2(y)).join('L');
export const sample=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
export const polar=(r,deg,x=0,y=0)=>[n2(x+r*Math.cos(deg*Math.PI/180)),n2(y+r*Math.sin(deg*Math.PI/180))];
export function arrow(a,b,c,d,s=ink,w=1.8,size=8) {
    const t=Math.atan2(d-b,c-a)*180/Math.PI;
    return line(a,b,c,d,s,w)+path('M'+polar(size,t+152,c,d).join(' ')+'L'+[c,d].join(' ')+'L'+polar(size,t-152,c,d).join(' '),s,w);
}
const defs=`<defs><pattern id="shade" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="6" height="6" fill="#cfdedb"/><path d="M0 0V6" stroke="#3b7679" stroke-width="2"/></pattern><pattern id="bar" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="7" height="7" fill="#42494d"/><path d="M0 0V7" stroke="#d6c9a6" stroke-width="4"/></pattern></defs>`;
export const shade='url(#shade)', bar='url(#bar)';

export function volume(id) {
    const dir=new URL('../static/imgs/translation/'+id+'/',import.meta.url);
    mkdirSync(dir,{recursive:true});
    return (name,w,h,title,body,ground=paper)=>{
        assert(!/NaN|undefined/.test(body),id+'/'+name);
        writeFileSync(new URL(name+'.svg',dir),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}" font-family="Georgia,Songti SC,STSong,Noto Serif CJK SC,serif" text-anchor="middle" stroke-linejoin="round" stroke-linecap="round">
${ground?rect(0,0,w,h,ground,'none'):''}${defs}${body}
</svg>\n`);
    };
}
