// Writes the "Translations" menu of hugo.yaml from the threads in data/translations.json.
// It lists threads, not books, so it stays short as books are added; each thread shows how many books it has, and the last entry opens the full catalogue.
// `npm run generate` runs it.

import { readFileSync } from 'node:fs';

const count = (n, lang) => lang === 'zh' ? `${n} 本` : `${n} ${n === 1 ? 'book' : 'books'}`;
const noteCount = (n, lang) => lang === 'zh' ? `${n} 篇` : `${n} ${n === 1 ? 'note' : 'notes'}`;

const entry = (thread, lang, weight, description) => [
    `- identifier: translation-${thread.id}`,
    '  parent: translation',
    `  name: ${JSON.stringify(thread[lang].title)}`,
    `  url: ${thread.url ?? `${lang === 'zh' ? '/zh' : ''}/translations/${thread.id}/`}`,
    `  weight: ${weight}`,
    '  params:',
    `    icon: ${thread.icon}`,
    `    description: ${JSON.stringify(description)}`
];

const catalogue = {
    id: 'all', icon: 'fa-solid fa-table-list',
    en: { title: 'All Books', description: 'Search by title, author, period or tag' },
    zh: { title: '全部书目', description: '按书名、作者、年代和标签查找' }
};

const notes = {
    id: 'notes', icon: 'fa-solid fa-file-lines',
    en: { title: 'Textual Notes', description: 'Collation and recalculation' },
    zh: { title: '译丛校勘记', description: '底本比勘与数值复算' }
};

const formalization = {
    id: 'formalization', icon: 'fa-solid fa-square-check',
    en: { title: 'Formalized Theorems', description: 'Lean 4 machine-checked proofs' },
    zh: { title: '定理形式化', description: 'Lean 4 机器验证证明' }
};

const simulations = {
    id: 'simulations', icon: 'fa-solid fa-code',
    en: { title: 'Executable Classics', description: 'Symbolic and numerical reproductions' },
    zh: { title: '经典算法与仿真', description: '原典方程的可执行复现' }
};

export function validateTranslations({ threads, books }) {
    const byId = new Map(books.map(book => [book.id, book])), threadIds = new Set(threads.map(thread => thread.id));
    if (byId.size !== books.length) throw new Error('Duplicate book id');
    for (const id of [catalogue.id, ...threadIds]) {
        if (byId.has(id) || (id === catalogue.id && threadIds.has(id))) throw new Error(`Two translation pages share the address ${id}`);
    }
    for (const thread of threads) {
        if (!thread.icon || !thread.en.description || !thread.zh.description) throw new Error(`Missing menu icon or description for thread ${thread.id}`);
        if (thread.featured?.length !== 3 || new Set(thread.featured).size !== 3) throw new Error(`Thread ${thread.id} needs three featured books`);
        for (const id of thread.featured) if (byId.get(id)?.thread !== thread.id) throw new Error(`Featured book ${id} is not in thread ${thread.id}`);
    }
    const tags = new Map();
    for (const book of books) {
        if (!threadIds.has(book.thread)) throw new Error(`Unknown thread for book ${book.id}: ${book.thread}`);
        if (!Number.isInteger(book.originalYear)) throw new Error(`Missing originalYear for book ${book.id}`);
        // A thread with groups shows its books by group, so a book without one would vanish from the page.
        const groups = threads.find(thread => thread.id === book.thread).groups;
        if (groups ? !groups.some(group => group.id === book.group) : book.group) throw new Error(`Unknown group for book ${book.id}: ${book.group}`);
        // Both languages filter by the English tag, so the two lists must run in step.
        if (book.en.tags.length !== book.zh.tags.length) throw new Error(`Tags of book ${book.id} differ between languages`);
        book.en.tags.forEach((tag, i) => {
            if ((tags.get(tag) ?? book.zh.tags[i]) !== book.zh.tags[i]) throw new Error(`Tag ${tag} of book ${book.id} has two Chinese names`);
            tags.set(tag, book.zh.tags[i]);
        });
    }
}

export function updateMenu(config, translations) {
    validateTranslations(translations);
    const { threads, books } = translations;
    const researchData = JSON.parse(readFileSync(new URL('../data/translation_research.json', import.meta.url), 'utf8'));
    const researchNotes = researchData.notes;
    const researchFormalizations = researchData.formalizations || [];
    const researchSimulations = researchData.simulations || [];
    for (const lang of ['en', 'zh']) {
        const block = new RegExp(`^( *)# BEGIN translation threads \\(${lang}\\).*\\n[\\s\\S]*?^ *# END translation threads \\(${lang}\\)$`, 'm');
        if (!block.test(config)) throw new Error(`hugo.yaml has no translation threads block for ${lang}`);
        config = config.replace(block, (_, indent) => [
            `# BEGIN translation threads (${lang}): generated from data/translations.json, do not edit`,
            ...threads.flatMap((thread, i) => entry(thread, lang, i + 1,
                `${count(books.filter(book => book.thread === thread.id).length, lang)} · ${thread[lang].description}`)),
            ...entry(notes, lang, threads.length + 1, `${noteCount(researchNotes.length, lang)} · ${notes[lang].description}`),
            ...entry(formalization, lang, threads.length + 2, `${noteCount(researchFormalizations.length, lang)} · ${formalization[lang].description}`),
            ...entry(simulations, lang, threads.length + 3, `${noteCount(researchSimulations.length, lang)} · ${simulations[lang].description}`),
            ...entry(catalogue, lang, threads.length + 4, catalogue[lang].description),
            `# END translation threads (${lang})`
        ].map(line => indent + line).join('\n'));
    }
    return config;
}
