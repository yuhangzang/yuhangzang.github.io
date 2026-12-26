import assert from 'node:assert/strict';
import test from 'node:test';
import { access, readFile } from 'node:fs/promises';
import { validatePublications } from '../scripts/validate-publications.mjs';
import { bibtexPath, paperPath } from '../scripts/render-paper.mjs';

const readJSON = file => readFile(file, 'utf8').then(JSON.parse);

test('data/publications.json passes strict schema validation', async () => {
    const data = await readJSON('data/publications.json');
    validatePublications(data);
    for (const paper of data.papers) {
        assert(paper.authors.some(a => a.name === data.author.name), `Site author missing on ${paper.id}`);
    }
});

test('data/publications_zh.json only refers to existing papers and topics', async () => {
    const { papers } = await readJSON('data/publications.json');
    const zh = await readJSON('data/publications_zh.json');
    const ids = new Set(papers.map(p => p.id));
    const topics = new Set(papers.flatMap(p => p.topics));
    for (const id of Object.keys(zh.takeaways)) assert(ids.has(id), `Translation for unknown paper ${id}`);
    for (const topic of Object.keys(zh.topics)) assert(topics.has(topic), `Translation for unknown topic ${topic}`);
});

test('Chinese paper bodies line up with the English records', async () => {
    const { papers } = await readJSON('data/publications.json');
    const zh = await readJSON('data/publications_zh.json');
    const byID = new Map(papers.map(p => [p.id, p]));
    for (const [id, body] of Object.entries(zh.papers)) {
        const content = byID.get(id)?.content;
        assert(content, `Translation for a paper without content: ${id}`);
        assert(zh.takeaways[id], `Missing Chinese takeaway: ${id}`);
        assert(body.abstract && body.summary, `Missing Chinese abstract or summary: ${id}`);
        assert.equal(body.contributions.length, content.contributions.length, `Contributions: ${id}`);
        const table = content.methodComparison;
        assert.equal(Boolean(body.methodComparison), Boolean(table), `Method comparison: ${id}`);
        if (table) {
            assert.equal(body.methodComparison.columns.length, table.columns.length, `Comparison columns: ${id}`);
            assert.deepEqual(body.methodComparison.rows.map(r => r.length), table.rows.map(() => table.columns.length), `Comparison rows: ${id}`);
        }
        const results = content.results || [];
        assert.equal(body.results?.rows.length || 0, results.length, `Results: ${id}`);
        if (results.length) assert.equal(body.results.columns.length, content.resultColumns.length, `Result columns: ${id}`);
    }
});

test('data/blogs.json and data/profile.json are complete in both languages', async () => {
    const blogs = await readJSON('data/blogs.json');
    assert.equal(blogs.schemaVersion, 1);
    for (const post of blogs.posts) {
        assert(post.en?.title && post.zh?.title, `Missing title: ${post.id}`);
        if (post.cover) await access(`static${post.cover}`);
    }

    const profile = await readJSON('data/profile.json');
    const { papers } = await readJSON('data/publications.json');
    assert(profile.email.user && profile.email.domain.includes('.'));
    assert.equal(profile.en.news.length, profile.zh.news.length, 'News must have the same entries in both languages');
    for (const lang of ['en', 'zh']) {
        const loc = profile[lang];
        assert(loc.name && loc.subtitle && loc.researchFocus && loc.bio.length, `Incomplete ${lang} profile`);
        for (const [i, item] of loc.news.entries()) {
            assert(item.html && item.year === profile.en.news[i].year, `News entry ${i} differs between languages`);
            const listed = papers.find(p => p.shortName?.length > 3 && item.html.includes(p.shortName));
            assert(!listed, `News must not list papers: ${listed?.shortName}`);
        }
    }

    const { openSource } = profile;
    assert(openSource.code.repos.some(r => r.repo === openSource.featuredRepo), 'Featured repository is not listed');
    for (const section of ['code', 'models', 'datasets', 'benchmarks']) {
        const items = openSource[section].repos || openSource[section].assets;
        assert(items.length > 0, `Empty section ${section}`);
        for (const item of items) {
            assert(item.label && item.en && item.zh, `Incomplete ${section} entry: ${item.label}`);
            assert.equal(new URL(item.url).protocol, 'https:', `Invalid URL: ${item.label}`);
        }
    }
});

test('Hugo build outputs all bilingual routes, paper pages, BibTeX, Schema.org, and llms.txt', async () => {
    const data = await readJSON('data/publications.json');
    const requiredFiles = [
        'public/index.html',
        'public/zh/index.html',
        'public/publications/index.html',
        'public/zh/publications/index.html',
        'public/open-source/index.html',
        'public/zh/open-source/index.html',
        'public/blog/index.html',
        'public/zh/blog/index.html',
        'public/research.html',
        'public/publications.bib',
        'public/data/publications.json',
        'public/llms.txt',
        'public/llms-full.txt',
        'public/sitemap.xml',
        'public/robots.txt'
    ];
    for (const file of requiredFiles) {
        await access(file);
    }

    const homeHtml = await readFile('public/index.html', 'utf8');
    assert(homeHtml.includes('id="person-schema"') || homeHtml.includes('id=person-schema'), 'Missing Person JSON-LD on Home');
    assert(homeHtml.includes('data-td-preset=paper') || homeHtml.includes('data-td-preset="paper"'), 'Default OINK preset should be paper');
    assert(homeHtml.includes('property=og:image') || homeHtml.includes('property="og:image"'), 'Missing og:image on Home');
    assert(homeHtml.includes('/imgs/og-card.png'), 'Missing og-card.png preview image on Home');
    assert(homeHtml.includes('summary_large_image'), 'Expected summary_large_image Twitter card on Home');

    const llmsTxt = await readFile('public/llms.txt', 'utf8');
    const { posts } = await readJSON('data/blogs.json');
    for (const paper of data.papers) assert(llmsTxt.includes(paper.title), `Missing in llms.txt: ${paper.id}`);
    for (const post of posts) assert(llmsTxt.includes(post.url), `Missing in llms.txt: ${post.id}`);

    const enSitemap = await readFile('public/en/sitemap.xml', 'utf8');
    assert(!/\/(tags|categories)\//.test(enSitemap), 'Empty taxonomy pages must stay out of the sitemap');

    const researchRedirect = await readFile('public/research.html', 'utf8');
    assert(researchRedirect.includes('/publications/'));

    const ossHtml = await readFile('public/open-source/index.html', 'utf8');
    assert(!ossHtml.includes('ac-star-count>--<') && !ossHtml.includes('ac-star-count">--<'), 'Open Source HTML should pre-render GitHub stars without -- placeholders');
    assert(!ossHtml.includes('ac-hf-downloads>--<') && !ossHtml.includes('ac-hf-downloads">--<'), 'Open Source HTML should pre-render HF downloads without -- placeholders');

    const pubsHtml = await readFile('public/publications/index.html', 'utf8');
    assert(pubsHtml.includes('h-index '), 'Publications HTML should pre-render Scholar h-index');

    for (const paper of data.papers) {
        const htmlFile = `public${paperPath(paper)}`;
        const html = await readFile(htmlFile, 'utf8');
        assert(html.includes('name="citation_title"') || html.includes('name=citation_title'), `Missing citation_title in ${htmlFile}`);
        assert(html.includes('name="citation_author"') || html.includes('name=citation_author'), `Missing citation_author in ${htmlFile}`);
        assert(html.includes('id="paper-schema"') || html.includes('id=paper-schema'), `Missing ScholarlyArticle JSON-LD in ${htmlFile}`);
        const zhHtml = await readFile(`public${paperPath(paper, 'zh')}`, 'utf8');
        assert(!zhHtml.includes('citation_title'), `Citation metadata belongs on the English page: ${paper.id}`);
        if (paper.citation) {
            const bibFile = `public${bibtexPath(paper)}`;
            const bib = await readFile(bibFile, 'utf8');
            assert(bib.includes(`@${paper.citation.type}{${paper.citation.key},`), `Invalid BibTeX in ${bibFile}`);
        }
    }
});

test('Published search indexes contain papers, projects and posts with valid destinations', async () => {
    const { papers } = await readJSON('data/publications.json');
    const { posts } = await readJSON('data/blogs.json');
    const { openSource } = await readJSON('data/profile.json');
    for (const lang of ['en', 'zh']) {
        const prefix = lang === 'zh' ? '/zh/' : '/';
        const home = await readFile('public' + prefix + 'index.html', 'utf8');
        const file = home.match(/offline-search-index\.(?:zh|en)\.[a-f0-9]+\.json/)?.[0];
        assert(file?.includes('.' + lang + '.'), 'Missing language-specific search index');
        const docs = await readJSON('public/' + file);
        const refs = new Set(docs.map(d => d.ref));
        assert.equal(refs.size, docs.length);
        for (const paper of papers) assert(refs.has(paperPath(paper, lang)), paper.id);
        assert(docs.some(d => d.root === 'publications' && d.keywords.join(' ').includes('多模态')));
        for (const section of ['open-source', 'blog']) {
            const page = await readFile('public' + prefix + section + '/index.html', 'utf8');
            const entries = docs.filter(d => d.root === section);
            const ossCount = openSource.code.repos.length + ['models', 'datasets', 'benchmarks']
                .reduce((n, key) => n + openSource[key].assets.length, 0);
            assert.equal(entries.length, section === 'blog' ? posts.length : ossCount);
            for (const entry of entries) {
                const [path, id] = entry.ref.split('#');
                assert.equal(path, prefix + section + '/');
                assert(page.includes('id=' + id) || page.includes('id="' + id + '"'), entry.ref);
            }
        }
    }
});
