import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { updateMenu } from '../scripts/translation-menu.mjs';

const translations = JSON.parse(await readFile(new URL('../data/translations.json', import.meta.url), 'utf8'));

test('hugo.yaml lists the translation threads as data/translations.json gives them', async () => {
    const config = await readFile(new URL('../hugo.yaml', import.meta.url), 'utf8');
    assert.equal(updateMenu(config, translations), config, 'Run `npm run generate` after changing data/translations.json');
});

test('A new book only raises the count of its thread, which must be known', async () => {
    const config = await readFile(new URL('../hugo.yaml', import.meta.url), 'utf8');
    const withBook = thread => ({ ...translations, books: [...translations.books, { ...translations.books[0], id: 'new', thread }] });
    const { id } = translations.threads[0];
    const n = translations.books.filter(book => book.thread === id).length;
    assert.equal(updateMenu(config, withBook(id)), config.replace(`"${n} books · `, `"${n + 1} books · `).replace(`"${n} 本 · `, `"${n + 1} 本 · `));
    assert.throws(() => updateMenu(config, withBook('unknown')), /Unknown thread/);
});
