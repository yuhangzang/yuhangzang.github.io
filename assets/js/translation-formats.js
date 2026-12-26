// Shared by the build (catalogue exports) and the reader (individual citations).
const creators = names => names.map(p => p.given ? `${p.family}, ${p.given}` : p.family);
const year = date => date['date-parts'][0][0];
const latex = s => String(s).replace(/[&%$#_{}]/g, '\\$&');

export function biblatex(item) {
    const type = {book:'book', chapter:'incollection', webpage:'online'}[item.type];
    const fields = {
        author: creators(item.author).join(' and '),
        translator: item.translator && creators(item.translator).join(' and '),
        title: item.title,
        [item.type === 'webpage' ? 'titleaddon' : 'booktitle']: item['container-title'],
        chapter: item['chapter-number'],
        date: year(item.issued),
        version: item.version,
        origdate: item['original-date'] && year(item['original-date']),
        origtitle: item['original-title'],
        langid: 'chinese',
        note: item.note,
        url: item.URL
    };
    const lines = Object.entries(fields).filter(([,v]) => v)
        .map(([key,v]) => `  ${key} = {${key === 'url' ? v : latex(v)}}`);
    return `@${type}{${item.id},\n${lines.join(',\n')}\n}`;
}

export function ris(item) {
    const type = {book:'BOOK', chapter:'CHAP', webpage:'ELEC'}[item.type];
    return [
        `TY  - ${type}`, `TI  - ${item.title}`,
        ...creators(item.author).map(s => `AU  - ${s}`),
        ...creators(item.translator || []).map(s => `A4  - ${s}`),
        item['container-title'] && `T2  - ${item['container-title']}`,
        `PY  - ${year(item.issued)}`, `LA  - ${item.language}`, `UR  - ${item.URL}`,
        item.version && `ET  - ${item.version}`,
        item.note && `N1  - ${item.note}`, 'ER  - '
    ].filter(Boolean).join('\r\n');
}

export function noteCitation(page, key, label, title) {
    const url = page.csl.URL + '#' + key;
    const name = title || `〈${page.csl.title}〉译注${label}`;
    const path = `《${page.volume}》${page.location}`;
    const csl = {
        type:'webpage', id:page.csl.id + '-' + key, title:`[${name}]`,
        author:[page.owner], issued:page.csl.issued, language:'zh-CN',
        'container-title':path, URL:url, note:'方括号内为译注的描述性题名。'
    };
    return {csl, text:`${page.owner.family}${page.owner.given}（${year(csl.issued)}）。${csl.title}。见${path}。${url}`};
}
