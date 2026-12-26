import assert from 'node:assert/strict';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { personID, siteURL, structuredJSON } from './render-paper.mjs';

const root = '/zh/translations/';
const enRoot = '/translations/';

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

export async function addResearch(directory, books, {pages,zh,en,orcid}) {
    const source = name => readFile(path.join(directory,name),'utf8');
    const raw = JSON.parse(await source('data/translation_research.json'));
    const {version,date,notes,doi} = raw;
    const formalizations = raw.formalizations || [];
    const simulations = raw.simulations || [];
    assert.match(version,/^\d+\.\d+\.\d+(?:-rc\.\d+)?$/);
    assert.equal(new Date(date).toISOString().slice(0,10), date);
    if (doi) assert.match(doi,/^10\.5281\/zenodo\.\d+$/);
    const urls = new Map(books.map(b=>[b.id,b.url]));
    const {owner} = pages[books[0].url];
    const [enGiven, ...enRest] = en.split(' ');
    const enOwner = {family: enRest.join(' '), given: enGiven};
    const studies = [];
    const months = ['Jan.','Feb.','Mar.','Apr.','May','Jun.','Jul.','Aug.','Sep.','Oct.','Nov.','Dec.'];
    const field = (src, key) => src.match(new RegExp('^'+key+': "(.+)"$','m'))[1];

    const registerSeries = async (list, section, codePattern, idPrefix, zhLabel, enLabel) => {
        for (const entry of list) {
            const {slug,code,workUrl} = entry;
            const entryDate = entry.date || date;
            assert.equal(new Date(entryDate).toISOString().slice(0,10), entryDate);
            assert.match(code, codePattern);
            assert.equal(list.filter(n=>n.code===code).length, 1);
            assert(pages[workUrl], `Unknown workUrl ${workUrl}`);
            const url = `${root}${section}/${slug}/`;
            assert(!pages[url], url);
            const content = await source('content'+url.slice(0,-1)+'.md');
            const title = field(content, 'title'), description = field(content, 'description');
            const id = idPrefix + slug, URL = siteURL+url;
            const [y, m, d] = entryDate.split('-').map(Number);
            const monthShort = months[m - 1].replace('.', '');
            const csl = {id, type:'article', title, author:[owner], issued:{'date-parts':[entryDate.split('-').map(Number)]},
                language:'zh-CN', URL, abstract:description, version,
                note:`${zhLabel} ${code}。`};
            const work = `〈${title}〉，${zhLabel} ${code}`;
            const text = `${zh}（${entryDate}）。${work}，v${version}。 ${URL}`;
            const nestedTitle = title.replaceAll('《', '〈').replaceAll('》', '〉');
            const citeBox = {
                author: zh,
                dateEn: `${months[m - 1]} ${d}, ${y}`,
                displayTitle: `《${nestedTitle}》`,
                url: URL,
                bibtex: `@online{zang${y}-${slug},\n  title={${title}},\n  author={${zh}},\n  year={${y}},\n  month={${monthShort}},\n  url={${URL}},\n}`
            };
            const tags = [['citation_title',title],['citation_author',owner.family+', '+owner.given],['citation_author_orcid',orcid],
                ['citation_publication_date',entryDate.replaceAll('-','/')],['citation_language','zh-CN'],['citation_public_url',URL],
                ['DC.creator',zh],['DC.type','Text'],['DC.identifier',URL]];
            const schema = structuredJSON({
                '@context':'https://schema.org','@type':'ScholarlyArticle','@id':URL+'#text',url:URL,mainEntityOfPage:URL,
                name:title,headline:title,abstract:description,version,inLanguage:'zh-CN',datePublished:entryDate,
                author:[{'@type':'Person','@id':personID,name:zh,alternateName:en,sameAs:orcid}]
            });
            Object.assign(entry,{date:entryDate,url,title,description,citeBox});
            pages[url] = {...entry,kind:'study',bookURL:url,owner,csl,text,schema,tags,exportBase:'/data/translations/'+id};
            studies.push(csl);

            const enRelPath = path.join('content', 'en', 'translations', section, `${slug}.md`);
            if (existsSync(path.join(directory, enRelPath))) {
                const enUrl = `${enRoot}${section}/${slug}/`;
                assert(!pages[enUrl], enUrl);
                const enContent = await source(enRelPath);
                const enTitle = field(enContent, 'title'), enDesc = field(enContent, 'description');
                const enId = 'en-' + idPrefix + slug, enAbsUrl = siteURL + enUrl;
                const enCsl = {
                    id: enId, type: 'article', title: enTitle, author: [enOwner],
                    issued: {'date-parts': [entryDate.split('-').map(Number)]},
                    language: 'en', URL: enAbsUrl, abstract: enDesc, version,
                    note: `${enLabel} ${code}.`
                };
                const enCiteBox = {
                    author: en,
                    dateEn: `${months[m - 1]} ${d}, ${y}`,
                    displayTitle: enTitle,
                    url: enAbsUrl,
                    bibtex: `@online{zang${y}-en-${slug},\n  title={${enTitle}},\n  author={${en}},\n  year={${y}},\n  month={${monthShort}},\n  url={${enAbsUrl}},\n}`
                };
                const enTags = [
                    ['citation_title', enTitle], ['citation_author', `${enOwner.family}, ${enOwner.given}`], ['citation_author_orcid', orcid],
                    ['citation_publication_date', entryDate.replaceAll('-', '/')], ['citation_language', 'en'], ['citation_public_url', enAbsUrl],
                    ['DC.creator', en], ['DC.type', 'Text'], ['DC.identifier', enAbsUrl]
                ];
                const enSchema = structuredJSON({
                    '@context': 'https://schema.org', '@type': 'ScholarlyArticle', '@id': enAbsUrl + '#text', url: enAbsUrl, mainEntityOfPage: enAbsUrl,
                    name: enTitle, headline: enTitle, abstract: enDesc, version, inLanguage: 'en', datePublished: entryDate,
                    author: [{'@type': 'Person', '@id': personID, name: en, alternateName: zh, sameAs: orcid}]
                });
                pages[enUrl] = {
                    ...entry, kind: 'study', lang: 'en', url: enUrl, title: enTitle, description: enDesc,
                    citeBox: enCiteBox, bookURL: enUrl, owner: enOwner, csl: enCsl,
                    text: `${en} (${entryDate}). ${enTitle}, ${enLabel} ${code}. ${enAbsUrl}`,
                    schema: enSchema, tags: enTags, exportBase: '/data/translations/' + enId
                };
            }
        }
        return [...list].sort((a, b) =>
            b.date.localeCompare(a.date) || Number(b.code.slice(1)) - Number(a.code.slice(1))
        );
    };

    const sortedNotes = await registerSeries(notes, 'notes', /^N\d{3,}$/, 'study-', '译丛校勘记', 'Textual Note');
    const sortedFormalizations = await registerSeries(formalizations, 'formalization', /^F\d{3,}$/, 'formal-', '定理形式化', 'Formalized Theorem');
    const sortedSimulations = await registerSeries(simulations, 'simulations', /^S\d{3,}$/, 'sim-', '经典算法与仿真', 'Executable Classic');
    const rows = lambertRows(await source('content'+urls.get('lambert')+'albedo.md'));
    return {version,date,doi,notes:sortedNotes,formalizations:sortedFormalizations,simulations:sortedSimulations,studies,rows};
}
