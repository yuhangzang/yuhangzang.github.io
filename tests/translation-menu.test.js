import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { updateMenu, validateTranslations } from '../scripts/translation-menu.mjs';

const translations = JSON.parse(await readFile(new URL('../data/translations.json', import.meta.url), 'utf8'));

test('hugo.yaml lists the translation threads as data/translations.json gives them', async () => {
    const config = await readFile(new URL('../hugo.yaml', import.meta.url), 'utf8');
    assert.equal(updateMenu(config, translations), config, 'Run `npm run generate` after changing data/translations.json');
});

test('A new book only raises the count of its thread, which must be known', async () => {
    const config = await readFile(new URL('../hugo.yaml', import.meta.url), 'utf8');
    const withBook = thread => ({ ...translations, books: [...translations.books, { ...translations.books[0], id: 'new', thread, group: translations.threads.find(t => t.id === thread)?.groups?.[0].id }] });
    const { id } = translations.threads[0];
    const n = translations.books.filter(book => book.thread === id).length;
    assert.equal(updateMenu(config, withBook(id)), config.replace(`"${n} books · `, `"${n + 1} books · `).replace(`"${n} 本 · `, `"${n + 1} 本 · `));
    assert.throws(() => updateMenu(config, withBook('unknown')), /Unknown thread/);
});

test('Shelves, groups and tags must match the books', () => {
    const { threads, books } = translations;
    const change = (list, id, fields) => list.map(item => item.id === id ? { ...item, ...fields } : item);
    const grouped = books.find(book => book.group), [thread] = threads, [book] = books;
    validateTranslations(translations);
    assert.throws(() => validateTranslations({ threads, books: change(books, grouped.id, { group: 'unknown' }) }), /Unknown group/);
    assert.throws(() => validateTranslations({ threads: change(threads, thread.id, { featured: thread.featured.slice(1) }), books }), /three featured/);
    assert.throws(() => validateTranslations({ threads, books: change(books, book.id, { id: 'all' }) }), /share the address all/);
    assert.throws(() => validateTranslations({ threads, books: change(books, book.id, { en: { ...book.en, tags: [] } }) }), /differ between languages/);
});
