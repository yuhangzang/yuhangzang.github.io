import assert from 'node:assert/strict';
import { authorProfiles, citationRecord, paperPath } from './render-paper.mjs';

const isDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && new Date(value).toISOString().slice(0, 10) === value;

export function validatePublications(data) {
    assert.equal(data.schemaVersion, 1, 'Unsupported publication schema');
    assert(data.papers.length, 'Publication data is empty');
    const author = data.author;
    assert(author && author.name?.trim() && author.givenName && author.familyName && author.description && author.jobTitle, 'Incomplete author profile');
    assert(Array.isArray(author.alternateName) && Array.isArray(author.knowsAbout) && author.knowsAbout.length && Array.isArray(author.alumniOf), 'Incomplete author profile');
    assert(author.affiliation?.name && author.affiliation.url, 'Missing author affiliation');
    assert(/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(author.identifiers?.orcid), 'Invalid ORCID');
    for (const profile of authorProfiles(author)) assert.equal(new URL(profile.url).protocol, 'https:', `Invalid profile URL: ${profile.label}`);
    for (const url of [author.image, author.affiliation.url, ...author.alumniOf.map(school => school.url)]) assert(['http:', 'https:'].includes(new URL(url).protocol), `Invalid author URL: ${url}`);
    const ids = new Set();
    const paths = new Set();
    for (const paper of data.papers) {
        assert(paper.id && !ids.has(paper.id), `Duplicate or missing ID: ${paper.id}`);
        assert(/^[A-Za-z0-9][A-Za-z0-9:._-]*$/.test(paper.id), `Invalid paper ID: ${paper.id}`);
        assert(!paths.has(paperPath(paper).toLowerCase()), `Duplicate paper path: ${paper.id}`);
        paths.add(paperPath(paper).toLowerCase());
        ids.add(paper.id);
        assert(paper.title && paper.authors.length, `Missing title or authors: ${paper.id}`);
        assert(paper.authors.every(author => author.name && !/et al\./i.test(author.name)), `Incomplete authors: ${paper.id}`);
        assert(Number.isInteger(paper.publication.year) && paper.publication.citationText && paper.publication.venueGroup, `Missing publication information: ${paper.id}`);
        assert(paper.topics.length, `Missing topic: ${paper.id}`);
        if (paper.dates) {
            assert(paper.identifiers.arxiv, `Dates without an arXiv record: ${paper.id}`);
            assert(isDate(paper.dates.arxivFirstPosted) && isDate(paper.dates.arxivLastUpdated), `Invalid arXiv dates: ${paper.id}`);
            assert(paper.dates.arxivFirstPosted <= paper.dates.arxivLastUpdated, `arXiv dates out of order: ${paper.id}`);
        } else {
            assert(!paper.identifiers.arxiv, `Missing arXiv dates: ${paper.id}`);
        }
        if (paper.keywords) {
            assert(Array.isArray(paper.keywords) && paper.keywords.length && paper.keywords.every(term => typeof term === 'string' && term.trim()), `Invalid keywords: ${paper.id}`);
            assert.equal(new Set(paper.keywords.map(term => term.toLowerCase())).size, paper.keywords.length, `Duplicate keywords: ${paper.id}`);
        }
        for (const link of paper.links) {
            assert(['http:', 'https:'].includes(new URL(link.url).protocol), `Invalid URL: ${paper.id}`);
            assert(['arxiv', 'scholar', 'code', 'project', 'huggingface', 'paper'].includes(link.type), `Unsupported link: ${link.type}`);
            if (link.type === 'arxiv') assert(paper.identifiers.arxiv, `Missing arXiv ID: ${paper.id}`);
            if (link.type === 'scholar') assert(paper.identifiers.googleScholar, `Missing Scholar ID: ${paper.id}`);
            if (link.type === 'code') assert(link.repository, `Missing repository: ${paper.id}`);
            if (link.type === 'huggingface') assert(['model', 'dataset', 'space'].includes(link.variant) && link.label, `Invalid resource: ${paper.id}`);
        }
        assert(paper.display.badges.every(badge => ['Oral', 'Spotlight', 'Highlight'].includes(badge)), `Unsupported badge: ${paper.id}`);
        const validURL = url => assert(['http:', 'https:'].includes(new URL(url).protocol), `Invalid source URL: ${paper.id}`);
        if (paper.citation) {
            const citation = citationRecord(paper);
            assert(['inproceedings', 'incollection', 'article', 'phdthesis'].includes(paper.citation.type) && /^[A-Za-z0-9_-]+$/.test(paper.citation.key), `Invalid citation: ${paper.id}`);
            if (paper.citation.year !== undefined) assert(Number.isInteger(paper.citation.year) && paper.citation.year > 0, `Invalid citation year: ${paper.id}`);
            assert(typeof citation.title === 'string' && citation.title.trim() && Array.isArray(citation.authors) && citation.authors.length && citation.authors.every(author => author.name && !/et al\./i.test(author.name)), `Incomplete citation identity: ${paper.id}`);
            if (citation.month !== undefined) assert(Number.isInteger(citation.month) && citation.month >= 1 && citation.month <= 12, `Invalid citation month: ${paper.id}`);
            if (citation.firstPage !== undefined || citation.lastPage !== undefined) assert(Number.isInteger(citation.firstPage) && citation.firstPage > 0 && Number.isInteger(citation.lastPage) && citation.lastPage >= citation.firstPage, `Invalid citation pages: ${paper.id}`);
            if (citation.pdfURL) validURL(citation.pdfURL);
            if (['inproceedings', 'incollection'].includes(paper.citation.type)) {
                assert(typeof citation.booktitle === 'string' && citation.booktitle.trim(), `Incomplete citation: ${paper.id}`);
            } else if (paper.citation.type === 'article') {
                assert(typeof paper.citation.journal === 'string' && paper.citation.journal.trim(), `Missing citation journal: ${paper.id}`);
            } else {
                assert(typeof paper.citation.school === 'string' && paper.citation.school.trim(), `Missing thesis school: ${paper.id}`);
            }
            validURL(paper.citation.source.url);
        }
        if (paper.content) {
            const content = paper.content;
            assert(/^\d{4}-\d{2}-\d{2}$/.test(content.verifiedOn), `Incomplete content: ${paper.id}`);
            for (const source of Object.values(content.sources)) {
                assert(source.label, `Missing source label: ${paper.id}`);
                validURL(source.url);
                if (source.encodingFormat !== undefined) assert.equal(source.encodingFormat, 'application/pdf', `Unsupported source format: ${paper.id}`);
            }
            for (const item of [content.abstract, content.summary, ...content.contributions, ...content.results, ...(content.resultNotes || []), ...(content.takeaway ? [content.takeaway] : [])]) {
                assert(content.sources[item.source], `Unknown evidence source: ${paper.id}`);
                if (item.page !== undefined) assert(Number.isInteger(item.page) && item.page > 0, `Invalid source page: ${paper.id}`);
                if (item.fragment !== undefined) assert(typeof item.fragment === 'string' && item.fragment.trim(), `Invalid source fragment: ${paper.id}`);
                assert(item.text || (item.setting && item.metric), `Missing evidence text: ${paper.id}`);
            }
            if (content.results.length) {
                assert(content.resultsCaption && content.resultsNote && Array.isArray(content.resultColumns), `Missing results layout: ${paper.id}`);
                const keys = content.resultColumns.map(column => column.key);
                assert(keys.includes('baseline') && keys.includes('result') && new Set(keys).size === keys.length && content.resultColumns.every(column => typeof column.label === 'string' && column.label.trim()), `Invalid result columns: ${paper.id}`);
                for (const row of content.results) {
                    assert(keys.every(key => Number.isFinite(row[key])), `Invalid result: ${paper.id}`);
                }
            }
            if (content.methodComparison) {
                const comparison = content.methodComparison;
                assert(content.sources[comparison.source] && comparison.locator, `Invalid comparison source: ${paper.id}`);
                assert(Array.isArray(comparison.columns) && comparison.columns.length && comparison.columns.every(column => column.key && column.label), `Invalid comparison columns: ${paper.id}`);
                assert(comparison.rows.length && comparison.rows.every(row => comparison.columns.every(column => typeof row[column.key] === 'string' && row[column.key].trim())), `Incomplete method comparison: ${paper.id}`);
            }
            if (content.relatedWork) {
                assert.equal(paper.id, 'arxiv:2503.01785', 'Related work is reserved for Visual-RFT');
                for (const direction of ['cited', 'citing']) {
                    assert(Array.isArray(content.relatedWork[direction]), `Missing citation direction: ${paper.id}`);
                    const relatedURLs = new Set();
                    for (const item of content.relatedWork[direction]) {
                        assert(item.title && item.relationship && item.evidence?.label, `Incomplete related paper: ${paper.id}`);
                        assert(['paper', 'post'].includes(item.kind) && (direction !== 'cited' || item.kind === 'paper'), `Invalid related work kind: ${paper.id}`);
                        for (const field of ['attribution', 'quote']) {
                            if (item[field] !== undefined) assert(typeof item[field] === 'string' && item[field].trim(), `Invalid related work ${field}: ${paper.id}`);
                        }
                        assert(/^\d{4}-\d{2}-\d{2}$/.test(item.firstPosted) && Number.isFinite(Date.parse(item.firstPosted)) && new Date(item.firstPosted).toISOString().slice(0, 10) === item.firstPosted, `Invalid related paper date: ${paper.id}`);
                        validURL(item.url);
                        validURL(item.evidence.url);
                        assert(!relatedURLs.has(item.url), `Duplicate related paper: ${paper.id}`);
                        relatedURLs.add(item.url);
                    }
                }
            }
        }
    }
}
