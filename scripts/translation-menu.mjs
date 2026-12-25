// Writes the books in the "Translations" menu of hugo.yaml from data/translations.json,
// so that a new book needs no menu edit. `npm run generate` runs it.

// Books in reading order: by thread, then by the year of the original.
export function orderBooks({ threads, books }) {
    const rank = new Map(threads.map((thread, i) => [thread.id, i]));
    for (const book of books) {
        if (!rank.has(book.thread)) throw new Error(`Unknown thread for book ${book.id}: ${book.thread}`);
        if (!Number.isInteger(book.originalYear)) throw new Error(`Missing originalYear for book ${book.id}`);
        if (!book.menu?.icon || !book.menu.en || !book.menu.zh) throw new Error(`Missing menu icon or name for book ${book.id}`);
    }
    return [...books].sort((a, b) => rank.get(a.thread) - rank.get(b.thread) || a.originalYear - b.originalYear);
}

const entry = (book, lang, weight) => [
    `- identifier: translation-${book.id}`,
    '  parent: translation',
    `  name: ${JSON.stringify(book.menu[lang])}`,
    `  url: ${lang === 'zh' ? book.url : `/translation/#${book.id}`}`,
    `  weight: ${weight}`,
    '  params:',
    `    icon: ${book.menu.icon}`,
    `    description: ${JSON.stringify(lang === 'zh' ? `《${book.zh.title}》` : `${book.en.title}, in Chinese`)}`
];

export function updateMenu(config, translations) {
    const books = orderBooks(translations);
    for (const lang of ['en', 'zh']) {
        const block = new RegExp(`^( *)# BEGIN translation books \\(${lang}\\).*\\n[\\s\\S]*?^ *# END translation books \\(${lang}\\)$`, 'm');
        if (!block.test(config)) throw new Error(`hugo.yaml has no translation books block for ${lang}`);
        config = config.replace(block, (_, indent) => [
            `# BEGIN translation books (${lang}): generated from data/translations.json, do not edit`,
            ...books.flatMap((book, i) => entry(book, lang, i + 1)),
            `# END translation books (${lang})`
        ].map(line => indent + line).join('\n'));
    }
    return config;
}
