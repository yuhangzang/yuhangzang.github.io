import { buildCatalog, paperKeywords, searchIndex } from './catalog.mjs';
import assert from 'node:assert/strict';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { validatePublications } from './validate-publications.mjs';
import {
    paperSlug,
    authorProfiles,
    bibtexPath,
    citationRecord,
    paperPath,
    paperSchema,
    paperURL,
    personID,
    personSchema,
    renderBibTeX,
    siteURL,
    structuredJSON
} from './render-paper.mjs';
import { updateMenu } from './translation-menu.mjs';
import { generateTranslations } from './translation-citations.mjs';
import { renderBibliography, renderLLMsFull, renderLLMsIndex } from './render-llms.mjs';

function buildScholarMeta(paper, author) {
    const citation = citationRecord(paper);
    const orcid = author?.identifiers?.orcid;
    const tags = [];
    const push = (name, content) => {
        if (content !== undefined && content !== null && String(content).trim() !== '') {
            tags.push({ name, content: String(content) });
        }
    };
    push('citation_title', citation.title);
    for (const a of citation.authors) {
        push('citation_author', a.name);
        if (orcid && a.name === author.name) {
            push('citation_author_orcid', `https://orcid.org/${orcid}`);
        }
    }
    push('citation_publication_date', citation.year);
    if (paper.dates?.arxivFirstPosted) {
        push('citation_online_date', paper.dates.arxivFirstPosted.replaceAll('-', '/'));
    }
    if (paper.identifiers.arxiv) push('citation_arxiv_id', paper.identifiers.arxiv);
    if (paper.identifiers.doi) push('citation_doi', paper.identifiers.doi);
    if (citation.pdfURL) {
        push('citation_pdf_url', citation.pdfURL);
    } else if (paper.content?.sources?.paper?.encodingFormat === 'application/pdf') {
        push('citation_pdf_url', paper.content.sources.paper.url);
    }
    if (paper.citation?.type === 'inproceedings') {
        push('citation_conference_title', citation.booktitle);
    } else if (paper.citation?.type === 'incollection') {
        push('citation_inbook_title', citation.booktitle);
    } else if (paper.citation?.type === 'article') {
        push('citation_journal_title', citation.journal);
    }
    if (citation.firstPage) {
        push('citation_firstpage', citation.firstPage);
        push('citation_lastpage', citation.lastPage);
    }
    if (citation.volume) push('citation_volume', citation.volume);
    if (citation.number) push('citation_issue', citation.number);
    return tags;
}

function validateBlogs(blogs) {
    assert.equal(blogs.schemaVersion, 1, 'Unsupported blogs schema');
    assert(Array.isArray(blogs.posts) && blogs.posts.length > 0, 'Blogs list is empty');
    const ids = new Set();
    for (const post of blogs.posts) {
        assert(post.id && !ids.has(post.id), `Duplicate or missing blog ID: ${post.id}`);
        ids.add(post.id);
        assert(/^\d{4}-\d{2}-\d{2}$/.test(post.date), `Invalid blog date: ${post.id}`);
        assert(post.platform && post.url, `Missing platform or URL: ${post.id}`);
        // Full text is either hosted on this site (a path such as /blog/<slug>/) or on an external platform.
        assert(/^\/[^/]/.test(post.url) || ['http:', 'https:'].includes(new URL(post.url).protocol), `Invalid blog URL: ${post.id}`);
        for (const lang of ['en', 'zh']) {
            assert(post[lang]?.title && post[lang]?.summary, `Missing ${lang} title/summary: ${post.id}`);
            if (post[lang]?.url) {
                assert(['http:', 'https:'].includes(new URL(post[lang].url).protocol), `Invalid ${lang} blog URL: ${post.id}`);
            }
        }
    }
}

function renderPaperMarkdownBody(paper, bibtex) {
    const lines = [];
    lines.push(`**${paper.publication.citationText}**`);
    lines.push('');
    lines.push(`Authors: ${paper.authors.map(a => a.name).join(', ')}`);
    lines.push('');
    if (paper.content?.takeaway?.text) {
        lines.push('## Key Takeaway', '', paper.content.takeaway.text, '');
    }
    if (paper.content?.abstract?.text) {
        lines.push('## Abstract', '', paper.content.abstract.text, '');
    }
    if (paper.content?.summary?.text) {
        lines.push('## Research Problem and Approach', '', paper.content.summary.text, '');
    }
    if (paper.content?.contributions?.length) {
        lines.push('## Main Contributions', '');
        for (const item of paper.content.contributions) {
            lines.push(`- ${item.text}`);
        }
        lines.push('');
    }
    if (bibtex) {
        lines.push('## BibTeX', '', '```bibtex', bibtex.trim(), '```', '');
    }
    return lines.join('\n');
}

function yamlStr(value) {
    return JSON.stringify(String(value ?? ''));
}

export async function generateHugoAssets(rootDir = process.cwd()) {
    const pubData = JSON.parse(await readFile(path.join(rootDir, 'data/publications.json'), 'utf8'));
    const blogData = JSON.parse(await readFile(path.join(rootDir, 'data/blogs.json'), 'utf8'));

    const profile = JSON.parse(await readFile(path.join(rootDir, 'data/profile.json'), 'utf8'));
    const zh = JSON.parse(await readFile(path.join(rootDir, 'data/publications_zh.json'), 'utf8'));

    validatePublications(pubData);
    const authorName = pubData.author.name;
    assert.equal(profile.en.name, authorName);
    const translations = JSON.parse(await readFile(path.join(rootDir, 'data/translations.json'), 'utf8'));
    const { books } = translations;
    validateBlogs(blogData);
    const series = await generateTranslations(rootDir, translations, pubData.author, profile.zh.name);
    const configPath = path.join(rootDir, 'hugo.yaml');
    const config = await readFile(configPath, 'utf8'), updated = updateMenu(config, translations, series);
    if (updated !== config) await writeFile(configPath, updated);

    const papersContentDirs = {
        en: path.join(rootDir, 'content/en/papers'),
        zh: path.join(rootDir, 'content/zh/papers')
    };
    const staticPapersDir = path.join(rootDir, 'static/papers');
    const staticDataDir = path.join(rootDir, 'static/data');

    await rm(staticPapersDir, { recursive: true, force: true });
    await mkdir(staticPapersDir, { recursive: true });
    await mkdir(staticDataDir, { recursive: true });

    for (const [lang, dir] of Object.entries(papersContentDirs)) {
        await rm(dir, { recursive: true, force: true });
        await mkdir(dir, { recursive: true });
        await writeFile(
            path.join(dir, '_index.md'),
            [
                '---',
                `title: ${yamlStr(lang === 'zh' ? '论文' : 'Papers')}`,
                'description: "Individual citation-ready paper pages."',
                'build:',
                '  render: never',
                '  list: always',
                '---',
                ''
            ].join('\n')
        );
    }

    const paperMetaMap = {};
    const yearsSet = new Set();
    const selectedYearsSet = new Set();
    const venuesSet = new Set();
    const topicsSet = new Set();
    let selectedCount = 0;

    for (const paper of pubData.papers) {
        const slug = paperSlug(paper);
        const htmlPath = paperPath(paper);
        const bibPath = paper.citation ? bibtexPath(paper) : '';
        const bibtex = renderBibTeX(paper);
        const description = paper.content?.takeaway?.text
            || paper.content?.summary?.text
            || `${paper.title}. ${paper.publication.citationText}.`;
        const dateStr = paper.dates?.arxivFirstPosted || `${paper.publication.year}-01-01`;
        const isFirst = paper.authors[0]?.name === authorName;
        const isLast = paper.authors.at(-1)?.name === authorName;
        const isSelected = isFirst || isLast;
        if (isSelected) {
            selectedCount += 1;
            selectedYearsSet.add(paper.publication.year);
        }

        yearsSet.add(paper.publication.year);
        venuesSet.add(paper.publication.venueGroup);
        for (const t of paper.topics) topicsSet.add(t);

        paperMetaMap[paper.id] = {
            id: paper.id,
            slug,
            htmlPath,
            htmlPathZh: paperPath(paper, 'zh'),
            url: paperURL(paper),
            bibPath,
            bibFile: bibPath ? path.basename(bibPath) : '',
            bibtex,
            description,
            selected: isSelected,
            keywords: paperKeywords(paper, zh, profile.zh.name),
            takeawayZh: zh.takeaways[paper.id],
            authorPosition: isFirst && isLast ? 'sole' : isFirst ? 'first' : isLast ? 'last' : 'coauthor',
            scholarMeta: buildScholarMeta(paper, pubData.author),
            schemaJSON: structuredJSON({ '@context': 'https://schema.org', ...paperSchema(paper, authorName, true) })
        };

        if (paper.citation && bibtex) {
            await writeFile(path.join(staticPapersDir, `${slug}.bib`), bibtex);
        }

        const paperPage = lang => [
            '---',
            `title: ${yamlStr(paper.title)}`,
            `description: ${yamlStr((lang === 'zh' && zh.takeaways[paper.id]) || description)}`,
            `date: ${yamlStr(dateStr)}`,
            `url: ${yamlStr(paperPath(paper, lang))}`,
            'type: "papers"',
            'layout: "landing"',
            'outputs: ["HTML"]',
            'params:',
            `  paper_id: ${yamlStr(paper.id)}`,
            `  venue: ${yamlStr(paper.publication.venueGroup)}`,
            `  year: ${paper.publication.year}`,
            '  toc: true',
            '  sidebar: false',
            '---',
            '',
            renderPaperMarkdownBody(paper, bibtex)
        ].join('\n');

        for (const [lang, dir] of Object.entries(papersContentDirs)) {
            await writeFile(path.join(dir, `${slug}.md`), paperPage(lang));
        }
    }

    const person = personSchema(pubData.author);
    const collectionSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            person,
            {
                '@type': 'CollectionPage',
                '@id': `${siteURL}/publications/#page`,
                name: `Publications — ${authorName}`,
                url: `${siteURL}/publications/`,
                about: { '@id': personID },
                mainEntity: {
                    '@type': 'ItemList',
                    numberOfItems: pubData.papers.length,
                    itemListElement: pubData.papers.map((paper, index) => ({
                        '@type': 'ListItem',
                        position: index + 1,
                        item: paperSchema(paper, authorName)
                    }))
                }
            }
        ]
    };

    const VENUE_ORDER = [
        'TPAMI', 'IJCV', 'TIP', 'TMLR',
        'NeurIPS', 'ICLR', 'ICML',
        'CVPR', 'ICCV', 'ECCV',
        'AAAI', 'ACL', 'EMNLP', 'ACM MM',
        'Book Chapter', 'Thesis', 'arXiv'
    ];
    const sortVenues = set => [...set].sort((a, b) => {
        const ia = VENUE_ORDER.indexOf(a);
        const ib = VENUE_ORDER.indexOf(b);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return a.localeCompare(b);
    });

    const selectedVenuesSet = new Set();
    for (const paper of pubData.papers) {
        if (paperMetaMap[paper.id].selected) selectedVenuesSet.add(paper.publication.venueGroup);
    }

    const catalog = buildCatalog(profile.openSource, pubData, paperMetaMap);
    const search = {};
    for (const lang of ['en', 'zh']) {
        search[lang] = searchIndex(lang, {
            papers: pubData.papers, posts: blogData.posts, books, catalog, meta: paperMetaMap, profile
        });
    }
    const metaBundle = {
        catalog, search,
        generatedOn: new Date().toISOString().slice(0, 10),
        totalPapers: pubData.papers.length,
        selectedCount,
        years: [...yearsSet].sort((a, b) => b - a),
        selectedYears: [...selectedYearsSet].sort((a, b) => b - a),
        venues: sortVenues(venuesSet),
        selectedVenues: sortVenues(selectedVenuesSet),
        topics: [...topicsSet].sort(),
        profiles: authorProfiles(pubData.author),
        personSchemaJSON: structuredJSON({ '@context': 'https://schema.org', ...person }),
        collectionSchemaJSON: structuredJSON(collectionSchema),
        papers: paperMetaMap
    };

    await writeFile(path.join(rootDir, 'data/paper_meta.json'), JSON.stringify(metaBundle, null, 2) + '\n');
    const papersBib = renderBibliography(pubData);
    await writeFile(path.join(rootDir, 'static/publications.bib'), papersBib);
    await writeFile(path.join(staticDataDir, 'publications.json'), JSON.stringify(pubData, null, 2) + '\n');
    await writeFile(path.join(rootDir, 'static/llms.txt'), renderLLMsIndex(pubData, blogData));
    await writeFile(path.join(rootDir, 'static/llms-full.txt'), renderLLMsFull(pubData, blogData));

    console.log(`Generated ${pubData.papers.length} Hugo paper pages, BibTeX exports, and llms.txt artifacts.`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
    await generateHugoAssets();
}
