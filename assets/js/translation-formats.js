// Citation formats for the files the build exports under /data/translations/.
const creators = names => names.map(p => p.given ? `${p.family}, ${p.given}` : p.family);
const year = date => date['date-parts'][0][0];
const latex = s => String(s).replace(/[&%$#_{}]/g, '\\$&');

export function biblatex(item) {
    const type = {book:'book', chapter:'incollection', webpage:'online', article:'online'}[item.type];
    const fields = {
        author: creators(item.author).join(' and '),
        translator: item.translator && creators(item.translator).join(' and '),
        editor: item.editor && creators(item.editor).join(' and '),
        title: item.title,
        [item.type === 'webpage' ? 'titleaddon' : 'booktitle']: item['container-title'],
        chapter: item['chapter-number'],
        date: item.issued['date-parts'][0].map(n => String(n).padStart(2, '0')).join('-'),
        version: item.version,
        origdate: item['original-date'] && year(item['original-date']),
        origtitle: item['original-title'],
        langid: item.language.startsWith('zh') ? 'chinese' : 'english',
        note: item.note,
        url: item.URL
    };
    const lines = Object.entries(fields).filter(([,v]) => v)
        .map(([key,v]) => `  ${key} = {${key === 'url' ? v : latex(v)}}`);
    return `@${type}{${item.id},\n${lines.join(',\n')}\n}`;
}

export function ris(item) {
    const type = {book:'BOOK', chapter:'CHAP', webpage:'ELEC', article:'ELEC'}[item.type];
    return [
        `TY  - ${type}`, `TI  - ${item.title}`,
        ...creators(item.author).map(s => `AU  - ${s}`),
        ...creators(item.translator || []).map(s => `A4  - ${s}`),
        ...creators(item.editor || []).map(s => `ED  - ${s}`),
        item['container-title'] && `T2  - ${item['container-title']}`,
        `PY  - ${year(item.issued)}`, `LA  - ${item.language}`, `UR  - ${item.URL}`,
        item.version && `ET  - ${item.version}`,
        item.note && `N1  - ${item.note}`, 'ER  - '
    ].filter(Boolean).join('\r\n');
}
