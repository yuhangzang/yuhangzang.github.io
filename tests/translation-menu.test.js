import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { translationLibrary } from '../scripts/translation-citations.mjs';
import { addResearch } from '../scripts/translation-research.mjs';
import { updateMenu, validateTranslations } from '../scripts/translation-menu.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const data = async name => JSON.parse(await readFile(root + 'data/' + name + '.json', 'utf8'));
const [translations, { author }, profile] = await Promise.all(['translations', 'publications', 'profile'].map(data));
const library = translationLibrary(translations, author, profile.zh.name);
const { series } = await addResearch(root, translations.books, library);
const config = await readFile(root + 'hugo.yaml', 'utf8');

test('The generated menu matches the translation and research sources', () => {
    assert.equal(updateMenu(config, translations, series), config, 'Run `npm run generate` to refresh the menu');
});

test('A new book only raises the count of its thread, which must be known', () => {
    const withBook = thread => ({ ...translations, books: [...translations.books, { ...translations.books[0], id: 'new', thread, group: translations.threads.find(t => t.id === thread)?.groups?.[0].id }] });
    const { id } = translations.threads[0];
    const n = translations.books.filter(book => book.thread === id).length;
    assert.equal(updateMenu(config, withBook(id), series), config.replace(`"${n} books · `, `"${n + 1} books · `).replace(`"${n} 本 · `, `"${n + 1} 本 · `));
    assert.throws(() => updateMenu(config, withBook('unknown'), series), /Unknown thread/);
});

test('Shelves, groups and tags must match the books', () => {
    const { threads, books } = translations;
    const change = (list, id, fields) => list.map(item => item.id === id ? { ...item, ...fields } : item);
    const grouped = books.find(book => book.group), [thread] = threads, [book] = books;
    validateTranslations(translations);
    assert.throws(() => validateTranslations({ threads: change(threads, thread.id, { id: 'formalization' }), books }), /share the address/);
    assert.throws(() => validateTranslations({ threads, books: change(books, grouped.id, { group: 'unknown' }) }), /Unknown group/);
    assert.throws(() => validateTranslations({ threads: change(threads, thread.id, { featured: thread.featured.slice(1) }), books }), /three featured/);
    assert.throws(() => validateTranslations({ threads, books: change(books, book.id, { id: 'all' }) }), /share the address all/);
    assert.throws(() => validateTranslations({ threads, books: change(books, book.id, { en: { ...book.en, tags: [] } }) }), /differ between languages/);
});
