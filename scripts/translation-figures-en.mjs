// Writes the English version of translation figures: the Chinese SVG with every label replaced from
// translation-figures-en.json. Labels too wide for the drawing are set smaller; Chinese labels that are
// stacked one character above another become one line of English, turned on its side.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';

const root=new URL('../static/imgs/translation/',import.meta.url);
const {figures,text,size={},shift={}}=JSON.parse(readFileSync(new URL('./translation-figures-en.json',import.meta.url),'utf8'));
const cjk=/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/, esc=s=>s.replace(/&(?!\w+;|#)/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const width=(s,f)=>[...s].reduce((w,c)=>w+(cjk.test(c)?1:/[ .,:;’'il|()]/.test(c)?.28:/[A-ZmwMW—]/.test(c)?.72:.5),0)*f;
const num=(tag,name)=>{ const m=tag.match(new RegExp(`\\b${name}="([-\\d.]+)`)); return m?+m[1]:null; };

// drawings whose column heads all stand upright, even those of one character
const upright=new Set(['mechanical-notation/fig-seven','mechanical-notation/plate-09']);

export function english(book,name) {
    const dict=text[book], id=`${book}/${name}`;
    let svg=readFileSync(new URL(`${id}.svg`,root),'utf8').replace(/<!--[\s\S]*?-->/g,'');
    const look=s=>{ const k=s.trim(); if(!(k in dict)) throw new Error(`${id}: no English for “${k}”`); return dict[k]; };
    const [,,w]=(svg.match(/viewBox="([^"]+)"/)?.[1]??'0 0 9999 0').split(/[\s,]+/).map(Number), base=num(svg.match(/<svg[^>]*>/)[0],'font-size')??16;
    // stacks of single characters
    const items=[...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map(m=>{
        const t=m[1].match(/transform="translate\(([-\d.]+)[ ,]([-\d.]+)\) rotate\(90\)/);
        return {m,tag:m[1],s:m[2],x:t?+t[1]+(num(m[1],'font-size')??base)*.1:num(m[1],'x'),y:t?+t[2]+11:num(m[1],'y')};
    });
    const stacks=[]; let run=null;
    for(const it of items) {
        if([...it.s].length===1 && run && Math.abs(run.at(-1).x-it.x)<3 && it.y>run.at(-1).y && it.y-run.at(-1).y<21) run.push(it);
        else { run=[...it.s].length===1?[it]:null; if(run) stacks.push(run); }
    }
    for(const s of stacks.reverse()) {
        const zh=s.map(i=>i.s).join('').replace(/（.*?）/,''), last=s.at(-1), first=s[0];
        if(!cjk.test(zh) || (s.length>1 ? !(zh in dict) : !upright.has(id))) continue;
        const f=num(first.tag,'font-size')??base, en=look(zh), paint=first.tag.match(/fill="[^"]*"/)?.[0]??'';
        const line=`<text transform="translate(${+(last.x+f*.33).toFixed(1)} ${+(last.y+2).toFixed(1)}) rotate(-90)" ${paint} font-size="${f}">${esc(en)}</text>`;
        for(const i of [...s].reverse()) svg=svg.slice(0,i.m.index)+(i===first?line:'')+svg.slice(i.m.index+i.m[0].length);
    }
    svg=svg.replace(/<(text|tspan)\b([^>]*)>([^<]*)/g,(all,el,tag,s)=>{
        if(!cjk.test(s) && !(s.trim() in dict)) return all;
        const en=look(s), key=s.trim(), f=num(tag,'font-size')??base, x=num(tag,'x')??0, anchor=tag.match(/text-anchor="(\w+)"/)?.[1]??(svg.match(/<svg[^>]*text-anchor="(\w+)"/)?.[1])??'start';
        const room=/transform/.test(tag)?Infinity:Math.max(anchor==='middle'?2*Math.min(x,w-x):anchor==='end'?x:w-x,0)-8;
        const fit=size[id]?.[key]??size[book]?.[key]??(room>20?Math.min(f,Math.floor(f*room/width(en,f)*2)/2):f);
        if(fit!==f) tag=/font-size=/.test(tag)?tag.replace(/font-size="[^"]*"/,`font-size="${fit}"`):`${tag} font-size="${fit}"`;
        const d=shift[id]?.[key]; if(d) tag=tag.replace(/\bx="[^"]*"/,`x="${x+d[0]}"`).replace(/\by="([^"]*)"/,(_,y)=>`y="${+y+d[1]}"`);
        return `<${el}${tag}>${esc(en)}`;
    }).replace(/<\/tspan>([^<]+)/g,(all,s)=>cjk.test(s)?`</tspan>${esc(look(s))}`:all)
      .replace(/aria-label="([^"]*)"/g,(all,s)=>cjk.test(s)?`aria-label="${esc(look(s))}"`:all)
      .replace(/<(title|desc)>([^<]*)</g,(all,el,s)=>cjk.test(s)?`<${el}>${esc(look(s))}<`:all);
    if(cjk.test(svg)) throw new Error(`${id}: Chinese left: ${svg.match(/.{20}[\u3000-\u303f\u3400-\u9fff\uff00-\uffef].{20}/)}`);
    return svg;
}

if(process.argv[1]?.endsWith('translation-figures-en.mjs')) for(const [book,names] of Object.entries(figures)) {
    mkdirSync(new URL(`${book}/en/`,root),{recursive:true});
    for(const name of names) try { writeFileSync(new URL(`${book}/en/${name}.svg`,root),english(book,name)); } catch(e) { console.error(e.message); process.exitCode=1; }
}
