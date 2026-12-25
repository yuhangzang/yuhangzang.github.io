// Writes the "Translations" menu of hugo.yaml from the threads in data/translations.json.
// It lists threads, not books, so it stays short as books are added; each thread shows how many books it has. `npm run generate` runs it.

const count = (n, lang) => lang === 'zh' ? `${n} 本` : `${n} ${n === 1 ? 'book' : 'books'}`;

const entry = (thread, lang, weight, n) => [
    `- identifier: translation-${thread.id}`,
    '  parent: translation',
    `  name: ${JSON.stringify(thread[lang].title)}`,
    `  url: ${lang === 'zh' ? '/zh' : ''}/translation/#${thread.id}`,
    `  weight: ${weight}`,
    '  params:',
    `    icon: ${thread.icon}`,
    `    description: ${JSON.stringify(`${count(n, lang)} · ${thread[lang].description}`)}`
];

export function updateMenu(config, { threads, books }) {
    const known = new Set(threads.map(thread => thread.id));
    for (const book of books) {
        if (!known.has(book.thread)) throw new Error(`Unknown thread for book ${book.id}: ${book.thread}`);
        if (!Number.isInteger(book.originalYear)) throw new Error(`Missing originalYear for book ${book.id}`);
    }
    for (const thread of threads) {
        if (!thread.icon || !thread.en.description || !thread.zh.description) throw new Error(`Missing menu icon or description for thread ${thread.id}`);
    }
    for (const lang of ['en', 'zh']) {
        const block = new RegExp(`^( *)# BEGIN translation threads \\(${lang}\\).*\\n[\\s\\S]*?^ *# END translation threads \\(${lang}\\)$`, 'm');
        if (!block.test(config)) throw new Error(`hugo.yaml has no translation threads block for ${lang}`);
        config = config.replace(block, (_, indent) => [
            `# BEGIN translation threads (${lang}): generated from data/translations.json, do not edit`,
            ...threads.flatMap((thread, i) => entry(thread, lang, i + 1, books.filter(book => book.thread === thread.id).length)),
            `# END translation threads (${lang})`
        ].map(line => indent + line).join('\n'));
    }
    return config;
}
