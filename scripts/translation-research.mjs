import assert from 'node:assert/strict';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { biblatex } from '../assets/js/translation-formats.js';
import { personID, siteURL, structuredJSON } from './render-paper.mjs';

// Read the numbers from the published transcription. Do not silently substitute
// proposed emendations into the base values.
export function lambertRows(source) {
    const table = source.split('**747.**')[1].split('**748.**')[0];
    const rows = table.split('\n').filter(s => /^\| \d+ \|/.test(s)).map(line => {
        const [n,lg,ld,cf,a] = line.split('|').slice(1,-1).map(s => Number(s.trim().replace('¼','.25')));
        const result = (lg*cf/ld/.93)**2 * 6/5;
        assert(Number.isFinite(result-a));
        return [n,lg,ld,cf.toFixed(2),a.toFixed(4),result.toFixed(4),(result-a).toFixed(4)];
    });
    assert.deepEqual(rows.map(r=>r[0]), Array.from({length:11},(_,i)=>i+1));
    return rows;
}

export const researchSeries = [
    { id: 'notes', section: 'translations', key: 'notes', code: 'N', prefix: 'study-', label: 'Textual Note', icon: 'fa-solid fa-file-lines',
        zh: '底本比勘与数值复算', en: 'Collation and recalculation' },
    { id: 'math', section: 'blog', key: 'math', prefix: 'math-', label: 'Math & Proofs', icon: 'fa-solid fa-square-root-variable',
        zh: '数学推导、Lean 4 形式化与算法验证', en: 'Proofs, Lean 4 formalizations & algorithms' }
];

const field = (src, key) => src.match(new RegExp('^' + key + ': "(.+)"$', 'm'))[1];
const optField = (src, key) => src.match(new RegExp('^' + key + ': "(.+)"$', 'm'))?.[1] || '';
const months = ['Jan.','Feb.','Mar.','Apr.','May','Jun.','Jul.','Aug.','Sep.','Oct.','Nov.','Dec.'];
const codeNum = c => c ? Number(c.slice(1)) : 0;
const newest = (a, b) => b.date.localeCompare(a.date) || codeNum(b.code) - codeNum(a.code);

function studyPage(entry, series, lang, content, version, credit) {
    const owner = credit.owners[lang];
    const isZh = lang === 'zh';
    const { slug, code, date } = entry;
    const title = field(content, 'title'), description = optField(content, 'description');
    if (code) assert.equal(field(content, 'book_number'), code, slug);
    const id = (isZh ? '' : 'en-') + series.prefix + slug;
    const url = series.url + slug + '/', URL = siteURL + url;
    const name = credit[lang], language = isZh ? 'zh-CN' : 'en';
    const baseLabel = isZh ? series.title : series.label;
    const label = code ? `${baseLabel} ${code}` : baseLabel;
    const parts = date.split('-').map(Number);
    const [year, month, day] = parts;
    const csl = {id, type:'article', title, author:[owner], issued:{'date-parts':[parts]},
        language, URL, ...(description ? {abstract:description} : {}), version, note:label + (isZh ? '。' : '.')};
    const text = isZh ? `${name}（${date}）。〈${title}〉，${label}，v${version}。 ${URL}`
        : `${name} (${date}). ${title}, ${label}. ${URL}`;
    const citeBox = {
        author: name,
        dateEn: `${months[month - 1]} ${day}, ${year}`,
        displayTitle: isZh ? '《' + title.replaceAll('《','〈').replaceAll('》','〉') + '》' : title,
        url: URL, bibtex: biblatex(csl)
    };
    const tags = [['citation_title',title],['citation_author',owner.family+', '+owner.given],['citation_author_orcid',credit.orcid],
        ['citation_publication_date',date.replaceAll('-','/')],['citation_language',language],['citation_public_url',URL],
        ['DC.creator',name],['DC.type','Text'],['DC.identifier',URL]];
    const schema = structuredJSON({
        '@context':'https://schema.org','@type':'ScholarlyArticle','@id':URL+'#text',url:URL,mainEntityOfPage:URL,
        name:title,headline:title,...(description ? {abstract:description} : {}),version,inLanguage:language,datePublished:date,
        author:[{'@type':'Person','@id':personID,name,alternateName:isZh ? credit.en : credit.zh,sameAs:credit.orcid}]
    });
    const loc = entry[lang] || {};
    const cardCover = isZh ? (entry.cover || '') : (entry.enCover || entry.cover || '');
    return {...entry, kind:'study', lang, url, title, description,
        cardCover, cardTags: loc.tags || [], cardSummary: loc.summary || description,
        citeBox, bookURL:url, owner, csl, text, schema, tags,
        exportBase:'/data/translations/'+id};
}

export async function addResearch(directory, books, library) {
    const source = name => readFile(path.join(directory,name),'utf8');
    const raw = JSON.parse(await source('data/translation_research.json'));
    const {version,date,doi} = raw;
    assert.match(version,/^\d+\.\d+\.\d+(?:-rc\.\d+)?$/);
    assert.equal(new Date(date).toISOString().slice(0,10), date);
    if (doi) assert.match(doi,/^10\.5281\/zenodo\.\d+$/);
    const {pages} = library;
    const englishEditions = new Map(books.map(b => [b.url, b.enUrl]));
    const series = {zh: [], en: []};
    for (const spec of researchSeries) {
        const entries = (raw[spec.key] ?? []).map(e => ({...e, date:e.date || date})).sort(newest);
        const codes = new Set();
        for (const {code, date, workUrl, slug} of entries) {
            assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug), slug);
            assert.equal(new Date(date).toISOString().slice(0,10), date);
            if (spec.code) {
                assert(code && code.startsWith(spec.code) && /^[A-Z]\d{3,}$/.test(code) && !codes.has(code), code);
                codes.add(code);
            }
            if (workUrl) assert(pages[workUrl], `Unknown workUrl ${workUrl}`);
        }
        for (const entry of entries) {
            for (const c of [entry.cover, entry.enCover].filter(Boolean)) {
                assert(existsSync(path.join(directory, 'static', c)), `Missing card cover ${c}`);
            }
        }
        for (const lang of ['zh', 'en']) {
            const isZh = lang === 'zh';
            const base = `content/${lang}/${spec.section}/${spec.id}/`;
            const title = field(await source(base + '_index.md'), 'title');
            const url = (isZh ? '/zh' : '') + `/${spec.section}/${spec.id}/`;
            const items = [];
            for (const entry of entries) {
                const file = base + entry.slug + '.md';
                if (!isZh && !existsSync(path.join(directory,file))) continue;
                const study = studyPage(entry, {...spec, url, title}, lang, await source(file), version, library);
                assert(!pages[study.url], study.url);
                pages[study.url] = study;
                items.push(study.url);
                if (entry.workUrl) {
                    const bookURL = pages[entry.workUrl].bookURL;
                    const volume = pages[isZh ? bookURL : englishEditions.get(bookURL)];
                    if (volume) (volume.related ??= []).push({series:title, url:study.url});
                }
            }
            const n = items.length;
            const unit = spec.id === 'notes' ? (n === 1 ? 'note' : 'notes') : (n === 1 ? 'entry' : 'entries');
            const cover = '/imgs/translation/' + spec.id + (isZh ? '/cover.svg' : '/cover-en.svg');
            const repos = [...new Set(items.map(u => pages[u].repo).filter(Boolean))];
            series[lang].push({id:spec.id, section:spec.section, icon:spec.icon, url, title, cover, repos, items, size:n,
                count:isZh ? `${n} 篇` : `${n} ${unit}`, description:spec[lang]});
        }
    }
    const lambert = books.find(b => b.id === 'lambert');
    const rows = lambertRows(await source('content'+lambert.url+'albedo.md'));
    return {version,date,doi,series,rows};
}
