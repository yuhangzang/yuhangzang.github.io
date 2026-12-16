import assert from 'node:assert/strict';
import test from 'node:test';
import { access, readFile } from 'node:fs/promises';
import { validatePublications } from '../scripts/render-publications.mjs';
import { bibtexPath, paperPath } from '../scripts/render-paper.mjs';

const readJSON = file => readFile(file, 'utf8').then(JSON.parse);

test('data/publications.json passes strict schema validation and includes new papers', async () => {
    const data = await readJSON('data/publications.json');
    validatePublications(data);
    assert(data.papers.length >= 70, 'Unexpected loss of published records');
    assert(data.author.knowsAbout.includes('Multimodal Agents'));

    const vrftpp = data.papers.find(p => p.id === 'arxiv:2611.30193');
    assert(vrftpp, 'Missing Visual-RFT++');
    assert.equal(vrftpp.publication.venueGroup, 'TPAMI');
    assert.equal(vrftpp.publication.year, 2026);
    assert(vrftpp.authors.some(a => a.name === 'Yuhang Zang' && a.corresponding));
    assert(vrftpp.links.some(l => l.url === 'https://www.computer.org/csdl/journal/tp/5555/01/11814286/2lHV0oOLOBq'));

    const pave = data.papers.find(p => p.id === 'arxiv:2606.01636');
    assert(pave, 'Missing Pave-GRPO');
    assert.equal(pave.publication.venueGroup, 'AAAI');
    assert.equal(pave.publication.year, 2027);
    assert(pave.authors.filter(a => a.equalContribution).length === 3);
    assert(pave.authors.some(a => a.name === 'Huaian Chen' && a.corresponding));
    assert(pave.authors.some(a => a.name === 'Yuhang Zang' && a.corresponding));

    const unigenbench = data.papers.find(p => p.id === 'arxiv:2510.18701');
    assert(unigenbench, 'Missing UniGenBench++');
    assert.equal(unigenbench.publication.venueGroup, 'TMLR');
    assert.equal(unigenbench.publication.year, 2026);
    assert.equal(unigenbench.citation.status, 'published');
    assert.equal(unigenbench.citation.source.url, 'https://jmlr.org/tmlr/papers/bib/Id3q3eJw4M.bib');

    for (const id of ['arxiv:2606.19338', 'arxiv:2606.03890', 'arxiv:2602.08439', 'arxiv:2605.27955', 'arxiv:2601.16690']) {
        const emnlp = data.papers.find(p => p.id === id);
        assert(emnlp, `Missing EMNLP 2026 paper ${id}`);
        assert.equal(emnlp.citation.status, 'published', `${id} should be upgraded to published`);
        assert.equal(emnlp.citation.type, 'inproceedings', `${id} should be inproceedings`);
        assert(emnlp.citation.source.url.startsWith('https://aclanthology.org/2026.'), `${id} should point to ACL Anthology`);
        assert(emnlp.identifiers.doi?.startsWith('10.18653/2026.'), `${id} should have ACL Anthology DOI`);
    }

    const setcon = data.papers.find(p => p.id === 'arxiv:2605.20110');
    assert(setcon, 'Missing SetCon');
    assert.equal(setcon.dates.arxivLastUpdated, '2026-10-23');
    assert.equal(setcon.content.sources.abstract.url, 'https://arxiv.org/abs/2605.20110v2');

    const seagent = data.papers.find(p => p.id === 'arxiv:2508.04700');
    assert.equal(seagent.citation.status, 'published');
    assert.equal(seagent.citation.volume, '306');
    assert.equal(seagent.citation.source.url, 'https://proceedings.mlr.press/v306/sun26w.html');

    for (const [id, doi] of [['arxiv:2603.12252', '10.1007/978-3-032-37035-8_34'], ['arxiv:2603.12648', '10.1007/978-3-032-37029-7_23']]) {
        const eccv = data.papers.find(p => p.id === id);
        assert.equal(eccv.citation.status, 'published');
        assert.equal(eccv.citation.type, 'inproceedings');
        assert.equal(eccv.identifiers.doi, doi);
    }

    const newIds = data.papers.filter(p => p.display?.new).map(p => p.id).sort();
    assert.deepEqual(newIds, ['arxiv:2606.01636', 'arxiv:2611.30193']);
});

test('data/blogs.json and data/profile.json are bilingual and obey content policies', async () => {
    const blogs = await readJSON('data/blogs.json');
    assert.equal(blogs.schemaVersion, 1);
    const qwenInkling = blogs.posts.find(p => p.id === 'qwen4-vs-inkling2-image-processors');
    assert(qwenInkling, 'Missing Qwen4 vs. Inkling 2 image processors blog');
    assert.equal(qwenInkling.url, 'https://huggingface.co/blog/yuhangzang/qwen4-vs-inkling2-image-processors');
    assert.equal(qwenInkling.zh.platform, '小红书');
    assert(qwenInkling.zh.url?.startsWith('https://www.xiaohongshu.com/explore/6b1eb9fa000000002a007d38'));
    assert(qwenInkling.en.title && qwenInkling.zh.title);

    const codeMode = blogs.posts.find(p => p.id === 'code-mode-empirical-study');
    assert(codeMode, 'Missing Code Mode empirical study blog');
    assert.equal(codeMode.url, 'https://huggingface.co/blog/yuhangzang/code-mode-empirical-study');
    assert.equal(codeMode.zh.platform, '小红书');
    assert(codeMode.zh.url?.startsWith('https://www.xiaohongshu.com/explore/6b0fea500000000034038f30'));
    assert(codeMode.en.title && codeMode.zh.title);

    const profile = await readJSON('data/profile.json');
    assert.equal(profile.email.user, 'zang0012');
    assert.equal(profile.email.domain, 'ntu.edu.sg');
    assert.equal(profile.en.researchFocus, 'Multimodal post-training, multimodal agents, and vision-language pre-training.');
    assert.equal(profile.zh.researchFocus, '多模态后训练、多模态智能体与视觉-语言预训练。');
    for (const lang of ['en', 'zh']) {
        for (const event of ['WACV 2027', 'EMNLP 2026 Industry Track', 'COLM 2025']) {
            assert(profile[lang].news.some(item => item.html.includes(event)), `Missing ${lang} Area Chair news for ${event}`);
        }
        for (const item of profile[lang].news) {
            assert(!/Visual-RFT\+\+|Pave-GRPO|TPAMI/i.test(item.html), `News must not list paper acceptances: ${item.html}`);
        }
    }
    const ossBlob = JSON.stringify(profile.openSource);
    assert(!/Intern-Decision|Sage-Interaction|Awesome-RSI|InternLM\/VSR|ViRFT-Datasets|VisualDecisionBench|Valen-Training-General-100k|Intern-S2-Mobius|Sage-Evolve-35B|JevalKit/i.test(ossBlob), 'Excluded projects must not appear in openSource');
    assert(profile.openSource.models.assets.length > 0 && profile.openSource.datasets.assets.length > 0 && profile.openSource.benchmarks.assets.length > 0);
    assert(/Valen-Team\/Valen/.test(ossBlob) && /InternLM\/WildClawBench/.test(ossBlob) && /yuhangzang\/ContextDET/.test(ossBlob) && /CodeGoat24\/UnifiedReward/.test(ossBlob));
    assert(/internlm\/Sage-SciPerception-Training/.test(ossBlob) && /internlm\/WildClawBench-Harbor/.test(ossBlob));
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
    assert(llmsTxt.includes('Visual-RFT++'));
    assert(llmsTxt.includes('Pave-GRPO'));
    assert(llmsTxt.includes('https://huggingface.co/blog/yuhangzang/qwen4-vs-inkling2-image-processors'));
    assert(llmsTxt.includes('https://huggingface.co/blog/yuhangzang/code-mode-empirical-study'));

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
        for (const paper of papers) assert(refs.has(paperPath(paper)), paper.id);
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
