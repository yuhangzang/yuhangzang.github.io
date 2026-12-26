export const siteURL = 'https://yuhangzang.github.io';
// One stable node for the site author so every paper's author entry resolves to the same Person.
export const personID = `${siteURL}/#person`;

export function authorProfiles(author) {
    const ids = author.identifiers;
    return [
        ['ORCID', ids.orcid, `https://orcid.org/${ids.orcid}`],
        ['Google Scholar', ids.googleScholar, `https://scholar.google.com/citations?user=${ids.googleScholar}`],
        ['DBLP', ids.dblp, `https://dblp.org/pid/${ids.dblp}`],
        ['OpenAlex', ids.openalex, `https://openalex.org/${ids.openalex}`],
        ['Semantic Scholar', ids.semanticScholar, `https://www.semanticscholar.org/author/${ids.semanticScholar}`],
        ['GitHub', ids.github, `https://github.com/${ids.github}`],
        ['Hugging Face', ids.huggingface, `https://huggingface.co/${ids.huggingface}`],
        ['X (Twitter)', ids.twitter, `https://x.com/${ids.twitter}`],
        ['LinkedIn', ids.linkedin, `https://www.linkedin.com/in/${ids.linkedin}/`]
    ].filter(([, value]) => value).map(([label, value, url]) => ({ label, value, url }));
}

export function personSchema(author) {
    const profiles = authorProfiles(author);
    const registry = { ORCID: 'ORCID', DBLP: 'DBLP', OpenAlex: 'OpenAlex', 'Semantic Scholar': 'Semantic Scholar', 'Google Scholar': 'Google Scholar' };
    return {
        '@type': 'Person',
        '@id': personID,
        name: author.name,
        givenName: author.givenName,
        familyName: author.familyName,
        alternateName: author.alternateName,
        jobTitle: author.jobTitle,
        description: author.description,
        url: `${siteURL}/`,
        image: author.image,
        affiliation: { '@type': 'Organization', name: author.affiliation.name, url: author.affiliation.url },
        alumniOf: author.alumniOf.map(school => ({ '@type': 'EducationalOrganization', name: school.name, ...(school.alternateName ? { alternateName: school.alternateName } : {}), url: school.url })),
        identifier: profiles.filter(profile => registry[profile.label]).map(profile => ({ '@type': 'PropertyValue', propertyID: registry[profile.label], value: profile.label === 'ORCID' ? profile.url : profile.value, url: profile.url })),
        sameAs: profiles.map(profile => profile.url),
        knowsAbout: author.knowsAbout,
        mainEntityOfPage: `${siteURL}/`
    };
}

// IDs keep published addresses stable when titles or venues are corrected.
export const paperSlug = paper => paper.id.replaceAll(':', '-');
export const paperPath = (paper, lang = 'en') => `${lang === 'zh' ? '/zh' : ''}/papers/${paperSlug(paper)}.html`;
export const paperURL = paper => `${siteURL}${paperPath(paper)}`;
export const structuredJSON = value => JSON.stringify(value).replaceAll('<', '\\u003c');
// A published version can have a different title or author list from an expanded preprint.
export const citationRecord = paper => ({ ...paper.publication, title: paper.title, authors: paper.authors, ...paper.citation });
const citationYear = paper => citationRecord(paper).year;
const citationVenue = paper => paper.citation?.type === 'article' ? paper.citation.journal
    : paper.citation?.type === 'phdthesis' ? paper.citation.school
    : citationRecord(paper).booktitle || paper.publication.citationText;

function publicationContainer(paper) {
    const citation = citationRecord(paper);
    const name = citationVenue(paper);
    let container = { '@type': citation.type === 'article' && citation.status === 'published' ? 'Periodical' : citation.type === 'incollection' ? 'Book' : 'CreativeWork', name };
    if (citation.volume) container = { '@type': 'PublicationVolume', name, volumeNumber: citation.volume, isPartOf: container };
    if (citation.number) container = { '@type': 'PublicationIssue', name, issueNumber: citation.number, isPartOf: container };
    return container;
}

export function paperSchema(paper, authorName, includeContent = false) {
    const citation = citationRecord(paper);
    const fullText = paper.content?.sources.paper;
    const identifiers = Object.entries(paper.identifiers).filter(([key]) => ['arxiv', 'doi'].includes(key))
        .map(([key, value]) => ({ '@type': 'PropertyValue', propertyID: key === 'doi' ? 'DOI' : 'arXiv', value }));
    const identity = paper.citation ? {
        sameAs: [...new Set([paper.citation.source.url, ...paper.links.filter(link => link.type === 'arxiv').map(link => link.url)])],
        ...(identifiers.length ? { identifier: identifiers.length === 1 ? identifiers[0] : identifiers } : {})
    } : {
        sameAs: paper.links.find(link => ['arxiv', 'paper'].includes(link.type))?.url
    };
    return {
        '@type': { phdthesis: 'Thesis', incollection: 'Chapter' }[paper.citation?.type] || 'ScholarlyArticle',
        '@id': `${paperURL(paper)}#paper`,
        name: citation.title,
        ...(citation.title !== paper.title ? { alternateName: paper.title } : {}),
        author: citation.authors.map(({ name }) => ({ '@type': 'Person', ...(name === authorName ? { '@id': personID } : {}), name })),
        // A preprint is dated by its first arXiv posting; a published record keeps the venue year.
        datePublished: citation.status === 'preprint' && paper.dates ? paper.dates.arxivFirstPosted : String(citationYear(paper)),
        ...(paper.dates ? { dateCreated: paper.dates.arxivFirstPosted, dateModified: paper.dates.arxivLastUpdated } : {}),
        url: paperURL(paper),
        ...identity,
        ...(fullText?.encodingFormat === 'application/pdf' ? {
            encoding: { '@type': 'MediaObject', name: fullText.label, contentUrl: fullText.url, encodingFormat: fullText.encodingFormat }
        } : {}),
        isPartOf: publicationContainer(paper),
        ...(citation.firstPage ? { pageStart: citation.firstPage, pageEnd: citation.lastPage } : {}),
        ...(includeContent && paper.keywords ? { keywords: paper.keywords } : {}),
        ...(includeContent && paper.content?.relatedWork ? { citation: paper.content.relatedWork.cited.map(item => ({ '@type': 'ScholarlyArticle', name: item.title, url: item.url })) } : {}),
        ...(includeContent && paper.content ? { abstract: paper.content.abstract.text, description: paper.content.takeaway?.text || paper.content.summary.text } : {})
    };
}

export const bibtexPath = paper => paperPath(paper).replace(/\.html$/, '.bib');

export function renderBibTeX(paper) {
    if (!paper.citation) return '';
    const tex = value => String(value).replace(/[\\{}%&#_$~^]/g, char => ({
        '\\': '\\textbackslash{}', '{': '\\{', '}': '\\}', '%': '\\%', '&': '\\&',
        '#': '\\#', '_': '\\_', '$': '\\$', '~': '\\textasciitilde{}', '^': '\\textasciicircum{}'
    }[char]));
    const citation = citationRecord(paper);
    const fields = [
        ['title', `{${tex(citation.title)}}`],
        ['author', citation.authors.map(author => tex(author.name)).join(' and ')],
        [citation.type === 'article' ? 'journal' : citation.type === 'phdthesis' ? 'school' : 'booktitle', tex(citationVenue(paper))],
        ...(citation.month ? [['month', ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][citation.month - 1]]] : []),
        ['year', citation.year],
        ...['volume', 'number', 'publisher'].filter(key => citation[key]).map(key => [key, tex(citation[key])]),
        ...(citation.firstPage ? [['pages', `${citation.firstPage}--${citation.lastPage}`]] : []),
        ...(paper.identifiers.doi ? [['doi', tex(paper.identifiers.doi)]] : []),
        ['url', new URL(citation.source.url).href.replaceAll('{', '%7B').replaceAll('}', '%7D')]
    ];
    return `@${citation.type}{${citation.key},\n${fields.map(([key, value]) => `  ${key.padEnd(10)}= {${value}}`).join(',\n')}\n}\n`;
}

export function formatCitation(paper) {
    if (!paper.citation) return '';
    const citation = citationRecord(paper);
    const pages = citation.firstPage ? `, pp. ${citation.firstPage}–${citation.lastPage}` : '';
    const volume = citation.volume ? `, ${citation.volume}${citation.number ? `(${citation.number})` : ''}` : '';
    return `${citation.authors.map(author => author.name).join(', ')}. ${citation.title}. ${citationVenue(paper)}${volume}, ${citationYear(paper)}${pages}.`;
}
