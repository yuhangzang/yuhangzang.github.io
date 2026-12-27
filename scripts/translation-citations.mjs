import assert from 'node:assert/strict';
import path from 'node:path';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { biblatex, ris } from '../assets/js/translation-formats.js';
import { siteURL, personID, structuredJSON } from './render-paper.mjs';
import { addResearch, researchSeries } from './translation-research.mjs';

const root = '/zh/translations/';
const date = year => ({'date-parts':[[year]]});
const display = p => `${p.given} ${p.family}`;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const scope = w => w.scope === '中译' ? '' : `（${w.scope}）`;
const years = w => [w.year].flat().join('、');
const enYears = works => [...new Set(works.flatMap(w => w.year))].join(', ');
const person = p => ({'@type':'Person', name:display(p), alternateName:p.zh, familyName:p.family, givenName:p.given});
const names = people => people.map(p => p.zh).join('、');
const original = (w, people) => ({
    '@type':'CreativeWork', name:w.original || w.title, datePublished:[w.year].flat().map(String),
    author:w.authors.map(k => person(people[k]))
});

export function translationLibrary({books, contributors}, profile, zh) {
    assert(profile.alternateName.includes(zh), `Missing Chinese author name: ${zh}`);
    const pages = {}, works = [], volumes = [];
    const owner = {family:zh[0], given:zh.slice(1)};
    const enOwner = {family:profile.familyName, given:profile.givenName};
    const orcid = `https://orcid.org/${profile.identifiers.orcid}`;
    const translator = {...person({...owner,zh:profile.name}), '@id':personID, name:zh, sameAs:orcid};
    const cslName = ({given,family}) => ({family,given});
    const sourceIds = new Set(['all', ...researchSeries.filter(s => s.section === 'translations').map(s => s.id), ...books.map(b => b.thread)]);
    for (const b of books) {
        const {year, works:sources, primary} = b.edition;
        const main = sources.find(w => w.id === primary);
        assert(!primary || main, b.id);
        const base = b.url.slice(root.length,-1);
        assert(slugPattern.test(base) && b.url === root + base + '/' && b.tocUrl === b.url + 'toc/', b.id);
        assert(Number.isInteger(year) && sources.length && !sourceIds.has(base), base);
        const chapters = b.groups.flatMap(g => g.chapters);
        const assigned = w => chapters.filter(c => (c.source || sources[0].id) === w.id);
        for (const w of sources) {
            assert(slugPattern.test(w.id) && !sourceIds.has(w.id), w.id);
            sourceIds.add(w.id);
            assert(w.title && w.authors.length && w.authors.every(k=>contributors[k]), w.id);
            assert([w.year].flat().every(Number.isInteger) && assigned(w).length, w.id);
            if (w.enTranslation) {
                const {by, year: published} = w.enTranslation;
                assert(b.enEdition === 'original' && w.titleEn && Object.hasOwn(contributors, by), w.id);
                assert(Number.isInteger(published) && published <= year && published >= Math.min(...[w.year].flat()), w.id);
            }
        }
        sourceIds.add(base);
        const sourceURL = w => root + w.id + '/';
        const volumeTitle = b.zh.title;
        const references = sources.map(w => ({
            title:w.title, scope:w.scope, year:years(w), url:sourceURL(w),
            byline:names(w.authors.map(k => contributors[k]))
        }));
        const add = (url, kind, title, items, section) => {
            assert(!Object.hasOwn(pages,url), `Duplicate URL ${url}`);
            const essay = kind === 'essay';
            const chapter = kind === 'chapter';
            const volume = kind === 'volume';
            const single = items.length === 1 ? items[0] : volume && main;
            const credited = single ? [single] : items;
            const authors = [...new Set(credited.flatMap(w => w.authors))].map(k => contributors[k]);
            const type = essay ? 'webpage' : chapter ? 'chapter' : 'book';
            const urlAbs = siteURL + url;
            const number = section?.n;
            const location = number ? `第 ${number} 章〈${title}〉` : section ? `〈${title}〉` : '';
            const sourceText = items.map(w => `${items.length > 1 ? names(w.authors.map(k => contributors[k])) : ''}《${w.title}》${scope(w)}（${years(w)}）`).join('、');
            const author = essay ? zh : names(authors);
            const context = !volume && !essay ? `收入《${volumeTitle}》中文译本。` : '';
            const extras = volume && main ? items.filter(w => w !== main)
                .map(w => `${names(w.authors.map(k => contributors[k]))}《${w.title}》`).join('、') : '';
            const identifier = url.slice(root.length,-1).replaceAll('/','-');
            const csl = {
                type, id:`zang-${year}-${identifier}`, title,
                author:essay ? [owner] : authors.map(cslName),
                ...(!essay && {translator:[owner]}),
                ...((chapter || essay) && {'container-title':volumeTitle}),
                ...(number && {'chapter-number':String(number)}),
                ...(single?.original && {'original-title':single.original}),
                ...(Number.isInteger(single?.year) && {'original-date':date(single.year)}),
                issued:date(year), language:'zh-CN', URL:urlAbs,
                note:essay ? `《${volumeTitle}》中文译本的${title}。` :
                    `${context}${sourceText}。${zh}译注。`
            };
            let text;
            if (essay) {
                text = `${zh}（${year}）。《${volumeTitle}》${title}。`;
            } else {
                const byline = `${author}著，${zh}译（${year}）。`;
                if (chapter) {
                    const origin = single.title === volumeTitle ? '' : `选自《${single.title}》，`;
                    text = byline + `${location}，${origin}载《${volumeTitle}》中文译本。原作 ${years(single)} 年。`;
                } else {
                    text = byline + `《${title}》${single ? scope(single) : ''}。`;
                    if (single) text += `原作 ${years(single)} 年。`;
                    if (extras) text += `附${extras}。`;
                    if (!single) text += `收录${sourceText}。`;
                    text += context;
                }
            }
            const schema = {
                '@context':'https://schema.org', '@type':essay ? 'Article' : chapter ? 'Chapter' : 'Book',
                '@id':urlAbs + '#text', url:urlAbs, name:essay ? `《${volumeTitle}》${title}` : title,
                mainEntityOfPage:urlAbs, datePublished:String(year), inLanguage:'zh-CN',
                author:essay ? [translator] : authors.map(person),
                ...(!essay && {translator, translationOfWork:credited.map(w => original(w,contributors))}),
                ...(number && {position:number}),
                ...(!volume && {isPartOf:{'@type':'Book','@id':siteURL + b.url + '#text', name:volumeTitle}}),
                ...(volume && sources.length > 1 && {hasPart:items.filter(w => w.id !== base).map(w =>
                    ({'@type':'CreativeWork','@id':siteURL+sourceURL(w)+'#text',name:w.title}))})
            };
            const tags = [
                ['citation_title',schema.name], ['citation_date',String(year)], ['citation_language','zh-CN'],
                ['citation_public_url',urlAbs], ['DC.identifier',urlAbs],
                ...csl.author.map(p => ['DC.creator',`${p.family}, ${p.given}`]), ['DC.type',essay ? 'Text' : chapter ? 'BookSection' : 'Book'],
                ...csl.author.map(p => ['citation_author',`${p.family}, ${p.given}`]),
                ...(essay ? [['citation_author_orcid',orcid]] : [['DC.contributor',`${zh} (Translator)`], ['Z.translators',`${owner.family}, ${owner.given}`]]),
                ...(chapter ? [['citation_inbook_title',volumeTitle]] : [])
            ];
            const record = {kind, url, title, volume:volumeTitle, bookURL:b.url, year, owner, location, author,
                text:text + ' ' + urlAbs, csl, schema:structuredJSON(schema), tags, exportBase:'/data/translations/'+identifier};
            if (volume) {
                volumes.push(record);
                if (sources.length > 1) record.sources = references;
            }
            if (chapter) record.source = references.find(r => r.url === sourceURL(single));
            if (kind === 'work') {
                record.chapters=assigned(single).map(c => ({n:c.n, title:c.title, url:b.url+c.slug+'/'}));
                record.original=single.original;
                record.summary=sourceText;
                works.push(record);
            }
            pages[url]=record;
        };
        // Chapters are mapped to their actual source even when a volume combines several authors.
        add(b.url,'volume',volumeTitle,sources);
        for (const w of sources) if (w.id !== base) add(sourceURL(w),'work',w.title,[w]);
        for (const c of chapters) {
            const w = c.source ? sources.find(s => s.id === c.source) : sources.length === 1 && sources[0];
            assert(w && slugPattern.test(c.slug) && !['preface','toc','copyright','appendix'].includes(c.slug), `${base} #${c.n}`);
            add(b.url+c.slug+'/','chapter',c.title,[w],c);
        }
        for (const extra of b.edition.supplements) {
            assert(['chapter','essay'].includes(extra.kind) && slugPattern.test(extra.slug));
            add(b.url+extra.slug+'/',extra.kind,extra.title,extra.kind === 'essay' ? [] : sources,extra);
        }
        // Optional English edition sharing the same volume & chapter slugs under /translations/<slug>/.
        // In a reprint the site owner edits an existing English text. The translator
        // belongs to the individual work, since a volume can also contain original notes.
        assert([undefined,'original'].includes(b.enEdition) && (b.enUrl || !b.enEdition), b.id + ' enEdition');
        if (b.enUrl) {
            const reprint = b.enEdition === 'original';
            const enRoot = '/translations/';
            assert(b.enUrl === enRoot + base + '/' && (b.enTocUrl ?? b.enUrl + 'toc/') === b.enUrl + 'toc/', b.id + ' enUrl');
            const enTranslator = {'@type':'Person', '@id':personID, name:profile.name, alternateName:zh, familyName:enOwner.family, givenName:enOwner.given, sameAs:orcid};
            const enVolumeTitle = b.en.title;
            const addEn = (url, kind, title, items, section) => {
                assert(!Object.hasOwn(pages, url), `Duplicate URL ${url}`);
                const essay = kind === 'essay';
                const chapter = kind === 'chapter';
                const volume = kind === 'volume';
                const single = items.length === 1 ? items[0] : volume && main;
                const credited = single ? [single] : items;
                const authors = [...new Set(credited.flatMap(w => w.authors))].map(k => contributors[k]);
                const type = essay ? 'webpage' : chapter ? 'chapter' : 'book';
                const urlAbs = siteURL + url;
                const number = section?.n;
                const location = number ? `Chapter ${number}: ${title}` : title;
                const enAuthor = essay ? profile.name : authors.map(display).join(', ');
                const translation = single?.enTranslation;
                const historical = translation && contributors[translation.by];
                const editionCredit = historical
                    ? `English translation by ${display(historical)} (${translation.year})`
                    : 'Original English text';
                const identifier = 'en-' + url.slice(enRoot.length, -1).replaceAll('/', '-');
                const csl = {
                    type, id: `zang-${year}-${identifier}`, title,
                    author: essay ? [enOwner] : authors.map(cslName),
                    ...(!essay && {[reprint ? 'editor' : 'translator']: [enOwner]}),
                    ...(historical && {translator: [cslName(historical)]}),
                    ...((chapter || essay) && {'container-title': enVolumeTitle}),
                    ...(number && {'chapter-number': String(number)}),
                    ...(single?.original && !reprint && {'original-title': single.original}),
                    ...(Number.isInteger(single?.year) && {'original-date': date(single.year)}),
                    issued: date(year), language: 'en', URL: urlAbs,
                    note: essay
                        ? `${title} to the ${reprint ? 'annotated English edition' : 'English translation'} of ${enVolumeTitle}.`
                        : reprint ? `${editionCredit}, edited and annotated by ${profile.name}.` : `English translation and notes by ${profile.name}.`
                };
                const role = historical ? `trans. ${display(historical)} (${translation.year}), ed.` : reprint ? 'ed.' : 'trans.';
                const text = essay
                    ? `${profile.name} (${year}). ${title}, in ${enVolumeTitle}.`
                    : chapter
                        ? `${enAuthor} (${enYears(credited)}/${year}). ${location}, in ${enVolumeTitle}, ${role} ${profile.name}.`
                        : `${enAuthor} (${enYears(credited)}/${year}). ${enVolumeTitle}, ${role} ${profile.name}.`;
                const schema = {
                    '@context':'https://schema.org', '@type': essay ? 'Article' : chapter ? 'Chapter' : 'Book',
                    '@id': urlAbs + '#text', url: urlAbs, name: essay ? `${enVolumeTitle}: ${title}` : title,
                    mainEntityOfPage: urlAbs, datePublished: String(year), inLanguage: 'en',
                    author: essay ? [enTranslator] : authors.map(person),
                    ...(historical ? {
                        editor: enTranslator, translator: person(historical),
                        exampleOfWork: [original({...single, original: single.titleEn, year: translation.year}, contributors)]
                    } : !essay && {[reprint ? 'editor' : 'translator']: enTranslator,
                        [reprint ? 'exampleOfWork' : 'translationOfWork']: credited.map(w => original(w, contributors))}),
                    ...(number && {position: number}),
                    ...(!volume && {isPartOf: {'@type':'Book', '@id': siteURL + b.enUrl + '#text', name: enVolumeTitle}})
                };
                const tags = [
                    ['citation_title', schema.name], ['citation_date', String(year)], ['citation_language', 'en'],
                    ['citation_public_url', urlAbs], ['DC.identifier', urlAbs],
                    ...csl.author.map(p => ['DC.creator', `${p.family}, ${p.given}`]), ['DC.type', essay ? 'Text' : chapter ? 'BookSection' : 'Book'],
                    ...csl.author.map(p => ['citation_author', `${p.family}, ${p.given}`]),
                    ...(essay ? [['citation_author_orcid', orcid]] : reprint ? [['DC.contributor', `${profile.name} (Editor)`]]
                        : [['DC.contributor', `${profile.name} (Translator)`], ['Z.translators', `${enOwner.family}, ${enOwner.given}`]]),
                    ...(historical ? [['DC.contributor', `${display(historical)} (Translator)`], ['Z.translators', `${historical.family}, ${historical.given}`]] : []),
                    ...(chapter ? [['citation_inbook_title', enVolumeTitle]] : [])
                ];
                pages[url] = {
                    kind, lang: 'en', reprint, url, title, volume: enVolumeTitle, bookURL: b.enUrl, year,
                    owner: enOwner, location, author: enAuthor,
                    text: text + ' ' + urlAbs, csl, schema: structuredJSON(schema), tags, exportBase: '/data/translations/' + identifier
                };
            };
            addEn(b.enUrl, 'volume', enVolumeTitle, sources);
            for (const c of chapters) {
                const w = c.source ? sources.find(s => s.id === c.source) : sources.length === 1 && sources[0];
                assert(w && c.titleEn, `${base} en #${c.n}`);
                addEn(b.enUrl + c.slug + '/', 'chapter', c.titleEn, [w], c);
            }
            for (const extra of b.edition.supplements) {
                assert(extra.titleEn, `${base} en supplement ${extra.slug}`);
                addEn(b.enUrl + extra.slug + '/', extra.kind, extra.titleEn, extra.kind === 'essay' ? [] : sources, extra);
            }
        }
    }
    return {orcid, zh, en:profile.name, pages, works, volumes, owners: {zh:owner, en:enOwner}};
}

export async function generateTranslations(directory, translations, profile, nameZh) {
    const library = translationLibrary(translations, profile, nameZh);
    const {pages, works, orcid, zh, en} = library;
    const research = await addResearch(directory, translations.books, library);
    const out = path.join(directory,'static/data/translations');
    const ids = new Set();
    for (const record of Object.values(pages)) {
        const {url, csl, kind} = record;
        assert(!ids.has(csl.id), csl.id);
        ids.add(csl.id);
        if (kind === 'work') continue;
        const rel = url.startsWith('/zh/') ? url : '/en' + url;
        const file = path.join(directory,'content',kind === 'volume' ? rel+'_index.md' : rel.slice(0,-1)+'.md');
        const source = await readFile(file,'utf8');
        const title = source.match(/^title: "(.+)"$/m)?.[1];
        assert.equal(title,record.title,file);
    }
    const save = (name,entries) => Promise.all([
        writeFile(path.join(out,name+'.json'),JSON.stringify(entries,null,2)+'\n'),
        writeFile(path.join(out,name+'.bib'),entries.map(biblatex).join('\n\n')+'\n'),
        writeFile(path.join(out,name+'.ris'),entries.map(ris).join('\r\n\r\n')+'\r\n')
    ]);
    await rm(out,{recursive:true,force:true});
    await mkdir(out,{recursive:true});
    for (const {csl,exportBase} of Object.values(pages)) await save(path.basename(exportBase),[csl]);
    const metadata = {siteURL, orcid, zh, en, pages, works:works.map(r=>r.url), research};
    await writeFile(path.join(directory,'data/translation_meta.json'),JSON.stringify(metadata)+'\n');
    return research.series;
}
