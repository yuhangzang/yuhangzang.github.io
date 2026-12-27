import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { translationLibrary } from '../scripts/translation-citations.mjs';
import { biblatex, ris } from '../assets/js/translation-formats.js';

const read = file => JSON.parse(readFileSync(file, 'utf8'));
const sources = read('data/translations.json');
const { author } = read('data/publications.json');
const nameZh = read('data/profile.json').zh.name;
const { pages, volumes, works } = translationLibrary(sources, author, nameZh);
const chapter = (id,n) => {
    const b = sources.books.find(b => b.id === id);
    return pages[b.url + b.groups.flatMap(g => g.chapters).find(c => c.n === n).slug + '/'];
};

test('Canonical volume, work and chapter addresses agree with every downloadable citation', () => {
    assert.equal(volumes.length, sources.books.length);
    for (const [url,page] of Object.entries(pages)) {
        assert.match(url,/^(\/zh)?\/translations\/[a-z0-9-]+-\d{4}\/([a-z0-9-]+\/)?$/);
        assert.doesNotMatch(url,/\/ch\d+\/$/);
        const content = readFileSync(`public${url}index.html`, 'utf8');
        assert(!content.includes('data-cite-open'), url);
        assert(!/data-td-action=["']?(?:copy_markdown|view_markdown)/.test(content), url);
        assert(!content.includes('/zh/translation/'), url);
        const schema = JSON.parse(content.match(/<script id="?translation-schema"?[^>]*>(.*?)<\/script>/s)[1]);
        assert.equal(schema.url,page.csl.URL);
        assert.equal(new URL(schema.url).pathname,url);
        assert.deepEqual(read('public'+page.exportBase+'.json'),[page.csl]);
        for (const [ext,format] of [['bib',biblatex],['ris',ris]]) {
            assert.equal(readFileSync(`public${page.exportBase}.${ext}`,'utf8'),format(page.csl)+(ext === "ris" ? "\r\n" : "\n"));
        }
        const isEn = page.lang === 'en';
        if (page.kind === 'essay') {
            assert.equal(schema.author[0].name, isEn ? author.name : nameZh);
            assert(!schema.translator);
        } else if (page.reprint) {
            assert.equal(schema.editor.sameAs, 'https://orcid.org/' + author.identifiers.orcid);
            assert.deepEqual(page.csl.editor, [{ family: 'Zang', given: 'Yuhang' }]);
            assert(schema.exampleOfWork.length && !schema.translationOfWork, page.url);
            assert(page.text.includes('ed. Yuhang Zang'), page.url);
            if (page.csl.translator) {
                const [{family, given}] = page.csl.translator;
                assert.equal(schema.translator.name, `${given} ${family}`);
                assert.notDeepEqual(page.csl.translator, page.csl.editor);
                assert(page.csl.note.includes(`English translation by ${schema.translator.name}`), page.url);
                assert(page.text.includes(`trans. ${schema.translator.name}`), page.url);
            } else {
                assert(!schema.translator && !/translat/i.test(page.csl.note), page.url);
            }
            if (page.kind === 'chapter') {
                const n = page.csl['chapter-number'];
                const label = n ? `Chapter ${n}: ${page.title}` : page.title;
                assert(page.text.includes(`). ${label}, in ${page.volume},`), page.url);
            }
            assert(readFileSync(`public${page.exportBase}.bib`, 'utf8').includes('editor = {Zang, Yuhang}'), page.url);
            assert(readFileSync(`public${page.exportBase}.ris`, 'utf8').includes('ED  - Zang, Yuhang'), page.url);
        } else {
            assert.equal(schema.translator.sameAs,'https://orcid.org/'+author.identifiers.orcid);
            assert.deepEqual(page.csl.translator, isEn ? [{family:'Zang',given:'Yuhang'}] : [{family:'臧',given:'宇航'}]);
        }
    }
    for (const work of works) for (const c of work.chapters) {
        assert.equal(pages[c.url].source.url,work.url);
    }
});

test('Historical English translations credit the translator only on the works they translated', () => {
    for (const [id, family, given, year, last] of [
        ['marey', 'Pritchard', 'Eric', 1895, 7],
        ['helmholtz-vision', 'Pye-Smith', 'Philip Henry', 1873, 8],
        ['vaucanson', 'Desaguliers', 'John Theophilus', 1742, 9],
        ['analytical-engine', 'Lovelace', 'Ada', 1843, 5]
    ]) {
        const book = sources.books.find(b => b.id === id);
        const chapters = book.groups.flatMap(g => g.chapters);
        for (const c of [{n:0}, ...chapters]) {
            const page = pages[book.enUrl + (c.n ? c.slug + '/' : '')];
            if (c.n > last || (id === 'analytical-engine' && c.n === 1)) {
                assert.equal(page.csl.translator, undefined, page.url);
                assert.equal(page.csl.author[0].family, c.n === 1 ? 'Taylor' : 'Lovelace');
                continue;
            }
            assert.deepEqual(page.csl.translator, [{family, given}], page.url);
            assert.deepEqual(JSON.parse(page.schema).exampleOfWork[0].datePublished, [String(year)]);
            assert(page.csl.note.includes(`(${year})`));
            assert(biblatex(page.csl).includes(`translator = {${family}, ${given}}`));
            assert(ris(page.csl).includes(`A4  - ${family}, ${given}`));
        }
        assert.equal(pages[book.enUrl + 'preface/'].csl.translator, undefined);
    }
});

test('Collected translations attribute individual texts to their original authors', () => {
    for (const [id,n,name,year] of [
        ['lambert',1,'Bouguer',1729], ['lambert',10,'Lambert',1760],
        ['kruppa',4,'Finsterwalder',1899], ['hering-kries',13,'von Kries',1905],
        ['analytical-engine',1,'Taylor',1843], ['analytical-engine',3,'Menabrea',1843],
        ['analytical-engine',13,'Lovelace',1843], ['henry-babbage',7,'Merrifield',1878]
    ]) {
        const { csl } = chapter(id,n);
        assert.equal(csl.author[0].family,name);
        assert.equal(csl['original-date']['date-parts'][0][0],year);
        assert.equal(csl.issued['date-parts'][0][0],sources.books.find(book => book.id === id).edition.year);
    }
    assert.deepEqual(pages[chapter('lambert',1).bookURL].csl.author.map(a=>a.family),['Lambert']);
    assert.equal(pages[chapter('babbage',1).bookURL+'preface/'].csl.author[0].family,'Babbage');
    const report = pages['/translations/henry-babbage-analytical-engine-1888/report-principles/'];
    assert.equal(JSON.parse(report.schema).exampleOfWork[0].name, 'Report of the Committee on the Analytical Engine');
});

test('Every exported citation has a known type and the language of its page', () => {
    const { pages: all } = read('data/translation_meta.json');
    assert(Object.values(all).some(p => p.kind === 'study'));
    for (const [url, page] of Object.entries(all)) {
        const bib = readFileSync(`public${page.exportBase}.bib`, 'utf8');
        if (page.kind === 'study') {
            assert.equal(bib.trimEnd(), biblatex(page.csl), url);
            const html = readFileSync(`public${url}index.html`, 'utf8');
            assert.doesNotMatch(html, /tr-cite-section|tr-cite-heading|引用本文|Cite this note/, url);
            assert.match(html, /name="?citation_title"?/, url);
            assert(bib.includes(`date = {${page.date}}`), url);
            assert(bib.includes(`version = {${page.csl.version}}`), url);
        }
        assert.match(bib, /^@(book|incollection|online)\{/, url);
        assert(bib.includes(`langid = {${url.startsWith('/zh/') ? 'chinese' : 'english'}}`), url);
        assert.match(readFileSync(`public${page.exportBase}.ris`, 'utf8'), /^TY  - (BOOK|CHAP|ELEC)\r\n/, url);
    }
});

test('Addresses published under /translation/ redirect to the current pages', () => {
    const target = old => readFileSync(`public${old}index.html`, 'utf8').match(/rel="?canonical"? href="?https:\/\/[^/]+([^"> ]+)/)[1];
    for (const lang of ['', '/zh']) for (const page of ['', 'all/', ...sources.threads.map(t => t.id + '/')]) {
        assert.equal(target(`${lang}/translation/${page}`), `${lang}/translations/${page}`);
    }
    for (const [old, now] of [
        ['willis/ch04/', 'willis-chess-player-1821/cabinet/'], ['babbage/', 'babbage-passages-1864/'],
        ['lambert/ch10/', 'lambert-photometria-1760/albedo/'], ['panum/toc/', 'panum-binocular-vision-1858/toc/']
    ]) assert.equal(target('/zh/translation/' + old), '/zh/translations/' + now);
});

test('Legacy book and chapter aliases also serve the original Markdown and RSS endpoints', () => {
    let documents = 0, feeds = 0;
    for (const book of sources.books) {
        for (const file of readdirSync('content' + book.url).filter(f => f.endsWith('.md'))) {
            const source = readFileSync('content' + book.url + file, 'utf8');
            const old = source.match(/^aliases: \["(\/translation\/[^"]+)"\]/m)?.[1];
            if (!old) continue;
            const root = file === '_index.md';
            const current = book.url + (root ? '' : file.slice(0, -3) + '/');
            for (const name of root ? ['index.md', 'index.xml'] : ['index.md']) {
                const body = readFileSync('public/zh' + old + name, 'utf8');
                assert.equal(body, readFileSync('public' + current + name, 'utf8'), old);
                if (name === 'index.xml') {
                    assert.match(body, /<rss\b[^>]*>\s*<channel>/);
                    feeds++;
                } else documents++;
            }
        }
    }
    assert(documents >= 376 && feeds >= 30, `Only ${documents} documents and ${feeds} feeds`);
    for (const [oldFile, newFile] of [
        ['public/zh/translations/formalization/index.md', 'public/zh/blog/math/index.md'],
        ['public/zh/translations/formalization/index.xml', 'public/zh/blog/math/index.xml'],
        ['public/zh/translations/formalization/kempe-1877/index.md', 'public/zh/blog/math/kempe-1877/index.md'],
        ['public/translations/simulations/kruppa-1913/index.md', 'public/blog/math/kruppa-1913/index.md'],
        ['public/data/translations/formal-kempe-1877.bib', 'public/data/translations/math-kempe-1877.bib'],
        ['public/data/translations/en-sim-kruppa-1913.ris', 'public/data/translations/en-math-kruppa-1913.ris'],
        ['public/imgs/translation/formalization/cover.svg', 'public/imgs/translation/math/cover.svg'],
        ['public/imgs/translation/simulations/cover-en.svg', 'public/imgs/translation/math/cover-en.svg'],
    ]) {
        assert.equal(readFileSync(oldFile, 'utf8'), readFileSync(newFile, 'utf8'), oldFile);
    }
});

test('English editions follow the Chinese pages section by section and label their notes', () => {
    const headings = file => [...readFileSync(file, 'utf8').matchAll(/^(##+) .*?(?:\{#([\w-]+)\})?$/gm)].map(m => [m[1], m[2]]);
    for (const book of sources.books.filter(b => b.enUrl)) {
        const files = readdirSync('content' + book.url).filter(f => f.endsWith('.md'));
        assert.deepEqual(readdirSync('content/en' + book.enUrl).filter(f => f.endsWith('.md')), files, book.id);
        // Each front page links to the other language, checked in the built page because the theme rewrites local links.
        const links = url => [...readFileSync(`public${url}index.html`, 'utf8').matchAll(/<strong>(?:英文版|Chinese edition)<\/strong>[^<]*<a href="?([^" >]+)/g)].map(m => m[1]);
        assert.deepEqual([links(book.url), links(book.enUrl)], [[book.enUrl], [book.url]], book.id);
        for (const file of files.filter(f => f !== '_index.md')) {
            const zh = headings('content' + book.url + file), en = headings('content/en' + book.enUrl + file);
            // The side-by-side view pairs sections by their ids. The copyright pages may differ.
            assert([...zh, ...en].every(h => h[1]), `${book.id}/${file}: a heading has no id`);
            if (file !== 'copyright.md') assert.deepEqual(en, zh, `${book.id}/${file}`);
        }
        for (const file of files.filter(f => /t-note/.test(readFileSync('content/en' + book.enUrl + f, 'utf8')))) {
            const html = readFileSync(`public${book.enUrl}${file.slice(0, -3)}/index.html`, 'utf8');
            const labels = new Set([...html.matchAll(/class="?tr-note"?[^>]*>([^<]*)</g)].map(m => m[1]));
            assert.deepEqual([...labels], [book.enEdition === 'original' ? 'Editor’s note:' : 'Translator’s note:'], book.id + '/' + file);
        }
    }
});

test('Boole’s display equations all reach the math renderer', () => {
    const book = sources.books.find(b => b.id === 'boole');
    for (const {slug} of book.groups.flatMap(g => g.chapters)) {
        const source = readFileSync(`content/en${book.enUrl}${slug}.md`, 'utf8');
        const html = readFileSync(`public${book.enUrl}${slug}/index.html`, 'utf8');
        assert.equal((html.match(/class="?katex-display\b/g) || []).length, (source.match(/\$\$/g) || []).length / 2, slug);
        assert.doesNotMatch(html, /katex-error|\$\$/, slug);
    }
});

test('Reject an ambiguous chapter, duplicate chapter path or missing author', () => {
    for (const mutate of [
        b => delete b.groups[0].chapters[0].source,
        b => { b.groups[0].chapters[0].slug = b.groups[0].chapters[1].slug; },
        b => { b.edition.works[0].authors = ['unknown']; }
    ]) {
        const copy=structuredClone(sources);
        mutate(copy.books.find(b=>b.id==='lambert'));
        assert.throws(()=>translationLibrary(copy, author, nameZh));
    }
});
