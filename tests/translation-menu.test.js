import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { orderBooks, updateMenu } from '../scripts/translation-menu.mjs';

const translations = JSON.parse(await readFile(new URL('../data/translations.json', import.meta.url), 'utf8'));

test('hugo.yaml lists the translated books as data/translations.json gives them', async () => {
    const config = await readFile(new URL('../hugo.yaml', import.meta.url), 'utf8');
    assert.equal(updateMenu(config, translations), config, 'Run `npm run generate` after changing data/translations.json');
});

test('A new book takes its place by thread and year, wherever it is written in the file', () => {
    const book = (id, thread, originalYear) => ({ ...translations.books[0], id, thread, originalYear });
    const [first, second] = translations.threads.map(thread => thread.id);
    const books = [book('d', second, 1800), book('c', first, 1900), book('a', first, 1700), book('b', first, 1850)];
    assert.deepEqual(orderBooks({ ...translations, books }).map(b => b.id), ['a', 'b', 'c', 'd']);
});
